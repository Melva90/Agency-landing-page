"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PanInfo } from "framer-motion";

const timeline = [
  {
    year: "2019",
    title: "Born as a blockchain content studio.",
    image: "/assets/our-journey1.png",
  },
  {
    year: "2020",
    title: "Established as a leading provider of blockchain content solutions.",
    image: "/assets/our-journey2.png",
  },
  {
    year: "2021",
    title: "Founded to deliver innovative blockchain solutions globally.",
    image: "/assets/our-journey3.png",
  },
];

export default function OurJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const constraintsRef = useRef(null);

  const handleDragEnd = (
  event: MouseEvent | TouchEvent | PointerEvent,
  info: PanInfo
) => {
  if (info.offset.x < -100) {
    setActiveIndex((prev) => (prev + 1) % timeline.length);
  } else if (info.offset.x > 100) {
    setActiveIndex((prev) => (prev - 1 + timeline.length) % timeline.length);
  }
};

  return (
    <section className="font-host relative w-full min-h-screen bg-white font-host flex flex-col items-center justify-start py-20 overflow-hidden">
      <div className="text-center relative">
        <p className="text-sm text-(--color-light-2) tracking-[0.25em] uppercase">
          A Journey of Growth and Grit
        </p>
        <h2 className="text-4xl font-medium text-black mt-2">Our Journey</h2>
        <div className="relative w-400 h-px bg-gray-200 mt-6">
          <div className="absolute left-1/2 top-1/2 w-2 h-2 bg-black rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="absolute left-1/2 translate-x-[-50%] top-full mt-1">
          <Image
            src="/assets/journey-line.png"
            alt="Journey Line"
            width={20}
            height={200}
            className="object-contain mt-5"
          />
        </div>
      </div>
      <div className="relative w-full flex items-center justify-center mt-28 overflow-hidden px-10">
        <motion.div
          ref={constraintsRef}
          drag="x"
          dragConstraints={{ left: -400, right: 400 }}
          onDragEnd={handleDragEnd}
          className="flex items-end justify-center gap-20 cursor-grab -translate-x-32"
          animate={{
            x: `calc(50% - ${activeIndex * 320}px)`,
          }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          {timeline.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <motion.div
                key={item.year}
                className="flex flex-col items-center text-center"
                animate={{
                  y: isActive ? 0 : 40,
                  scale: isActive ? 1 : 0.95,
                  opacity: isActive ? 1 : 0.6,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
              >
                <h3 className="text-3xl font-semibold text-black">
                  {item.year}
                </h3>
                <p className="text-(--color-light-2) text-sm mt-1 mb-4 max-w-xs">
                  {item.title}
                </p>
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    boxShadow: "0px 20px 25px rgba(0,0,0,0.2)",
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-64 h-64 rounded-2xl overflow-hidden shadow-xl bg-gray-100"
                >
                  <Image
                    src={item.image}
                    alt={item.year}
                    width={256}
                    height={256}
                    className="object-cover w-full h-full"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
