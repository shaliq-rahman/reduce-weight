"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./Trust.module.css";

const pillars = [
  {
    title: "Clinically approved medication",
    description:
      "Only physician-prescribed, regulator-approved GLP-1 therapies are dispensed under strict cold chain.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Physician-led & continuous oversight",
    description:
      "Every dose change and side-effect is reviewed by a licensed physician — never automated alone.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    title: "Privacy-first patient data",
    description:
      "Your records are encrypted, stored securely, and never shared without your written consent.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "Cold-chain doorstep delivery",
    description:
      "Temperature-controlled packaging delivered across all 14 districts of Kerala — straight to you.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function Trust() {
  return (
    <section className={`section-pad ${styles.section}`} id="trust">
      <div className={`container ${styles.wrap}`}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Why It’s Safe</span>
          <h2>
            Built on clinical rigor.<br />
            <span className={styles.highlight}>Backed by real doctors.</span>
          </h2>
          <p>
            We follow the same protocols used in leading endocrinology
            practices — translated into a plan that actually fits your life.
          </p>
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <strong>ISO-grade</strong>
              <span>Pharmacy partner</span>
            </div>
            <div className={styles.metaItem}>
              <strong>HIPAA-style</strong>
              <span>Data privacy</span>
            </div>
            <div className={styles.metaItem}>
              <strong>24×7</strong>
              <span>Care helpline</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              className={styles.card}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              whileHover={{ y: -4 }}
            >
              <span className={styles.icon}>{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
