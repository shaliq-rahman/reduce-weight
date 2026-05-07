"use client";

import React from "react";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Programme",
    links: [
      { href: "#how-it-works", label: "How It Works" },
      { href: "#phases", label: "5 Phases" },
      { href: "#benefits", label: "Why Us" },
      { href: "#pricing", label: "Pricing" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "#faq", label: "FAQs" },
      { href: "#trust", label: "Safety" },
      { href: "#testimonials", label: "Patient Stories" },
      { href: "#cta", label: "Book Consultation" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "mailto:care@reduce-wait.com", label: "care@reduce-wait.com" },
      { href: "tel:+919999999999", label: "+91 99999 99999" },
      { href: "#", label: "Mon–Sat · 9 AM to 8 PM IST" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bgGlow} aria-hidden />
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <div className={styles.brandHead}>
              <span className={styles.logoMark}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                </svg>
              </span>
              <h3>Reduce-Wait</h3>
            </div>
            <p className={styles.brandTagline}>
              Physician-led GLP-1 weight-loss programme for safe, lasting
              transformation. Delivered across Kerala.
            </p>
            <div className={styles.newsletter}>
              <label htmlFor="newsletter">Get weight-loss tips & updates</label>
              <form
                onSubmit={(e) => e.preventDefault()}
                className={styles.newsletterForm}
              >
                <input
                  id="newsletter"
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email"
                />
                <button type="submit" aria-label="Subscribe">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
                </button>
              </form>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className={styles.col}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Reduce-Wait. All rights reserved.
          </p>
          <div className={styles.socials} aria-label="Social links">
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
          <p className={styles.fineprint}>
            Disclaimer: Results vary. GLP-1 medication is prescription-only and
            should be taken under physician supervision.
          </p>
        </div>
      </div>
    </footer>
  );
}
