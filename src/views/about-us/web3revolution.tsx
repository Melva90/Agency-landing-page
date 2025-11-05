"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

export default function Web3Revolution() {
  return (
    <motion.section
      className="font-instrument relative w-full sm:h-screen flex items-center justify-start overflow-hidden font-host"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        aria-hidden
      >
        <Image
          src="/assets/web3rev-bg.png"
          alt="Web3 Revolution Team"
          fill
          priority
          className="object-cover grayscale"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-linear-to-b from-transparent to-white/10"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="relative z-10 h-200 flex items-center justify-start w-full px-4 sm:px-8 lg:px-20">
        <motion.div
          className="bg-white/20 rounded-tr-[5rem] shadow-md max-w-sm sm:max-w-md w-full h-[88%] flex flex-col px-6 sm:px-10"
          initial={{ x: -18, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl mt-10 font-medium text-black leading-tight tracking-tight"
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Be a Part of the <br />
            <span className="text-black">Web3 Revolution</span>
          </motion.h2>

          <motion.p
            className="mt-4 text-(--color-light-6) text-sm sm:text-base leading-relaxed"
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            We’re always looking for passionate minds ready to innovate, design,
            and build the future of blockchain marketing.
          </motion.p>

          <motion.button
            className="inline-flex items-center gap-2 px-5 py-2 mt-10 border border-(--color-light-3) rounded-md text-sm text-(--color-light-3) hover:bg-gray-100 transition-all w-fit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="View Open Roles"
          >
            <motion.span
              style={{ display: "inline-flex" }}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              View Open Roles
            </motion.span>

            <motion.span
              className="inline-flex"
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 18, x: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ArrowUpRight size={16} />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
