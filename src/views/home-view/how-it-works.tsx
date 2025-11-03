"use client";

import Image from "next/image";
import React from "react";

const steps = [
  {
    id: "[1]",
    title: "DISCOVERY & AUDIT",
    desc: "We begin with an in-depth analysis of your project, market, and audience to identify growth opportunities and challenges.",
    icon: "/assets/how-it1.png",
  },
  {
    id: "[2]",
    title: "STRATEGY",
    desc: "Next, we create a data-driven marketing strategy tailored to your goals — from branding to campaign planning.",
    icon: "/assets/how-it2.png",
  },
  {
    id: "[3]",
    title: "EXECUTION",
    desc: "Our team implements your strategy through high-impact crypto campaigns, influencer collaborations, and PR activities.",
    icon: "/assets/how-it3.png",
  },
  {
    id: "[4]",
    title: "OPTIMIZE",
    desc: "Based on insights, we refine and optimize campaigns for better engagement, conversions, and brand awareness.",
    icon: "/assets/how-it4.png",
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full bg-white text-black px-6 sm:px-8 lg:px-20 py-16 sm:py-20 lg:py-24 text-center font-host">
      <div className="max-w-240 mx-auto mb-12 sm:mb-16">
        <p className="text-sm sm:text-base text-black mb-2 sm:mb-3">
          HOW WE WORKS?
        </p>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-medium leading-snug mb-3 sm:mb-4">
          Check Out Our Smart Way To Grow <br className="hidden sm:block" /> Your Crypto Brand
        </h2>
        <p className="text-(--color-light-2) text-sm sm:text-base lg:text-xl leading-relaxed">
          A results-focused marketing workflow designed to maximize your project’s reach, {" "}
          <br className="hidden sm:block" />
          community engagement, and ROI from discovery to optimization
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-5 lg:gap-4 mt-10 sm:mt-12">
        {steps.map((step, index) => (
          <div
            key={index}
            className="
              relative p-4 sm:p-5 rounded-2xl border border-gray-200 bg-white
              text-left group transition-all duration-500 ease-in-out
              hover:bg-black hover:text-white hover:-rotate-6 hover:shadow-xl
              w-48 sm:w-56 md:w-60 lg:w-60 
              h-68 sm:h-76 lg:h-80
            "
          >
            <div
              className="
                absolute top-4 sm:top-5 left-4 sm:left-6 w-8 sm:w-10 h-8 sm:h-10 
                rounded-lg flex items-center justify-center
                bg-black group-hover:bg-(--color-light-3) transition-all duration-300
              "
            >
              <Image
                src={step.icon}
                alt={step.title}
                width={22}
                height={22}
                className="invert brightness-0 saturate-0 contrast-200"
              />
            </div>
            <p className="absolute top-3 sm:top-4 right-4 sm:right-5 text-3xl sm:text-4xl lg:text-4xl font-bold text-gray-200 group-hover:text-gray-500 select-none">
              {step.id}
            </p>
            <div className="mt-24 sm:mt-28">
              <h3 className="text-base sm:text-lg text-(--color-light-7) font-semibold mb-3 sm:mb-5 group-hover:text-white transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-(--color-light-2) group-hover:text-gray-300 transition-colors duration-300">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
