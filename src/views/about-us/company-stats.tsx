"use client";

import React from "react";
import { motion } from "framer-motion";

const CompanyStats = () => {
  return (
    <section className="font-host w-full bg-white text-black font-host py-24 px-6 sm:px-10 lg:px-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.p
          className="text-md mb-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          The Values That Shape Every Campaign
        </motion.p>

        <motion.div
          className="h-0.5 bg-gray-300 mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
          viewport={{ once: true }}
          style={{ transformOrigin: "left" }}
        />

        <motion.h2
          className="text-xl sm:text-2xl font-medium leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          viewport={{ once: true }}
        >
          At NC Global Media, our foundation is built on principles that go
          beyond marketing metrics — they define how we think, collaborate, and
          grow.
        </motion.h2>
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center lg:mt-40 sm:gap-6 lg:gap-0 gap-10">
        <motion.div
          className="relative rounded-2xl w-60 h-80 p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]"
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            viewport={{ once: true }}
          />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <motion.h3
              className="text-5xl font-host font-medium mb-1"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              viewport={{ once: true }}
            >
              100+
            </motion.h3>
            <motion.p
              className="text-sm text-(--color-light-2) mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              viewport={{ once: true }}
            >
              Web3 projects scaled globally
            </motion.p>
            <motion.p
              className="text-xs text-(--color-light-7) leading-snug mt-10"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.40 }}
              viewport={{ once: true }}
            >
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </motion.p>
          </div>
        </motion.div>
        <motion.div
          className="relative rounded-2xl w-60 h-80 p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md sm:rotate-0 lg:rotate-16 sm:bottom-0 lg:bottom-20"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]"
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            viewport={{ once: true }}
          />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <motion.h3
              className="text-5xl font-host font-medium mb-1"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              viewport={{ once: true }}
            >
              90%
            </motion.h3>
            <motion.p
              className="text-sm text-(--color-light-2) mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.40 }}
              viewport={{ once: true }}
            >
              client retention rate
            </motion.p>
            <motion.p
              className="text-xs text-(--color-light-7) leading-snug mt-10"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46 }}
              viewport={{ once: true }}
            >
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </motion.p>
          </div>
        </motion.div>
        <motion.div
          className="relative rounded-2xl w-60 h-80 p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]"
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            viewport={{ once: true }}
          />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <motion.h3
              className="text-5xl font-host font-medium mb-1"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.40 }}
              viewport={{ once: true }}
            >
              360°
            </motion.h3>
            <motion.p
              className="text-sm text-(--color-light-2) mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46 }}
              viewport={{ once: true }}
            >
              creative + data-driven strategy
            </motion.p>
            <motion.p
              className="text-xs text-(--color-light-7) leading-snug mt-10"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52 }}
              viewport={{ once: true }}
            >
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyStats;
