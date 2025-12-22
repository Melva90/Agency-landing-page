"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import React from "react";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function GrowYourBrand() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: custom * 0.2,
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  };

  return (
    <section className="w-full py-20 bg-white font-host overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1.1fr_1.2fr] gap-2 px-4"
      >
        <motion.div
          custom={0}
          variants={fadeUp}
          className="flex flex-col gap-2 items-center lg:items-stretch"
        >
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.4 }}
            className="bg-(--color-bg-2) text-white rounded-2xl flex flex-col justify-between p-6 sm:p-8 h-90 relative shadow-md w-full max-w-90 lg:max-w-none mx-auto"
          >
            <motion.div
              animate={{
                y: [0, -6, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-6 left-6"
            >
              <Image
                src="/assets/updown2.png"
                alt="Decorative Icon"
                width={46}
                height={46}
                className="object-contain"
              />
            </motion.div>
            <div className="mt-10 text-start">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light leading-tight">
                GROW YOUR <br /> CRYPTO BRAND
              </h2>
              <p className="text-xs sm:text-sm mt-3 sm:mt-4 text-white/70 leading-relaxed">
                From influencer collabs to Web3 <br />
                activations, wwe help your project go viral.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="flex justify-start mt-6"
            >
             <Link href="/enquiry">
              <Button className="bg-white text-black text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100 transition">
                <motion.span
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="flex items-center gap-2"
                >
                  4.2k readers • Explore <ArrowRight size={16} />
                </motion.span>
              </Button>
            </Link>
            </motion.div>
          </motion.div>
          <motion.div
            custom={1}
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative w-full max-w-90 h-65 rounded-2xl overflow-hidden mx-auto"
          >
            <Image
              src="/assets/grow3.png"
              alt="Grow image 3"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        </motion.div>
        <motion.div
          custom={2}
          variants={fadeUp}
          className="flex flex-col gap-4 items-center lg:items-stretch"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative w-full max-w-90 h-90 rounded-2xl overflow-hidden mx-auto"
          >
            <Image
              src="/assets/grow1.png"
              alt="Grow image 1"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative w-full max-w-90 -mt-2 h-65 rounded-2xl overflow-hidden mx-auto"
          >
            <Image
              src="/assets/grow4.png"
              alt="Grow image 4"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        </motion.div>
        <motion.div
          custom={3}
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative w-full max-w-125 h-96 lg:w-125 lg:h-[39.2rem] rounded-2xl overflow-hidden mx-auto"
        >
          <Image
            src="/assets/grow2.png"
            alt="Grow image 2"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
