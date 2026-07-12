"use client";
import styles from "./Activities.module.css";
import MagneticGallery from "@/components/MagneticGallery";
import { MusicNotes, Palette, PersonSimpleRun, Code } from "@phosphor-icons/react";

const CLUBS = [
  { name: "Symphony Orchestra", desc: "Classical and contemporary music training.", icon: MusicNotes },
  { name: "Fine Arts Studio", desc: "Painting, sculpture, and digital illustration.", icon: Palette },
  { name: "Athletics & Sports", desc: "Football, basketball, and track & field teams.", icon: PersonSimpleRun },
  { name: "Robotics Society", desc: "Competitive programming and hardware engineering.", icon: Code },
];

export default function ActivitiesPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroText}>
            <div className={styles.eyebrow}>Extracurriculars</div>
            <h1 className={styles.title}>Education beyond the walls.</h1>
            <p className={styles.subtitle}>
              We believe that passions developed outside the classroom are just as critical as the academics learned within. Explore our diverse range of student-led clubs and athletic programs.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.clubsSection}>
        <div className="container">
          <div className={styles.clubsGrid}>
            {CLUBS.map((club, idx) => {
              const Icon = club.icon;
              return (
                <div key={idx} className={styles.clubCard}>
                  <div className={styles.iconBox}><Icon size={32} weight="duotone" /></div>
                  <h3 className={styles.clubName}>{club.name}</h3>
                  <p className={styles.clubDesc}>{club.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className={styles.galleryHeader}>
          <h2 className={styles.galleryTitle}>The Gallery</h2>
          <p className={styles.gallerySubtitle}>Moments of brilliance captured throughout the term.</p>
        </div>
        <MagneticGallery />
      </section>

    </main>
  );
}
