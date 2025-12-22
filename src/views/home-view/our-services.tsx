"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";

const MotionCard = motion(Card);
const MotionH2 = motion.h2;
const MotionDiv = motion.div;

const services = [
  {
    title: "PR & Media Outreach.",
    desc: "Boost your brand visibility with targeted media strategies and comprehensive outreach programs.",
    button: "Get Featured",
    tags: ["PRESS RELEASE", "MEDIA OUTREACH", "PUBLIC RELATIONS", "BRAND VISIBILITY", "STRATEGIC PARTNERSHIP"],
  },
  {
    title: "Content & Copywriting.",
    desc: "Craft compelling narratives that turn attention into trust and audiences into loyal communities.",
    button: "Explore Our Services",
    tags: ["COPYWRITING", "CONTENT MARKETING", "EDUCATION","CRYPTO", "ENGAGEMENT", "WEB3"],
  },
  {
    title: "Web Design & Development.",
    desc: "Build visually stunning, high-performance websites tailored to every brand.",
    button: "Start Your Project",
    tags: ["WEB DESIGN","UI/UX", "DEVELOPMENT", "RESPONSIVE DESIGN"],
  },
  {
    title: "Brand Strategy & Identity.",
    desc: "Build a brand identity rooted in clarity, relevance, and a vision that commands attention in the market.",
    button: "Discover Your Direction",
    tags: ["BRANDING", "STRATEGY", "IDENTITY", "VISUAL DESIGN", "MARKET POSITIONING"],
  },
  {
    title: "Influencer & Community Marketing.",
    desc: "Collaborate with key influencers and cultivate community trust to amplify your brand's reach and impact. ",
    button: "Connect with Influencers",
    tags: ["INFLUENCER MARKETING", "COMMUNITY ENGAGEMENT", "BRAND LOYALTY", "SOCIAL IMPACT"],
  },
  {
    title: "Analytics & Performance Tracking.",
    desc: "Utilize data-driven insights to optimize campaign performance and maximize ROI.",
    button: "Track Your Success",
    tags: ["ANALYTICS", "DATA INSIGHTS","PERFORMANCE", "ROI", "STRATEGY"],
  },
];

const headingVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 12,
      delay: 0.2,
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 15 },
  },
};

export default function OurServices() {
  return (
    <section id="our-services" className="font-host w-full bg-black text-white px-6 md:px-12 lg:px-20 py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center gap-2 mb-6 lg:mb-0">
            <span className="w-2 h-2 lg:w-4 lg:h-4 rounded-full bg-primary" />
            <span className="text-primary font-medium text-sm sm:text-base md:text-lg lg:text-xl">
              Our Services
            </span>
          </div>
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-10 lg:gap-12 relative">
              <Image
                src="/assets/updown.png"
                alt="updown icon"
                width={80}
                height={80}
                className="object-contain -mt-20 sm:mb-0 w-14 md:w-20 lg:w-24"
              />
              <MotionH2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight"
              >
                What We Do for <br className="hidden sm:block" /> Web3 Brands
              </MotionH2>
            </div>
            <Link href="/contact-us">
            <Button
              variant="link"
              className="text-white hover:text-primary flex items-center gap-2 text-sm sm:text-base md:text-lg font-medium pl-0 mt-4 lg:ml-32"
            >
              Let’s Build Together <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
          </div>
        </div>
        <MotionDiv
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 items-stretch"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {services.map((service, i) => (
            <MotionCard
              key={i}
              whileHover={{
                y: -6,
                boxShadow: "0 10px 25px rgba(0, 255, 255, 0.15)",
                borderColor: "rgb(6,182,212)",
              }}
              transition={{ duration: 0.25 }}
              className="relative bg-(--color-bg-1) border border-(--color-border-2) rounded-2xl shadow-md overflow-hidden flex flex-col justify-between p-8 sm:p-9 md:p-10 min-h-124 transition"
            >
              <div>
                <div className="flex justify-between items-start mb-5 sm:mb-6">
                  <CardTitle className="font-instrument text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white max-w-[80%] leading-snug">
                    {service.title}
                  </CardTitle>
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white flex items-center justify-center shrink-0">
                    <Image
                      src="/assets/card-coin.png"
                      alt="service icon"
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </div>
                </div>
                <p className="font-instrument text-(--color-light-1) text-sm sm:text-base leading-relaxed mt-6 lg:mt-20">
                  {service.desc}
                </p>
              </div>

              <div className="flex justify-center mt-6">
                <Button
                  asChild
                  variant="outline"
                  className="w-[90%] justify-center border border-white/25 bg-transparent text-(--color-light-5) hover:border-primary hover:text-primary text-sm sm:text-base"
                >
                  <Link href={`/enquiry?service=${encodeURIComponent(service.title)}`}>
                    {service.button} <ArrowUpRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap justify-start gap-2 sm:gap-3 mt-5 sm:mt-6">
                {service.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs sm:text-sm border border-gray-700 text-(--color-light-1) px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Image
                src="/assets/updown.png"
                alt="decoration"
                width={140}
                height={140}
                className="absolute -bottom-1 -right-8 opacity-10 rotate-[-20deg]"
              />
            </MotionCard>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
