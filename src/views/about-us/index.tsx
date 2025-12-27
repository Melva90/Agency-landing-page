"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { usePagesSections } from "@/hooks/use-pages-sections";

import AboutSection from "@/views/about-us/hero-section";
import OurPurpose from "@/views/about-us/our-purpose";
import CompanyStats from "@/views/about-us/company-stats";
import OurTeam from "@/views/about-us/our-team";
import OurClients from "@/views/about-us/our-clients";
import OurJourney from "@/views/about-us/our-journey";
import Web3Revolution from "@/views/about-us/web3revolution";
import ClientDetail from "@/views/about-us/clientdetail";
import MaxWidthWrapper from "@/components/max-width-wrapper";


const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 90 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const Motion = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
};


const SECTION_MAP: Record<string, React.ReactNode> = {
  "hero-section": <AboutSection />,

  "our-purpose": (
    <MaxWidthWrapper>
      <OurPurpose />
    </MaxWidthWrapper>
  ),

  "company-statics": (
    <MaxWidthWrapper>
      <CompanyStats />
    </MaxWidthWrapper>
  ),

  "our-team": (
    <MaxWidthWrapper>
      <OurTeam />
    </MaxWidthWrapper>
  ),

  "our-clients": (
    <MaxWidthWrapper>
      <OurClients />
    </MaxWidthWrapper>
  ),

  "our-journey": (
    <MaxWidthWrapper>
      <OurJourney />
    </MaxWidthWrapper>
  ),

  "web3-revolution": <Web3Revolution />,

  "client-details-form": (
    <MaxWidthWrapper>
      <ClientDetail />
    </MaxWidthWrapper>
  ),
};


const IndexPage = () => {
  const { data, isLoading, error } = usePagesSections();

  if (isLoading || error) return null;

  const aboutPage = data?.find((p) => p.slug === "about-us");
  if (!aboutPage || !aboutPage.PageSection) return null;

  return (
    <main className="overflow-hidden">
      {aboutPage.PageSection
        .sort((a, b) => a.order - b.order)
        .map((section) => {
          const Component = SECTION_MAP[section.key];
          if (!Component) return null;

          return (
            <Motion key={section.key}>
              {Component}
            </Motion>
          );
        })}
    </main>
  );
};

export default IndexPage;
