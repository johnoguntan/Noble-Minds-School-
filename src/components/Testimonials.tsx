"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Testimonials.module.css";
import { Quotes } from "@phosphor-icons/react";

const TESTIMONIALS = [
  {
    quote: "The transformation we’ve seen in our daughter is astounding. It’s not just academics; they teach her how to think, not what to think.",
    author: "Sarah Jenkins",
    role: "Parent of Year 4 Student"
  },
  {
    quote: "Sunrise Heights feels less like a traditional school and more like a creative incubator. The architectural space directly influences the students' creativity.",
    author: "Marcus Thorne",
    role: "Architecture Critic & Parent"
  },
  {
    quote: "After visiting five different schools, this was the only one where the children looked genuinely, deeply engaged in their work. It's magical.",
    author: "Elena Rodriguez",
    role: "Parent of Year 1 Student"
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".testimonial-card");
      
      cards.forEach((card, i) => {
        // Sticky stack pinning
        if (i < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: "top 20%",
            endTrigger: cards[cards.length - 1],
            end: "top 20%",
            pin: true,
            pinSpacing: false,
          });
          
          // Shrink and fade as next card comes up
          gsap.to(card, {
            scale: 0.95 - (cards.length - 1 - i) * 0.02,
            opacity: 0.4,
            filter: "blur(4px)",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top 80%",
              end: "top 20%",
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.headerContainer}`}>
        <h2 className={styles.title}>What parents say</h2>
      </div>
      
      <div className={styles.stackContainer} ref={containerRef}>
        {TESTIMONIALS.map((t, index) => (
          <div key={index} className={`testimonial-card ${styles.cardWrapper}`} style={{ zIndex: index + 10 }}>
            <div className={styles.cardInner}>
              <Quotes size={48} weight="fill" color="var(--accent-secondary)" className={styles.quoteIcon} />
              <p className={styles.quoteText}>{t.quote}</p>
              <div className={styles.authorMeta}>
                <div className={styles.authorName}>{t.author}</div>
                <div className={styles.authorRole}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
