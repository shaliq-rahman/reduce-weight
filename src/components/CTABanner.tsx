"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./CTABanner.module.css";

export default function CTABanner() {
  return (
    <section className={styles.section} id="cta">
      <div className="container">
        <motion.div
          className={styles.banner}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.glow} aria-hidden />
          <div className={styles.content}>
            <span className={styles.eyebrow}>Take the first step</span>
            <h2>
              Your healthier life starts <br />
              with one consultation.
            </h2>
            <p>
              Book a free, no-pressure call with our physician team. We’ll
              assess your goals and recommend the right plan.
            </p>
            <div className={styles.actions}>
              <a href="#pricing" className="btn btn-light">
                Book Free Consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
              </a>
              <a href="#faq" className={styles.ghostBtn}>
                Have questions? See FAQs
              </a>
            </div>
          </div>

          <div className={styles.statsCol} aria-hidden>
            <div className={styles.statBig}>
              <span className={styles.statNum}>15-25%</span>
              <span className={styles.statLabel}>Body weight loss</span>
            </div>
            <div className={styles.statSmall}>
              <span>Once-weekly injection</span>
              <span>No extreme diets</span>
              <span>Doorstep delivery</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
