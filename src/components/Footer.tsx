"use client";
import { useState } from "react";
import styles from "./Footer.module.css";
import confetti from "canvas-confetti";
import Link from "next/link";
import { ArrowRight, InstagramLogo, TwitterLogo, LinkedinLogo } from "@phosphor-icons/react";

export default function Footer() {
  const [clickCount, setClickCount] = useState(0);
  const [subscribed, setSubscribed] = useState(false);

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 5) {
      // Easter egg preserved for the kids!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FF6B6B", "#4ECDC4", "#FFD166", "#1A535C"]
      });
      setClickCount(0);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        
        {/* Column 1: Brand & Socials */}
        <div className={styles.brandCol}>
          <div 
            className={styles.logo} 
            onClick={handleLogoClick}
            title="Click me 5 times!"
          >
            Lumina Institute
          </div>
          <p className={styles.desc}>
            Empowering the next generation through curiosity, creativity, and community. An elite foundation for tomorrow's leaders.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink}><InstagramLogo size={24} /></a>
            <a href="#" className={styles.socialLink}><TwitterLogo size={24} /></a>
            <a href="#" className={styles.socialLink}><LinkedinLogo size={24} /></a>
          </div>
        </div>

        {/* Column 2: Explore */}
        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>Explore</h4>
          <Link href="/primary" className={styles.link}>Primary School</Link>
          <Link href="/secondary" className={styles.link}>Secondary School</Link>
          <Link href="/approach" className={styles.link}>Our Approach</Link>
          <Link href="/activities" className={styles.link}>Co-Curriculars</Link>
        </div>

        {/* Column 3: Admissions */}
        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>Admissions</h4>
          <Link href="/apply" className={styles.link}>How to Apply</Link>
          <Link href="#" className={styles.link}>Tuition & Fees</Link>
          <Link href="#" className={styles.link}>Book a Tour</Link>
          <Link href="#" className={styles.link}>Scholarships</Link>
        </div>

        {/* Column 4: Newsletter */}
        <div className={styles.newsletterCol}>
          <h4 className={styles.colTitle}>Stay Updated</h4>
          <p className={styles.newsletterDesc}>Get the latest news, term dates, and events straight to your inbox.</p>
          <form onSubmit={handleSubscribe} className={styles.form}>
            <div className={styles.inputWrapper}>
              <input 
                type="email" 
                placeholder="Email address" 
                className={styles.input} 
                required 
                disabled={subscribed}
              />
              <button 
                type="submit" 
                className={`${styles.submitBtn} ${subscribed ? styles.submitBtnSuccess : ""}`}
                disabled={subscribed}
                aria-label="Subscribe"
              >
                {subscribed ? "✓" : <ArrowRight size={16} weight="bold" />}
              </button>
            </div>
          </form>
        </div>

      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p className={styles.copyright}>© {new Date().getFullYear()} Lumina Institute. All rights reserved.</p>
        <div className={styles.legalLinks}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Safeguarding</a>
        </div>
      </div>
    </footer>
  );
}
