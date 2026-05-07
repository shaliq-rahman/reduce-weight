"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "Who is eligible for the GLP-1 weight loss program?",
    answer:
      "Our program is designed for adults who are overweight or obese (BMI ≥ 25), especially those struggling with constant hunger or difficulty losing weight. All patients go through a doctor consultation to ensure the treatment is safe and appropriate.",
  },
  {
    question: "Is this program safe?",
    answer:
      "Yes — GLP-1 medications are clinically approved and widely used globally, with continuous physician supervision throughout your journey.",
  },
  {
    question: "How is the medication taken?",
    answer:
      "GLP-1 medication is self-administered subcutaneously using a simple, pre-filled pen device — once a week, at a time that suits you.",
  },
  {
    question: "How do the injections work?",
    answer:
      "GLP-1 medications mimic a natural hormone that helps reduce appetite, control cravings, and keep you fuller for longer — making weight loss sustainable without extreme dieting.",
  },
  {
    question: "Do I need to follow a strict diet or exercise plan?",
    answer:
      "No extreme dieting required. We provide practical, easy-to-follow nutrition guidance so you can lose weight without feeling restricted or overwhelmed.",
  },
  {
    question: "How much weight can I expect to lose?",
    answer:
      "Most patients lose 15–25% of their body weight over a few months, depending on consistency and dosage. Many also report reduced cravings and better control over eating habits.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Weight loss typically begins within the first few weeks of treatment. The rate varies — we recommend continuing under physician supervision for at least 3 months for maximum results.",
  },
  {
    question: "How is the medication delivered?",
    answer:
      "Your medication is delivered across Kerala straight to your doorstep in temperature-controlled packaging, ensuring full safety and efficacy.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={`section-pad ${styles.section}`} id="faq">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">FAQs</span>
          <h2>Questions, answered.</h2>
          <p>
            Everything you need to know about the programme and GLP-1
            medication.
          </p>
        </motion.div>

        <motion.div
          className={styles.accordion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {faqs.map((faq, index) => {
            const open = activeIndex === index;
            return (
              <motion.div
                key={index}
                className={`${styles.item} ${open ? styles.itemOpen : ""}`}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <button
                  className={styles.header2}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={open}
                >
                  <span className={styles.qNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.qText}>{faq.question}</span>
                  <span
                    className={`${styles.icon} ${open ? styles.iconOpen : ""}`}
                    aria-hidden
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className={styles.content}>{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className={styles.helpCard}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <h3>Still have questions?</h3>
            <p>Talk to one of our physicians — no obligation, no pressure.</p>
          </div>
          <a href="#pricing" className="btn btn-primary">Book a Free Call</a>
        </motion.div>
      </div>
    </section>
  );
}
