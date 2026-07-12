"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import Link from "next/link";
import { Sparkle, List, X } from "@phosphor-icons/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Close menu on route change
    if (isOpen) toggleMenu();
  }, [pathname]);

  const toggleMenu = () => {
    if (!isOpen) {
      setIsOpen(true);
      gsap.to(menuRef.current, {
        yPercent: 100,
        duration: 0.6,
        ease: "power4.inOut"
      });
      gsap.fromTo(
        linksRef.current?.children || [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(menuRef.current, {
        yPercent: 0,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => setIsOpen(false)
      });
    }
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <Sparkle weight="fill" color="var(--accent-primary)" size={24} />
              </div>
              <span>Sunrise Heights</span>
            </div>
          </Link>
          
          <nav className={styles.navLinks}>
            <Link href="/approach">Our Approach</Link>
            <Link href="/primary">Primary</Link>
            <Link href="/secondary">Secondary</Link>
            <Link href="/activities">Activities</Link>
          </nav>
          
          <div className={styles.rightActions}>
            <Link href="/apply" style={{ textDecoration: 'none' }} className={styles.desktopApply}>
              <button className={styles.ctaButton}>Apply Now</button>
            </Link>
            <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Toggle Menu">
              {isOpen ? <X size={28} /> : <List size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={styles.mobileMenu} ref={menuRef}>
        <div className={styles.mobileMenuInner}>
          <div className={styles.mobileLinks} ref={linksRef}>
            <Link href="/approach" onClick={toggleMenu}>Our Approach</Link>
            <Link href="/primary" onClick={toggleMenu}>Primary</Link>
            <Link href="/secondary" onClick={toggleMenu}>Secondary</Link>
            <Link href="/activities" onClick={toggleMenu}>Activities</Link>
            <Link href="/apply" onClick={toggleMenu} className={styles.mobileApply}>
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
