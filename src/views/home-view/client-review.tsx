"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    id: 1,
    text: `"NCGlobal Media not only got our project featured in CoinDesk and top crypto outlets but also helped us triple our sign-ups and significantly boost community engagement."`,
    name: "Priya Kapoor",
    title: "Founder, NFTArtWorld",
    image: "/assets/client1.png",
  },
  {
    id: 2,
    text: `"Their marketing approach was seamless — helped us get strong visibility in the crypto space and grow faster than expected."`,
    name: "Rohan Desai",
    title: "Co-Founder, ChainVerse",
    image: "/assets/client2.png",
  },
];

export default function ClientReview() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredWord, setHoveredWord] = useState<number | null>(null);

  const nextReview = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 700);
    return () => clearTimeout(timer);
  }, [current]);

  const splitTextIntoWords = (text: string) => {
    return text.split(/(\s+)/).filter(word => word.trim().length > 0);
  };

  const words = splitTextIntoWords(reviews[current].text);

  return (
    <section className="relative w-full bg-white py-20 sm:py-24 lg:py-32 overflow-hidden font-host">
      <motion.div 
        className="absolute top-12 sm:top-20 lg:top-32 left-8 sm:left-16 lg:left-32"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Image
          src="/assets/updown.png"
          alt="decor icon"
          width={50}
          height={50}
          className="object-contain opacity-70"
        />
      </motion.div>
      <div className="max-w-280 mx-auto px-6 sm:px-12 lg:px-60 text-left relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 sm:mb-12">
          <motion.h2 
            className="text-2xl sm:text-2xl lg:text-3xl font-semibold text-black mb-6 sm:mb-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.div 
            className="flex items-center gap-3 sm:gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="default"
                size="icon"
                onClick={prevReview}
                className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-(--color-light-2) border border-gray-300 hover:bg-gray-300 transition relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <ArrowLeft size={16} className="text-white relative z-10" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="default"
                size="icon"
                onClick={nextReview}
                className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-(--color-light-2) border border-gray-300 hover:bg-gray-300 transition relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <ArrowRight size={16} className="text-white relative z-10" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <div className="relative w-full overflow-hidden flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="flex transition-transform duration-700 ease-in-out min-w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <div className="min-w-full flex flex-col items-start justify-center px-4 sm:px-8 md:px-16 lg:px-0">
                <p className="max-w-140 text-sm sm:text-base md:text-lg lg:text-xl text-(--color-light-2) leading-relaxed mb-7 sm:mb-8">
                  {words.map((word, i) => {
                    if (word.includes("significantly")) {
                      const parts = word.split("significantly");
                      return (
                        <span key={i}>
                          {parts[0]}
                          <motion.span 
                            className="text-(--color-light-8) font-medium relative cursor-pointer"
                            onHoverStart={() => setHoveredWord(i)}
                            onHoverEnd={() => setHoveredWord(null)}
                            animate={{ 
                              scale: hoveredWord === i ? 1.1 : 1,
                              y: hoveredWord === i ? -2 : 0
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                          >
                            significantly
                            {hoveredWord === i && (
                              <motion.span
                                className="absolute bottom-0 left-0 w-full h-0.5 bg-(--color-light-8)"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                              />
                            )}
                          </motion.span>
                          {parts[1]}
                        </span>
                      );
                    }
                    return (
                      <motion.span
                        key={i}
                        className="inline-block cursor-pointer"
                        onHoverStart={() => setHoveredWord(i)}
                        onHoverEnd={() => setHoveredWord(null)}
                        animate={{ 
                          color: hoveredWord === i ? "var(--color-light-8)" : "var(--color-light-2)",
                          scale: hoveredWord === i ? 1.05 : 1,
                          y: hoveredWord === i ? -1 : 0
                        }}
                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      >
                        {word}
                        {i < words.length - 1 && " "}
                      </motion.span>
                    );
                  })}
                </p>
                <motion.div 
                  className="flex items-center gap-3 sm:gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Image
                      src={reviews[current].image}
                      alt={reviews[current].name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  </motion.div>
                  <div>
                    <motion.p 
                      className="font-semibold text-black text-sm sm:text-base"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {reviews[current].name}
                    </motion.p>
                    <motion.p 
                      className="text-xs sm:text-sm text-(--color-light-2)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {reviews[current].title}
                    </motion.p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
          <motion.div 
            className="absolute top-0 right-0 w-[15%] sm:w-[10%] h-full bg-linear-to-l from-white to-transparent pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          />
        </div>
        <motion.div 
          className="flex justify-center gap-2 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {reviews.map((_, index) => (
            <motion.button
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === current ? "bg-(--color-light-8) w-6" : "bg-gray-300"
              }`}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setCurrent(index);
                }
              }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-10 right-10 w-20 h-20 bg-(--color-light-2) opacity-5 rounded-full"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/4 right-1/4 w-16 h-16 bg-(--color-light-8) opacity-5 rounded-full"
        animate={{
          y: [0, 15, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </section>
  );
}