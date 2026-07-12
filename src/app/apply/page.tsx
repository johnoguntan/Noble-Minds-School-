"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import styles from "./Apply.module.css";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";

const STEPS = [
  { id: "intro", title: "Let's get started." },
  { id: "parent", title: "Parent / Guardian Details" },
  { id: "child", title: "Student Details" },
  { id: "review", title: "Final Review" }
];

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    gradeLevel: ""
  });

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      // Simple GSAP transition
      gsap.to(formRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        onComplete: () => {
          setCurrentStep(s => s + 1);
          gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        }
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      gsap.to(formRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
          setCurrentStep(s => s - 1);
          gsap.fromTo(formRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        }
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    gsap.to(formRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.4,
      onComplete: () => {
        setIsSubmitted(true);
        gsap.fromTo(formRef.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" });
      }
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Intro
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Begin their journey.</h2>
            <p className={styles.stepDesc}>
              Applying to Sunrise Heights is the first step towards a transformative educational experience. 
              This brief form will help us understand your family's needs and initiate the enrollment dialogue.
            </p>
            <button type="button" className={styles.primaryButton} onClick={handleNext}>
              Start Application <ArrowRight weight="bold" />
            </button>
          </div>
        );
      case 1: // Parent
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Parent / Guardian Details</h2>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Full Name</label>
              <input className={styles.input} type="text" placeholder="e.g. Jane Doe" value={formData.parentName} onChange={e => setFormData({...formData, parentName: e.target.value})} autoFocus />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Email Address</label>
              <input className={styles.input} type="email" placeholder="jane@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Phone Number</label>
              <input className={styles.input} type="tel" placeholder="+234 XXX XXXX" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.ghostButton} onClick={handleBack}>Back</button>
              <button type="button" className={styles.primaryButton} onClick={handleNext}>Continue</button>
            </div>
          </div>
        );
      case 2: // Child
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Student Details</h2>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Student's Full Name</label>
              <input className={styles.input} type="text" placeholder="e.g. John Doe" value={formData.childName} onChange={e => setFormData({...formData, childName: e.target.value})} autoFocus />
            </div>
            <div className={styles.rowGroup}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Age</label>
                <input className={styles.input} type="number" placeholder="8" value={formData.childAge} onChange={e => setFormData({...formData, childAge: e.target.value})} />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Applying for Grade</label>
                <select className={styles.select} value={formData.gradeLevel} onChange={e => setFormData({...formData, gradeLevel: e.target.value})}>
                  <option value="" disabled>Select Grade</option>
                  <option value="primary1">Primary 1</option>
                  <option value="primary6">Primary 6</option>
                  <option value="jss1">JSS 1</option>
                  <option value="ss1">SS 1</option>
                </select>
              </div>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.ghostButton} onClick={handleBack}>Back</button>
              <button type="button" className={styles.primaryButton} onClick={handleNext}>Review</button>
            </div>
          </div>
        );
      case 3: // Review
        return (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Ready to submit?</h2>
            <div className={styles.reviewBox}>
              <div className={styles.reviewItem}>
                <span>Parent:</span> {formData.parentName || "Not provided"}
              </div>
              <div className={styles.reviewItem}>
                <span>Email:</span> {formData.email || "Not provided"}
              </div>
              <div className={styles.reviewItem}>
                <span>Student:</span> {formData.childName || "Not provided"} ({formData.gradeLevel || "Grade not set"})
              </div>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.ghostButton} onClick={handleBack}>Edit Details</button>
              <button type="button" className={styles.submitButton} onClick={handleSubmit}>Submit Application</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        
        {/* Progress Sidebar/Header */}
        {!isSubmitted && (
          <div className={styles.progressContainer}>
            {STEPS.map((step, idx) => (
              <div key={idx} className={`${styles.progressDot} ${idx === currentStep ? styles.activeDot : ''} ${idx < currentStep ? styles.completedDot : ''}`}>
                <span className={styles.dotLabel}>{step.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Form Area */}
        <div className={styles.formArea} ref={formRef}>
          {isSubmitted ? (
            <div className={styles.successState}>
              <div className={styles.successIcon}><CheckCircle weight="fill" size={64} /></div>
              <h2 className={styles.successTitle}>Application Received.</h2>
              <p className={styles.successDesc}>
                Thank you, {formData.parentName || "Parent"}. We have received your application for {formData.childName || "your child"}. 
                Our admissions office will contact you at {formData.email} within 48 hours to schedule the initial interview.
              </p>
            </div>
          ) : (
            <form onSubmit={e => e.preventDefault()} className={styles.form}>
              {renderStep()}
            </form>
          )}
        </div>

      </div>
    </main>
  );
}
