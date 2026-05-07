"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Benefits.module.css";

const benefits = [
  {
    title: "Personalized treatment plans",
    description:
      "Every body is different. Your doctor tailors medication dosage and nutrition plan to your unique metabolic profile.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: "#10b981",
    tint: "rgba(16, 185, 129, 0.12)",
  },
  {
    title: "Proactive side-effect management",
    description:
      "We monitor your progress closely and adjust protocols to minimize discomfort and keep you energized.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="M4.93 4.93l2.83 2.83" />
        <path d="M16.24 16.24l2.83 2.83" />
        <path d="M2 12h4" />
        <path d="M18 12h4" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    color: "#10b981",
    tint: "rgba(16, 185, 129, 0.12)",
  },
  {
    title: "Sustainable off-ramp",
    description:
      "We help you taper medication safely and build lasting habits — so progress continues, even after the meds.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    color: "#84cc16",
    tint: "rgba(132, 204, 22, 0.12)",
  },
  {
    title: "Doorstep delivery, cold-chain",
    description:
      "Your medication arrives in temperature-controlled packaging, anywhere across Kerala.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    color: "#f59e0b",
    tint: "rgba(245, 158, 11, 0.12)",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function Benefits() {
  return (
    <section className={`section-pad ${styles.section}`} id="benefits">
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.imageWrap}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.imageGlow} aria-hidden />
          <div className={styles.imageContainer}>
            <Image
              src="/doctor_consult_real.png"
              alt="Doctor consultation"
              width={640}
              height={640}
              className={styles.image}
            />
          </div>

          <div className={styles.statBubble}>
            <strong>4.9/5</strong>
            <span>1,200+ reviews</span>
          </div>

          <div className={styles.tagBubble}>
            <span className={styles.tagDot} />
            Online + In-clinic available
          </div>
        </motion.div>

        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span variants={itemVariants} className="section-eyebrow">
            Why Choose Us
          </motion.span>
          <motion.h2 variants={itemVariants}>
            Physician-led care, every step of the way.
          </motion.h2>
          <motion.p variants={itemVariants} className={styles.subtitle}>
            We combine cutting-edge GLP-1 therapy with continuous medical
            oversight — so your weight loss is safe, effective, and lasting.
          </motion.p>

          <ul className={styles.list}>
            {benefits.map((b) => (
              <motion.li key={b.title} variants={itemVariants}>
                <span
                  className={styles.icon}
                  style={{ background: b.tint, color: b.color }}
                >
                  {b.icon}
                </span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
