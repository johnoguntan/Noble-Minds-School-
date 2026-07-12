"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./BauhausGrid.module.css";
import { BookOpen, MathOperations, PaintBrush, Lightbulb } from "@phosphor-icons/react/dist/ssr";

const gridItems = [
  { id: 1, title: "Literacy", desc: "Building strong foundational reading and writing skills.", icon: BookOpen, color: "var(--accent-primary)", type: "large" },
  { id: 2, title: "Numeracy", desc: "Abstract math concepts made concrete and playful.", icon: MathOperations, color: "var(--accent-secondary)", type: "small" },
  { id: 3, title: "Arts", desc: "Expression through music, paint, and performance.", icon: PaintBrush, color: "var(--accent-tertiary)", type: "small" },
  { id: 4, title: "Inquiry", desc: "Fostering a deep sense of scientific curiosity.", icon: Lightbulb, color: "var(--fg)", type: "medium" },
];

export default function BauhausGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll(`.${styles.cardOuter}`);

    // Sophisticated fade-up on mount
    gsap.fromTo(cards, 
      { y: 60, opacity: 0, scale: 0.98 },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1, 
        duration: 1.2, 
        stagger: 0.1, 
        ease: "var(--fluid-ease)" 
      }
    );
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.querySelector(`.${styles.cardInner}`);
    const icon = e.currentTarget.querySelector(`.${styles.iconBox}`);
    
    gsap.to(e.currentTarget, {
      scale: 0.98,
      duration: 0.6,
      ease: "var(--spring-ease)"
    });
    
    if (inner) {
      gsap.to(inner, {
        backgroundColor: e.currentTarget.dataset.color,
        color: "white",
        duration: 0.4,
        ease: "power2.out"
      });
    }

    if (icon) {
      gsap.to(icon, {
        scale: 1.1,
        rotation: 5,
        duration: 0.6,
        ease: "var(--spring-ease)"
      });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.querySelector(`.${styles.cardInner}`);
    const icon = e.currentTarget.querySelector(`.${styles.iconBox}`);
    
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.8,
      ease: "var(--spring-ease)"
    });

    if (inner) {
      gsap.to(inner, {
        backgroundColor: "var(--bg)",
        color: "var(--fg)",
        duration: 0.6,
        ease: "power2.out"
      });
    }

    if (icon) {
      gsap.to(icon, {
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: "var(--spring-ease)"
      });
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Primary Education</div>
        <h1 className={styles.title}>Foundational Rigor.</h1>
        <p className={styles.subtitle}>Our curriculum balances structured, highly intentional pedagogy with the deep joy of discovery.</p>
      </div>

      <div ref={containerRef} className={styles.grid}>
        {gridItems.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id} 
              className={`${styles.cardOuter} ${styles[item.type]}`}
              data-color={item.color}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className={styles.cardInner}>
                <div className={styles.topRow}>
                  <div className={styles.iconBox} style={{ color: item.color }}>
                    <Icon size={40} weight="duotone" />
                  </div>
                  <div className={styles.index}>0{item.id}</div>
                </div>
                <div className={styles.bottomRow}>
                  <h2 className={styles.cardTitle}>{item.title}</h2>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
