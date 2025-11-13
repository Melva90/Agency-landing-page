"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useDragControls } from "framer-motion";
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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragControls = useDragControls();
  const CARD_WIDTH = 320; 
  const GAP = 80; 
  const TOTAL_STEP = CARD_WIDTH + GAP;

  const [centerOffset, setCenterOffset] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const compute = () => setCenterOffset(el.clientWidth / 2 - CARD_WIDTH / 2);
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;

    const OFFSET_THRESHOLD = 80; 
    const VELOCITY_THRESHOLD = 400; 

    if (offsetX < -OFFSET_THRESHOLD || velocityX < -VELOCITY_THRESHOLD) {
      setActiveIndex((prev) => Math.min(prev + 1, timeline.length - 1));
    } else if (offsetX > OFFSET_THRESHOLD || velocityX > VELOCITY_THRESHOLD) {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else {
      setActiveIndex((prev) => prev);
    }
  };

  const computeX = (index: number) => {
    return centerOffset - index * TOTAL_STEP;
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

      <div
        ref={containerRef}
        className="relative w-full flex items-center justify-center mt-28 overflow-hidden px-10"
      >
        <motion.div
          drag="x"
          dragControls={dragControls}
          dragListener={false} 
          dragConstraints={{ left: -10000, right: 10000 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          className="flex items-end justify-center gap-20 cursor-grab"
          animate={{ x: computeX(activeIndex) }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          whileTap={{ cursor: "grabbing" }}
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
                  opacity: isActive ? 1 : 0.8,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                style={{ width: CARD_WIDTH }}
                onPointerDown={(e) => {
                  dragControls.start(e);
                }}
              >
                <h3 className="text-3xl font-semibold text-black select-none">
                  {item.year}
                </h3>
                <p className="text-(--color-light-2) text-sm mt-1 mb-4 max-w-xs select-none">
                  {item.title}
                </p>

                <motion.div
                  className="w-64 h-64 rounded-2xl overflow-hidden shadow-xl bg-gray-100"
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Image
                    src={item.image}
                    alt={item.year}
                    width={256}
                    height={256}
                    className="object-cover w-full h-full"
                    draggable={false} 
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
