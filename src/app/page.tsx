import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Phases from "@/components/Phases";
import Benefits from "@/components/Benefits";
import Trust from "@/components/Trust";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Hero />
        <HowItWorks />
        <Stats />
        <Phases />
        <Benefits />
        <Trust />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
