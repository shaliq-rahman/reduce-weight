"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "I lost 18 kg in 5 months without any extreme dieting. The doctor was patient and the team helped me through every side effect.",
    name: "Reshma K.",
    location: "Kochi",
    image: "/profile_1.png",
    color: "linear-gradient(135deg,#fca5a5,#f43f5e)",
    weight: "−18 kg",
  },
  {
    quote:
      "After years of trying everything, this was the first programme that actually worked for me. The structured 5-phase plan made the difference.",
    name: "Anil M.",
    location: "Trivandrum",
    image: "/profile_2.png",
    color: "linear-gradient(135deg,#bef264,#84cc16)",
    weight: "−24 kg",
  },
  {
    quote:
      "The convenience of doorstep delivery and weekly check-ins kept me on track. My HbA1c also dropped from 7.6 to 5.8.",
    name: "Sarath P.",
    location: "Kozhikode",
    image: "/profile_3.png",
    color: "linear-gradient(135deg,#6ee7b7,#10b981)",
    weight: "−15 kg",
  },
];

export default function Testimonials() {
  return (
    <section className={`section-pad ${styles.section}`} id="testimonials">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">Patient Stories</span>
          <h2>Real journeys, lasting change.</h2>
          
          <div className={styles.avatarGroupContainer}>
            <div className={styles.avatarGroup}>
              <Image src="/profile_1.png" alt="Reshma" width={40} height={40} className={styles.avatarImage} />
              <Image src="/profile_2.png" alt="Anil" width={40} height={40} className={styles.avatarImage} />
              <Image src="/profile_3.png" alt="Sarath" width={40} height={40} className={styles.avatarImage} />
            </div>
            <p className={styles.avatarText}>Join hundreds of successful patients</p>
          </div>

          <p>
            Hear from patients who transformed their health with our
            physician-led programme.
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className={styles.card}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              whileHover={{ y: -8 }}
            >
              <div className={styles.quoteIcon} aria-hidden>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 7H6a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h.5L5 19h2l2.5-3H10V7zm9 0h-3a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h.5L14 19h2l2.5-3h.5V7z" />
                </svg>
              </div>
              <div className={styles.stars} aria-label="5 out of 5 stars">★★★★★</div>
              <p className={styles.quote}>“{t.quote}”</p>
              <div className={styles.footer}>
                <div className={styles.person}>
                  <div className={styles.avatarWrap}>
                    <Image 
                      src={t.image} 
                      alt={t.name} 
                      width={48} 
                      height={48} 
                      className={styles.personImage} 
                    />
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location}</span>
                  </div>
                </div>
                <div className={styles.weight}>
                  <strong>{t.weight}</strong>
                  <span>weight loss</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
