"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const OurPurpose = () => {
  return (
    <motion.section
      className="w-full bg-white text-[#0C0C0C] font-host py-20 px-6 sm:px-10 lg:px-20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.p
            className="font-instrument text-sm font-semibold tracking-wider text-black uppercase mb-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Our Purpose
          </motion.p>

          <motion.h2
            className="font-host text-3xl sm:text-4xl font-bold leading-snug mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            The Mission That Moves NC Global Media Forward.
          </motion.h2>

          <motion.div
            className="h-0.5 bg-gray-300 mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "left" }}
          ></motion.div>

          <motion.p
            className="font-instrument text-(--color-light-2) leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
          >
            At NC Global Media, our mission is to empower blockchain and Web3
            brands to grow fearlessly. Through strategic storytelling, data
            driven campaigns, and global collaboration, we bridge brands with
            the next digital revolution.
          </motion.p>

          <motion.p
            className="text-(--color-light-2) leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
          >
            We believe that every crypto and blockchain project has a story
            worth telling — a story that can inspire communities, spark
            innovation, and shape the future of decentralized technology. Our
            role is to make that story seen, heard, and celebrated across the
            world.
          </motion.p>

          <motion.p
            className="text-(--color-light-2) leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Driven by innovation and powered by trust, we have partnered with
            over 200+ global blockchain brands, helping them achieve visibility
            and credibility.
          </motion.p>
        </div>

        <div className="relative w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <Image
              src="/assets/ourpurpose.png"
              alt="Our Purpose Background"
              width={500}
              height={500}
              className="rounded-2xl w-full h-auto object-cover shadow-xl"
            />
          </motion.div>

          <motion.div
            className="font-instrument absolute top-2 right-2 bg-(--color-bg-2) text-white p-6 rounded-xl shadow-lg w-44 h-40 hover:shadow-2xl transition-all duration-500"
            initial={{ opacity: 0, x: 50, y: -20, rotate: 3 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-2">Vision.</h3>
            <p className="text-sm leading-snug opacity-90">
              To bridge the gap between brands
            </p>
          </motion.div>

          <motion.div
            className="font-instrument absolute bottom-2 left-2 bg-primary text-white p-6 rounded-xl shadow-lg w-44 h-40 hover:shadow-2xl transition-all duration-500"
            initial={{ opacity: 0, x: -50, y: 20, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-2">Mission.</h3>
            <p className="text-sm leading-snug opacity-90">
              To redefine global digital marketing by empowering decentralized
              innovation.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default OurPurpose;
