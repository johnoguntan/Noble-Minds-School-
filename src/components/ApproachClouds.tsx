"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ApproachClouds.module.css";

export default function ApproachClouds() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const clouds = gsap.utils.toArray(`.${styles.cloud}`);
    
    // Animate clouds scaling and floating up when they enter the viewport
    clouds.forEach((cloud: any, i) => {
      gsap.fromTo(cloud, 
        { y: 150, scale: 0.8, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cloud,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          delay: i * 0.1
        }
      );

      // Continuous float animation
      gsap.to(cloud, {
        y: "+=20",
        rotation: i % 2 === 0 ? 2 : -2,
        duration: 3 + Math.random(),
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const principles = [
    { title: "Nurturing Curiosity", text: "We believe every question is a spark. We don't just teach subjects; we teach children how to wonder.", color: "var(--accent-primary)" },
    { title: "Creative Expression", text: "Art, music, and physical play are woven into our daily rhythm, honoring multiple forms of intelligence.", color: "var(--accent-secondary)" },
    { title: "Deep Empathy", text: "Learning happens in a community. We emphasize kindness, conflict resolution, and emotional regulation.", color: "var(--accent-tertiary)" },
  ];

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.header}>
        <h1 className={styles.title}>Our Approach</h1>
        <p className={styles.subtitle}>Soft landings for big imaginations. Discover how we make learning feel like play.</p>
      </div>

      <div className={styles.cloudGrid}>
        {principles.map((p, i) => (
          <div key={i} className={styles.cloud} style={{ borderColor: p.color }}>
            <div className={styles.blob} style={{ backgroundColor: p.color }}></div>
            <h2 className={styles.cloudTitle}>{p.title}</h2>
            <p className={styles.cloudText}>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
