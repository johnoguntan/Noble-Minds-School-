"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Marquee.module.css";
import { Star } from "@phosphor-icons/react/dist/ssr";

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Set up the infinite loop marquee
    const marqueeAnimation = gsap.to(textRef.current, {
      xPercent: -50, // Move left by 50% (assuming the content is duplicated to be 200% width)
      ease: "none",
      duration: 15,
      repeat: -1,
    });

    // Innovation: Velocity-based direction change
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        // Change direction based on scroll velocity
        const velocity = self.getVelocity();
        if (velocity > 0) {
          gsap.to(marqueeAnimation, { timeScale: 1, duration: 0.5 });
        } else if (velocity < 0) {
          gsap.to(marqueeAnimation, { timeScale: -1, duration: 0.5 });
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const phrases = ["Curiosity", "Creativity", "Community", "Discovery", "Joy"];

  return (
    <section ref={containerRef} className={styles.marqueeSection}>
      <div ref={textRef} className={styles.marqueeInner}>
        {/* We duplicate the content twice to allow seamless looping */}
        {[1, 2].map((group) => (
          <div key={group} className={styles.marqueeGroup}>
            {phrases.map((phrase, i) => (
              <div key={i} className={styles.marqueeItem}>
                <span>{phrase}</span>
                <Star weight="fill" color="var(--accent-primary)" size={48} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
