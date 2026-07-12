"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Secondary.module.css";
import { Microscope, Code, GlobeHemisphereWest, MathOperations } from "@phosphor-icons/react";

const CURRICULUM = [
  { title: "Advanced STEM", desc: "Robotics, coding, and applied physics designed to solve real-world problems.", icon: Microscope },
  { title: "Digital Literacy", desc: "Software engineering fundamentals and ethical AI usage in modern society.", icon: Code },
  { title: "Global Perspectives", desc: "Debate, international history, and cross-cultural literature studies.", icon: GlobeHemisphereWest },
  { title: "Applied Mathematics", desc: "Beyond theory: financial modeling, statistical analysis, and algorithmic thinking.", icon: MathOperations },
];

export default function SecondaryPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Hero Image Parallax
      gsap.to(".sec-parallax", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
      
      // Reveal items
      gsap.fromTo(".reveal-item",
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.15, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".grid-section",
            start: "top 80%"
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main style={{ position: "relative", zIndex: 1, overflowX: "hidden" }}>
      
      {/* Editorial Hero */}
      <section className={styles.hero} ref={heroRef}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <div className={styles.eyebrow}>Secondary Education</div>
            <h1 className={styles.title}>Shaping the <br/>architects of tomorrow.</h1>
            <p className={styles.subtitle}>
              Our secondary program bridges the gap between boundless creativity and rigorous discipline. 
              We challenge students to stretch their imaginations, applying deep academic focus to solve the real problems of our generation.
            </p>
          </div>
          
          <div className={styles.heroImageWrapper}>
            <div className={styles.imageInner}>
              <Image 
                src="/images/secondary_hero.jpg"
                alt="Students collaborating on robotics"
                fill
                priority
                className={`sec-parallax ${styles.image}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className={`section grid-section ${styles.curriculumSection}`}>
        <div className={`container`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>The Academic Core</h2>
            <p className={styles.sectionSubtitle}>A curriculum built not just for examinations, but for innovation.</p>
          </div>
          
          <div className={styles.bentoGrid}>
            {CURRICULUM.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className={`reveal-item ${styles.bentoCard}`}>
                  <div className={styles.iconBox}>
                    <Icon size={32} weight="duotone" color="var(--accent-secondary)" />
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
