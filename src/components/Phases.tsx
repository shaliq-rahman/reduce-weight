"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Phases.module.css';

const phases = [
  { 
    id: "phase-1",
    phase: "Phase 1",
    title: "Habit Activation & GLP-1 Initiation", 
    desc: "We start with low-dose GLP-1, labs, and onboarding. Build habits around food logging, hydration, and movement." 
  },
  { 
    id: "phase-2",
    phase: "Phase 2",
    title: "Routine Building & Dose Tolerance", 
    desc: "As your dose increases, we adjust nutrition and exercise. You’ll start resistance training and optimize meal timing." 
  },
  { 
    id: "phase-3",
    phase: "Phase 3",
    title: "Acceleration & Muscle Protection", 
    desc: "We maximize fat loss and preserve muscle. Strength training and nutrition support your body." 
  },
  { 
    id: "phase-4",
    phase: "Phase 4",
    title: "Deepening & Plateau Defense", 
    desc: "We help you overcome weight stalls with macro adjustments. Our GI health support minimizes discomfort and side effects." 
  },
  { 
    id: "phase-5",
    phase: "Phase 5",
    title: "Transition & Off-Ramp Optimization", 
    desc: "We lock in your results, taper coaching, lower medication doses, and teach long-term relapse prevention." 
  },
];

const PhaseCard = ({ data, index }: { data: typeof phases[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  return (
    <div 
      ref={ref} 
      className={`${styles.card} ${isInView ? styles.cardActive : styles.cardInactive}`}
    >
      <div className={styles.cardNumber}>0{index + 1}</div>
      <div className={styles.cardContent}>
        <span className={styles.phaseLabel}>{data.phase}</span>
        <h3>{data.title}</h3>
        <p>{data.desc}</p>
      </div>
    </div>
  );
};

export default function Phases() {
  return (
    <section className={styles.section} id="phases">
      <div className={`container ${styles.container}`}>
        
        <div className={styles.stickyCol}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">The Programme</span>
            <h2>5 Phases.<br />One transformation.</h2>
            <p className={styles.subtitle}>From first dose to lasting habits</p>
            <p className={styles.desc}>
              Every phase is crafted to accelerate progress, protect muscle,
              and prevent relapse — guided by your physician at each step.
            </p>
            <div className={styles.actions}>
              <a href="#pricing" className="btn btn-primary">Talk to an Rx Expert</a>
              <a href="#pricing" className="btn btn-ghost">View Plans</a>
            </div>
          </motion.div>
        </div>

        <div className={styles.scrollCol}>
          <div className={styles.timeline}></div>
          {phases.map((phase, index) => (
            <PhaseCard key={phase.id} data={phase} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
