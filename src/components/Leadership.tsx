"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Leadership.module.css";
import { LinkedinLogo, EnvelopeSimple } from "@phosphor-icons/react";

export default function Leadership() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Image parallax
      gsap.to(".parallax-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
      
      // Text reveal
      gsap.fromTo(".reveal-text", 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section ${styles.section}`} ref={containerRef}>
      <div className={`container ${styles.grid}`}>
        
        {/* Left Col: Faculty Image (Double Bezel) */}
        <div className={styles.imageCol}>
          <div className={styles.imageOuter}>
            <div className={styles.imageInner}>
              <Image 
                src="/images/faculty.jpg" 
                alt="Head of School portrait"
                fill
                className={`parallax-img ${styles.image}`}
              />
            </div>
          </div>
        </div>

        {/* Right Col: Bio */}
        <div className={styles.bioCol}>
          <div className={`${styles.eyebrow} reveal-text`}>Academic Leadership</div>
          <h2 className={`${styles.title} reveal-text`}>
            Guided by <span className={styles.italicText}>experience.</span>
          </h2>
          
          <div className={`${styles.card} reveal-text`}>
            <div className={styles.cardHeader}>
              <div className={styles.nameBlock}>
                <h3 className={styles.name}>Dr. Elena Thorne</h3>
                <span className={styles.role}>Head of School</span>
              </div>
              <div className={styles.socials}>
                <a href="#" className={styles.iconBtn} aria-label="LinkedIn"><LinkedinLogo size={20} /></a>
                <a href="#" className={styles.iconBtn} aria-label="Email"><EnvelopeSimple size={20} /></a>
              </div>
            </div>
            <p className={styles.bioText}>
              With over two decades of experience in progressive education, Dr. Thorne brings a unique blend of academic rigor and empathetic leadership to Lumina Institute. Her philosophy centers on the belief that children are inherently capable, and that our role as educators is to provide the scaffolding for their boundless potential.
            </p>
            <p className={styles.bioText}>
              Formerly the Director of Innovation at the international Bauhaus Academy in Berlin, she has authored three books on spatial pedagogy and the future of early childhood learning.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
