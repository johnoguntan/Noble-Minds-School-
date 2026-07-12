"use client";
import styles from "./Primary.module.css";
import BauhausGrid from "@/components/BauhausGrid";

export default function PrimaryPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroText}>
            <div className={styles.eyebrow}>Primary Education</div>
            <h1 className={styles.title}>Where curiosity becomes foundation.</h1>
            <p className={styles.subtitle}>
              Our primary curriculum is designed to spark a lifelong love of learning. We believe that play, active discovery, and structured exploration are the building blocks of academic confidence.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>A Glimpse into Early Learning</h2>
            <p className={styles.sectionSubtitle}>Joy, color, and structure colliding to create the perfect environment.</p>
          </div>
          <div className={styles.gridWrapper}>
            <BauhausGrid />
          </div>
        </div>
      </section>
      
      <section className={styles.contextSection}>
        <div className="container">
          <div className={styles.contextGrid}>
            <div className={styles.contextText}>
              <h3>Active Discovery</h3>
              <p>Children learn best when they are fully immersed. Our classrooms are designed as interactive laboratories where every block, book, and conversation is a learning opportunity.</p>
            </div>
            <div className={styles.contextText}>
              <h3>Core Skills</h3>
              <p>While play is central, we rigorously track and develop core literacy, numeracy, and social-emotional skills to ensure a seamless transition into secondary education.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
