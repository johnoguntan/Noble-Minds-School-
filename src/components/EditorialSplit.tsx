"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./EditorialSplit.module.css";
import { Leaf, HandsClapping, Brain } from "@phosphor-icons/react/dist/ssr";

const principles = [
  { id: 1, title: "Nurturing Curiosity.", text: "We don't just teach subjects; we teach children how to wonder. Every question is treated as a spark of profound intellect.", icon: Brain, color: "var(--accent-primary)" },
  { id: 2, title: "Creative Expression.", text: "Art, music, and physical play are woven into our daily rhythm, honoring multiple forms of intelligence and human capability.", icon: HandsClapping, color: "var(--accent-secondary)" },
  { id: 3, title: "Deep Empathy.", text: "Learning happens in a community. We emphasize kindness, conflict resolution, and emotional regulation over mere obedience.", icon: Leaf, color: "var(--accent-tertiary)" },
];

export default function EditorialSplit() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray(`.${styles.cardOuter}`);
    
    // Z-Axis Cascade Entry
    cards.forEach((card: any, i) => {
      gsap.fromTo(card, 
        { y: 100, opacity: 0, rotationX: 10, z: -100 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          z: 0,
          duration: 1.5,
          ease: "var(--fluid-ease)",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className={styles.section} ref={containerRef}>
      <div className={styles.grid}>
        
        {/* Left Side: Sticky Typography */}
        <div className={styles.leftCol}>
          <div className={styles.stickyContent}>
            <div className={styles.eyebrow}>Our Philosophy</div>
            <h1 className={styles.title}>Learning as an Art Form.</h1>
            <p className={styles.subtitle}>
              We reject the industrial model of education. Instead, we treat the classroom as an atelier—a studio where ideas are crafted, tested, and polished.
            </p>
          </div>
        </div>

        {/* Right Side: Z-Axis Cascade Cards */}
        <div className={styles.rightCol}>
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={p.id} className={styles.cardOuter}>
                <div className={styles.cardInner}>
                  <div className={styles.cardHeader}>
                    <div className={styles.iconBox} style={{ backgroundColor: p.color }}>
                      <Icon size={32} color="white" weight="duotone" />
                    </div>
                    <div className={styles.index}>0{p.id}</div>
                  </div>
                  <h2 className={styles.cardTitle}>{p.title}</h2>
                  <p className={styles.cardText}>{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
