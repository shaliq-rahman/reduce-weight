"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";

const stats = [
  { value: "15-25%", label: "Avg. Body Weight Loss" },
  { value: "5-Phase", label: "Structured Programme" },
  { value: "1:1", label: "Physician Oversight" },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.bgGradient} aria-hidden />
      <div className={styles.bgGrid} aria-hidden />
      <span className={`${styles.blob} ${styles.blobA}`} aria-hidden />
      <span className={`${styles.blob} ${styles.blobB}`} aria-hidden />

      <div className={`container ${styles.heroGrid}`}>
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <span className={styles.badgeDot} />
            Now accepting patients across Kerala
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            Lose weight,{" "}
            <span className={styles.headlineGradient}>safely &amp; for good.</span>
          </motion.h1>

          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Physician-led GLP-1 weight-loss programme.
          </motion.p>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            Lose <strong>15–25% of your body weight</strong> with clinically
            approved GLP-1 medication, expert doctor consultation, and a
            structured 5-phase support system — all in one plan.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <a href="#pricing" className="btn btn-primary">
              Start Your Programme
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
            </a>
            <a href="#how-it-works" className="btn btn-ghost">
              See How It Works
            </a>
          </motion.div>

          <motion.div
            className={styles.trustRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <div className={styles.avatars} aria-hidden>
              <span style={{ background: "linear-gradient(135deg,#fca5a5,#f43f5e)" }}>K</span>
              <span style={{ background: "linear-gradient(135deg,#bef264,#84cc16)" }}>R</span>
              <span style={{ background: "linear-gradient(135deg,#6ee7b7,#10b981)" }}>S</span>
              <span style={{ background: "linear-gradient(135deg,#fcd34d,#f59e0b)" }}>+</span>
            </div>
            <div className={styles.trustText}>
              <div className={styles.stars} aria-label="Rated 4.9 out of 5">
                {"★★★★★"}
              </div>
              <span>Trusted by hundreds of patients across Kerala</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroImageWrap}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <div className={styles.heroImageGlow} aria-hidden />
          <motion.div 
          className={styles.heroImageContainer}
          initial={{ opacity: 0, scale: 0.8, rotateY: 15, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 50 }}
          whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
        >
          <Image 
            src="/hero_image_athlete.png" 
            alt="Medical Weight Loss Illustration" 
            width={600} 
            height={600} 
            className={styles.heroImage}
            priority
          />
        </motion.div>

          <motion.div
            className={`${styles.floatCard} ${styles.floatCardTop}`}
            initial={{ opacity: 0, x: -20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className={styles.floatIcon} style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <strong>Clinically approved</strong>
              <span>GLP-1 once-weekly</span>
            </div>
          </motion.div>

          <motion.div
            className={`${styles.floatCard} ${styles.floatCardBottom}`}
            initial={{ opacity: 0, x: 20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <div className={styles.floatIcon} style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z"/></svg>
            </div>
            <div>
              <strong>Doctor-led</strong>
              <span>Personalized care</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className={`container ${styles.statsRow}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
      >
        {stats.map((s) => (
          <div key={s.label} className={styles.statItem}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
