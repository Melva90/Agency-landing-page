"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import AboutSection from "@/views/about-us/hero-section";
import OurPurpose from "@/views/about-us/our-purpose";
import CompanyStats from "@/views/about-us/company-stats";
import OurTeam from "@/views/about-us/our-team";
import OurClients from "@/views/about-us/our-clients";
import Web3Revolution from "@/views/about-us/web3revolution";
import ClientDetail from "@/views/about-us/clientdetail";
import OurJourney from "@/views/about-us/our-journey";
import MaxWidthWrapper from "@/components/max-width-wrapper";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 90 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function IndexPage() {
  return (
    <main className="overflow-hidden">
      <AboutSection />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <OurPurpose />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <CompanyStats />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <OurTeam />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <OurClients />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <OurJourney />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Web3Revolution />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <ClientDetail />
        </MaxWidthWrapper>
      </motion.div>
    </main>
  );
}
