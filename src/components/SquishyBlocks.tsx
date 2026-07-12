"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./SquishyBlocks.module.css";

const blocks = [
  { letter: "A", word: "Art", color: "var(--accent-primary)" },
  { letter: "B", word: "Books", color: "var(--accent-secondary)" },
  { letter: "C", word: "Count", color: "var(--accent-tertiary)" },
  { letter: "D", word: "Dance", color: "var(--accent-primary)" },
  { letter: "E", word: "Earth", color: "var(--accent-secondary)" },
  { letter: "F", word: "Friends", color: "var(--accent-tertiary)" },
];

export default function SquishyBlocks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const blockElements = containerRef.current.querySelectorAll(`.${styles.block}`);
    
    // Initial playful drop-in
    gsap.fromTo(blockElements, 
      { y: -200, rotation: () => Math.random() * 40 - 20, opacity: 0 },
      { 
        y: 0, 
        rotation: 0, 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.1, 
        ease: "bounce.out" 
      }
    );
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    // Squish down
    gsap.to(e.currentTarget, {
      scaleY: 0.8,
      scaleX: 1.1,
      y: 10,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    // Spring back up
    gsap.to(e.currentTarget, {
      scaleY: 1,
      scaleX: 1,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h1 className={styles.title}>Primary School</h1>
        <p className={styles.subtitle}>Building the foundations of knowledge block by block.</p>
      </div>

      <div ref={containerRef} className={styles.grid}>
        {blocks.map((block, i) => (
          <div 
            key={i} 
            className={styles.block}
            style={{ backgroundColor: block.color }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.letter}>{block.letter}</div>
            <div className={styles.word}>{block.word}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
