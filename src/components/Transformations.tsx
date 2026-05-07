"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./Transformations.module.css";

type Story = {
  name: string;
  age: number;
  city: string;
  startKg: number;
  endKg: number;
  weeks: number;
  beforeImg: string;
  afterImg: string;
  occasion?: string;
  story: string;
  highlight: string;
};

const stories: Story[] = [
  {
    name: "Aishwarya",
    age: 28,
    city: "Kochi",
    startKg: 82,
    endKg: 64,
    weeks: 22,
    occasion: "Bridal transformation",
    beforeImg: "/transform-1-before.jpg",
    afterImg: "/transform-1-after.jpg",
    story:
      "Started 6 months before my wedding. Lost 18 kg without crash diets — the doctor’s plan made it doable.",
    highlight: "Down to her wedding-day goal weight, glowing and confident.",
  },
  {
    name: "Meera",
    age: 34,
    city: "Trivandrum",
    startKg: 91,
    endKg: 67,
    weeks: 28,
    occasion: "Fit-mom comeback",
    beforeImg: "/transform-2-before.jpg",
    afterImg: "/transform-2-after.jpg",
    story:
      "After two pregnancies I felt stuck. Now I run 5 km, lift weights, and finally feel like me again.",
    highlight: "Back to her pre-pregnancy weight + a stronger core.",
  },
  {
    name: "Divya",
    age: 31,
    city: "Kozhikode",
    startKg: 78,
    endKg: 60,
    weeks: 20,
    occasion: "Athlete-mode",
    beforeImg: "/transform-3-before.jpg",
    afterImg: "/transform-3-after.jpg",
    story:
      "I went from avoiding mirrors to teaching pilates classes. The off-ramp coaching is what really kept it off.",
    highlight: "Sustained 18 kg loss with muscle preserved.",
  },
];

function Card({ s, index }: { s: Story; index: number }) {
  const lost = s.startKg - s.endKg;
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <div className={styles.imagePair}>
        <figure className={`${styles.imageBox} ${styles.beforeBox}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.beforeImg}
            alt={`${s.name} — before`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <figcaption>Before · {s.startKg} kg</figcaption>
        </figure>
        <figure className={`${styles.imageBox} ${styles.afterBox}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.afterImg}
            alt={`${s.name} — after`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <figcaption>After · {s.endKg} kg</figcaption>
        </figure>
        <div className={styles.lossBadge} aria-label={`Lost ${lost} kilograms`}>
          <span>−{lost} kg</span>
          <small>in {s.weeks} weeks</small>
        </div>
      </div>

      <div className={styles.body}>
        {s.occasion && <span className={styles.tag}>{s.occasion}</span>}
        <h3>
          {s.name}, {s.age} <span className={styles.city}>· {s.city}</span>
        </h3>
        <p className={styles.story}>“{s.story}”</p>
        <p className={styles.highlight}>{s.highlight}</p>
      </div>
    </motion.div>
  );
}

export default function Transformations() {
  return (
    <section className={`section-pad ${styles.section}`} id="transformations">
      <div className={`container ${styles.wrap}`}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Fat to Fit</span>
          <h2>
            Real women.<br />
            <span className={styles.gradient}>Real transformations.</span>
          </h2>
          <p>
            From bridal goals to fit-mom comebacks — see how women across Kerala
            turned their health around with our physician-led plan.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {stories.map((s, i) => (
            <Card key={s.name} s={s} index={i} />
          ))}
        </div>

        <motion.div
          className={styles.outcome}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.outcomeStat}>
            <strong>20 kg</strong>
            <span>average loss across our bridal cohort</span>
          </div>
          <a href="#pricing" className="btn btn-primary">
            Start Your Transformation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
