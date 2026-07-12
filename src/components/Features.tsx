"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import styles from "./Features.module.css";
import { ArrowUpRight } from "@phosphor-icons/react";

const STAGES = [
  {
    id: "early",
    title: "Early Years",
    desc: "A play-based approach sparking boundless curiosity.",
    image: "/images/hero.jpg", // Reusing hero image for now
    size: "wide",
    color: "var(--accent-primary)"
  },
  {
    id: "primary",
    title: "Primary Education",
    desc: "Building a foundation of curiosity and core academic skills.",
    image: "/images/primary_learning.jpg",
    size: "tall",
    color: "var(--accent-secondary)"
  },
  {
    id: "secondary",
    title: "Secondary Education",
    desc: "Fostering independence and critical thinking.",
    image: "/images/secondary.jpg",
    size: "square",
    color: "var(--accent-tertiary)"
  },
  {
    id: "extra",
    title: "Beyond the Classroom",
    desc: "Arts, athletics, and leadership programs.",
    image: "/images/extra_curricular.jpg",
    size: "wide",
    color: "var(--accent-primary)"
  }
];

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    
    // Animate cards on hover
    const cards = gridRef.current.querySelectorAll(`.${styles.cardOuter}`);
    
    cards.forEach((card) => {
      const imgWrapper = card.querySelector(`.${styles.imageWrapper}`);
      const textContent = card.querySelector(`.${styles.textContent}`);
      const iconBtn = card.querySelector(`.${styles.iconBtn}`);
      
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.6 } });
      
      tl.to(imgWrapper, { opacity: 1, scale: 1, filter: "blur(0px)" }, 0)
        .to(textContent, { y: -10, color: "var(--bg)" }, 0)
        .to(iconBtn, { rotate: 45, backgroundColor: "var(--bg)", color: "var(--fg)" }, 0);
        
      card.addEventListener("mouseenter", () => tl.play());
      card.addEventListener("mouseleave", () => tl.reverse());
    });
    
  }, []);

  return (
    <section className={`section ${styles.featuresSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className="eyebrow">Our Journey</span>
          <h2 className={styles.title}>Growing together, <br/>step by step.</h2>
        </div>

        <div className={styles.grid} ref={gridRef}>
          {STAGES.map((stage) => (
            <div 
              key={stage.id} 
              className={`${styles.cardOuter} ${stage.size === 'wide' ? styles.wide : styles.square}`}
              style={{ '--hover-color': stage.color } as React.CSSProperties}
            >
              
              <div className={styles.imageWrapper}>
                <Image 
                  src={stage.image}
                  alt={stage.title}
                  fill
                  className={styles.image}
                />
                <div className={styles.overlay} style={{ backgroundColor: stage.color }}></div>
              </div>

              <div className={styles.cardInner}>
                <div className={styles.textContent}>
                  <h3 className={styles.cardTitle}>{stage.title}</h3>
                  <p className={styles.cardDesc}>{stage.desc}</p>
                </div>
                
                <div className={styles.iconBtn}>
                  <ArrowUpRight size={24} weight="bold" />
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
