"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Hero.module.css";
import { ArrowRight, ShootingStar } from "@phosphor-icons/react";
import gsap from "gsap";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle cinematic fade-up for typography
      gsap.fromTo(
        ".stagger-item",
        { y: 40, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

      // Slower image reveal
      gsap.fromTo(
        imgRef.current,
        { scale: 1.05, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out", delay: 0.3 }
      );
    }, [textRef, imgRef]);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section ${styles.heroSection}`}>
      <div className={`container ${styles.grid}`}>
        
        {/* Left Column: Typography */}
        <div className={styles.textColumn} ref={textRef}>
          <div className={`${styles.badge} stagger-item`}>
            <ShootingStar weight="fill" color="var(--accent-primary)" size={16} />
            <span>Nurturing Bright Minds</span>
          </div>
          
          <h1 className={`${styles.title} stagger-item`}>
            Education that feels like <span className={styles.italicText}>magic.</span>
          </h1>
          
          <p className={`${styles.subtitle} stagger-item`}>
            A vibrant primary and secondary school where curiosity meets creativity. We build the foundation for a lifelong love of learning, shaping the leaders of tomorrow.
          </p>
          
          <div className={`${styles.actions} stagger-item`}>
            <button className={styles.primaryAction}>
              Explore Curriculum
              <div className={styles.iconCircle}>
                <ArrowRight size={16} weight="bold" color="var(--bg)" />
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: High-End Photography */}
        <div className={styles.imageColumn} ref={imgRef}>
          <div className={styles.imageWrapper}>
            <Image 
              src="/images/hero.jpg" 
              alt="Modern Bauhaus-inspired primary school architecture" 
              fill
              priority
              className={styles.image}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
