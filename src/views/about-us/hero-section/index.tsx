"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-between font-host lg:h-200 text-white px-6 sm:px-10 lg:px-20 py-10 lg:py-0">
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/assets/about-bg.mp4" type="video/mp4" />
      </motion.video>
      <motion.div
        className="relative z-10 flex flex-col justify-center w-full mt-16 lg:w-[60%] space-y-10 max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="flex items-center gap-2 lg:mb-30">
          <motion.div
            className="w-3 h-3 bg-primary rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
          ></motion.div>
          <span className="font-instrument text-sm sm:text-base md:text-lg text-white uppercase tracking-widest">
            ABOUT US
          </span>
        </div>

        <motion.h1
          className="font-instrument text-3xl sm:text-4xl md:text-5xl text-white lg:text-3xl font-semibold border-b border-(--color-dark-3) pb-3 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          NC GLOBAL MEDIA
        </motion.h1>

        <motion.p
          className="font-host text-base sm:text-lg md:text-xl lg:text-3xl leading-[1.6] font-medium text-(--color-light-1) max-w-[40ch] pt-4 text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          We are a Dubai-based Web3 marketing agency helping crypto and blockchain
          brands grow globally through strategy, creativity, and technology.
        </motion.p>
      </motion.div>
      
      <motion.div
        className="relative z-10 flex justify-center lg:justify-end w-full lg:w-[35%] mt-12 lg:mt-100"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
      >
        <Image
          src="/assets/updown.png"
          alt="Decoration Icon"
          width={220}
          height={220}
          className="opacity-90"
        />
      </motion.div>
    </section>
  );
};

export default Index;
