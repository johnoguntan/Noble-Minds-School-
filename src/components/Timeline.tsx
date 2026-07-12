"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Timeline.module.css";
import { CheckCircle } from "@phosphor-icons/react";

const MILESTONES = [
  { year: "2010", title: "Foundation", desc: "Lumina Institute was established with a cohort of 50 students." },
  { year: "2015", title: "The Bauhaus Wing", desc: "Our award-winning arts and architecture center opened." },
  { year: "2018", title: "Global Recognition", desc: "Ranked among the top 100 progressive schools internationally." },
  { year: "2021", title: "Digital Integration", desc: "Pioneered a balanced screen-and-nature curriculum." },
  { year: "2025", title: "Future Expansion", desc: "Opening our new environmental sciences campus." }
];

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      
      // Calculate how far we need to scroll horizontally
      // It's the total width of the track minus the viewport width
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
      
      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1, // Smooth scrubbing
        invalidateOnRefresh: true, // Recalculates on resize
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="timeline-wrapper">
      <section className={styles.timelineSection} ref={sectionRef}>
        <div className={styles.header}>
        <span className="eyebrow">Our Legacy</span>
        <h2 className={styles.title}>A history of <br/>redefining education.</h2>
      </div>

      <div className={styles.trackContainer}>
        <div className={styles.track} ref={trackRef}>
          
          {MILESTONES.map((item, index) => (
            <div key={index} className={styles.milestone}>
              <div className={styles.line}></div>
              <div className={styles.marker}>
                <CheckCircle size={24} weight="fill" color="var(--accent-primary)" />
              </div>
              <div className={styles.content}>
                <div className={styles.year}>{item.year}</div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
          
        </div>
      </div>
      </section>
    </div>
  );
}
