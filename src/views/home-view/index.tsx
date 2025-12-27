"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { usePagesSections } from "@/hooks/use-pages-sections";

import HeroPage from "./hero-section";
import AboutSection from "@/views/home-view/about-section";
import ImageSection from "@/views/home-view/image-section";
import CryptoMarketing from "./crypto-marketing";
import OurServices from "./our-services";
import Trusted from "./trusted";
import CaseStudy from "./case-study";
import HowItWorks from "./how-it-works";
import ClientReview from "./client-review";
import GrowYourBrand from "./grow-your-brand";
import HaveAnyQuestion from "./have-any-question";
import BuildTogether from "./build-together";
import Blogs from "./blogs";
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
  "hero-section": <HeroPage />,

  "about-us": (
    <MaxWidthWrapper className="max-w-full">
      <AboutSection />
    </MaxWidthWrapper>
  ),

  "image-section": <ImageSection />,

  "crypto-marketing": (
    <MaxWidthWrapper>
      <CryptoMarketing />
    </MaxWidthWrapper>
  ),

  "our-services": <OurServices />,

  "trusted-clients": <Trusted />,

  "case-studies": <CaseStudy />,

  "how-it-works": (
    <MaxWidthWrapper>
      <HowItWorks />
    </MaxWidthWrapper>
  ),

  "client-review": (
    <MaxWidthWrapper>
      <ClientReview />
    </MaxWidthWrapper>
  ),

  "grow-your-brand": (
    <MaxWidthWrapper>
      <GrowYourBrand />
    </MaxWidthWrapper>
  ),

  "blogs": (
    <MaxWidthWrapper>
      <Blogs />
    </MaxWidthWrapper>
  ),

  "have-any-question": (
    <MaxWidthWrapper>
      <HaveAnyQuestion />
    </MaxWidthWrapper>
  ),

  "build-together": (
    <MaxWidthWrapper>
      <BuildTogether />
    </MaxWidthWrapper>
  ),
};


const IndexPage = () => {
  const { data, isLoading, error } = usePagesSections();

  if (isLoading || error) return null;

  const homePage = data?.find((p) => p.slug === "home");
  if (!homePage || !homePage.PageSection) return null;

  return (
    <div className="w-full">
      {homePage.PageSection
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
    </div>
  );
};

export default IndexPage;
