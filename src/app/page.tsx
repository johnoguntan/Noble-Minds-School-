"use client";
import { useEffect } from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Timeline from "@/components/Timeline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Refresh ScrollTrigger to ensure all triggers calculate correct positions after render
    // especially important when mixing pinned sections and regular scroll
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  return (
    <main style={{ position: "relative", zIndex: 1, overflowX: "hidden" }}>
      <Hero />
      <Features />
      <Testimonials />
      <Timeline />
    </main>
  );
}
