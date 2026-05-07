"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./Stats.module.css";

type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  decimals?: number;
};

const stats: Stat[] = [
  {
    value: 22,
    suffix: "%",
    label: "Avg. body weight loss",
    description: "across our 5-phase programme",
  },
  {
    value: 4.9,
    suffix: "/5",
    decimals: 1,
    label: "Patient satisfaction",
    description: "rated by ongoing patients",
  },
  {
    value: 98,
    suffix: "%",
    label: "Adherence rate",
    description: "thanks to physician support",
  },
  {
    value: 14,
    suffix: " districts",
    label: "Across Kerala",
    description: "doorstep cold-chain delivery",
  },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(stat.value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  const formatted = stat.decimals
    ? n.toFixed(stat.decimals)
    : Math.round(n).toString();

  return (
    <span ref={ref}>
      {stat.prefix}
      {formatted}
      {stat.suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className={styles.section} id="stats">
      <div className={`container ${styles.wrap}`}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow" style={{ background: "rgba(255,255,255,0.12)", color: "white", borderColor: "rgba(255,255,255,0.18)" }}>
            By the Numbers
          </span>
          <h2>Real outcomes, real patients.</h2>
          <p>Our results speak for themselves — backed by clinical protocols and continuous physician oversight.</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className={styles.card}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
            >
              <div className={styles.value}>
                <Counter stat={s} />
              </div>
              <div className={styles.label}>{s.label}</div>
              <div className={styles.desc}>{s.description}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
