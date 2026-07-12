"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./MagneticGallery.module.css";
import { PaintBrush, SoccerBall, Code, MusicNotes, Microscope, Planet } from "@phosphor-icons/react/dist/ssr";

const activities = [
  { title: "Creative Arts", icon: PaintBrush, color: "var(--accent-primary)", desc: "Fine arts, sculpture, and digital media." },
  { title: "Athletics", icon: SoccerBall, color: "var(--accent-secondary)", desc: "Competitive and intramural sports programs." },
  { title: "Coding Club", icon: Code, color: "var(--accent-tertiary)", desc: "Software engineering and robotics labs." },
  { title: "Orchestra", icon: MusicNotes, color: "var(--accent-primary)", desc: "Symphonic band and classical training." },
  { title: "Science Lab", icon: Microscope, color: "var(--accent-secondary)", desc: "Advanced biology and chemistry experiments." },
  { title: "Astronomy", icon: Planet, color: "var(--accent-tertiary)", desc: "Stargazing and theoretical astrophysics." },
];

export default function MagneticGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const gallery = galleryRef.current;
    if (!container || !gallery) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = container.getBoundingClientRect();
      
      const x = (clientX - left - width / 2) / (width / 2);
      const y = (clientY - top - height / 2) / (height / 2);

      gsap.to(gallery, {
        rotationY: x * 15,
        rotationX: -y * 15,
        ease: "power2.out",
        duration: 0.8
      });
    };

    const onMouseLeave = () => {
      gsap.to(gallery, {
        rotationY: 0,
        rotationX: 0,
        ease: "var(--spring-ease)",
        duration: 1.5
      });
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Extracurriculars</div>
        <h1 className={styles.title}>Beyond the Classroom.</h1>
        <p className={styles.subtitle}>Explore our state-of-the-art facilities and programs designed to hone specialized talents.</p>
      </div>

      <div ref={containerRef} className={styles.container}>
        <div ref={galleryRef} className={styles.gallery}>
          {activities.map((activity, i) => {
            const Icon = activity.icon;
            return (
              <div key={i} className={styles.cardOuter}>
                <div className={styles.cardInner}>
                  <div className={styles.iconBox} style={{ color: activity.color }}>
                    <Icon size={40} weight="duotone" />
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>{activity.title}</h3>
                    <p className={styles.cardDesc}>{activity.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
