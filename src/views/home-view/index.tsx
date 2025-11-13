"use client";

import React from "react";
import { motion, Variants } from "framer-motion"; 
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

const IndexPage = () => {
  return (
    <div className="w-full">
      <HeroPage />


      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper className="max-w-full">
          <AboutSection />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <ImageSection />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <CryptoMarketing />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <OurServices />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Trusted />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <CaseStudy />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <HowItWorks />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <ClientReview />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <GrowYourBrand />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <Blogs />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <HaveAnyQuestion />
        </MaxWidthWrapper>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <MaxWidthWrapper>
          <BuildTogether />
        </MaxWidthWrapper>
      </motion.div>
    </div>
  );
};

export default IndexPage;
