"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: "01",
    title: "Doctor Consultation",
    description:
      "Start with an expert assessment to ensure GLP-1 therapy is right and safe for you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Prescription & Medication",
    description:
      "Receive clinically approved, once-weekly self-administered GLP-1 injections delivered to your door.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 2 4 4-9 9-4 1 1-4 9-9z" />
        <path d="m13 7 4 4" />
        <path d="M3 21h7" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Structured Support",
    description:
      "Follow our practical, no-extreme-dieting nutrition guidance and lose 15-25% of body weight.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function HowItWorks() {
  return (
    <section className={`section-pad ${styles.section}`} id="how-it-works">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">How It Works</span>
          <h2>Three steps to a healthier you</h2>
          <p>A simple, science-backed path to lasting weight loss — guided by a physician at every step.</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className={styles.connector} aria-hidden />
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              <div className={styles.iconWrap}>
                <span className={styles.iconBg} aria-hidden />
                <span className={styles.iconInner}>{step.icon}</span>
              </div>
              <div className={styles.number}>{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
