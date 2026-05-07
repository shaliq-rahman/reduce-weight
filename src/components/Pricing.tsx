"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./Pricing.module.css";

type Plan = {
  name: string;
  duration: string;
  price: string;
  per: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    duration: "1 Month",
    price: "₹14,999",
    per: "billed monthly",
    description: "Try the programme and see initial results.",
    features: [
      "Doctor consultation",
      "1 month GLP-1 medication",
      "Doorstep delivery (Kerala)",
      "Basic nutrition guidance",
      "Monthly check-in",
    ],
    cta: "Get Started",
  },
  {
    name: "Transform",
    duration: "3 Months",
    price: "₹39,999",
    per: "₹13,333 / mo",
    description: "Most popular — covers Phase 1 to 3 of the programme.",
    features: [
      "Everything in Starter",
      "3 months GLP-1 medication",
      "Personalized nutrition & training",
      "Bi-weekly physician check-ins",
      "GI side-effect support",
      "Plateau defense protocols",
    ],
    cta: "Start Transformation",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Lifetime",
    duration: "6 Months",
    price: "₹74,999",
    per: "₹12,499 / mo",
    description: "Full 5-phase programme with off-ramp coaching.",
    features: [
      "Everything in Transform",
      "6 months GLP-1 medication",
      "Full 5-phase coverage",
      "Weekly 1:1 physician access",
      "Strength & muscle protection plan",
      "Off-ramp & relapse prevention",
    ],
    cta: "Talk to a Doctor",
  },
];

export default function Pricing() {
  return (
    <section className={`section-pad ${styles.section}`} id="pricing">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Programme Plans</span>
          <h2>Choose your transformation plan</h2>
          <p>Transparent, all-inclusive pricing. Medication, doctor consultations, and ongoing support — all in one plan.</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`${styles.card} ${plan.highlight ? styles.cardHighlight : ""}`}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              whileHover={{ y: plan.highlight ? -10 : -6 }}
            >
              {plan.badge && <span className={styles.badge}>{plan.badge}</span>}
              <div className={styles.planHead}>
                <span className={styles.planDuration}>{plan.duration}</span>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <div className={styles.priceBlock}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.per}>{plan.per}</span>
              </div>

              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className={styles.check} aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#faq"
                className={`btn ${plan.highlight ? "btn-primary" : "btn-light"} ${styles.cta}`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <p className={styles.note}>
          * Prices indicative. Final dosage and plan are confirmed after your initial physician consultation.
        </p>
      </div>
    </section>
  );
}
