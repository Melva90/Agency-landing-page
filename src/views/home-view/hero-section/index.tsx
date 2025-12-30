"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const Index = () => {
  const router = useRouter();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="relative w-full overflow-hidden text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/assets/medium.mp4" type="video/mp4" />
      </video>

      <motion.div
        className="absolute inset-0 bg-black/50 z-0"
        animate={{ opacity: [0.5, 0.65, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <section className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-6 lg:mt-10 overflow-hidden">
        <motion.div
          className="absolute w-160 h-160 bg-cyan-500/10 rounded-full blur-[160px] -z-10"
          animate={{
            x: ["-20%", "20%", "-10%"],
            y: ["-10%", "20%", "-15%"],
          }}
          transition={{
            duration: 15,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
          }}
        />

        <motion.div
          className="absolute inset-0 bg-[url('/grid-bg.svg')] bg-cover bg-center opacity-10 pointer-events-none"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center justify-center"
        >
          <motion.div
            className="flex items-center gap-3 mt-10 lg:mt-0"
            variants={itemVariants}
          >
            <motion.div
              className="w-3 h-3 bg-primary rounded-md"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <p className="font-instrument font-medium text-sm md:text-base lg:text-2xl text-primary">
              End-to-End
            </p>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-host font-semibold text-white leading-tight max-w-6xl text-4xl md:text-6xl lg:text-7xl mt-6"
          >
            <motion.span
              animate={{
                textShadow: [
                  "0 0 10px rgba(0,196,204,0.3)",
                  "0 0 20px rgba(0,196,204,0.5)",
                  "0 0 10px rgba(0,196,204,0.3)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Crypto & Web3 Marketing
            </motion.span>
            <br className="hidden md:block" />
            Curated for Impact and Trust
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-host mt-8 text-base md:text-lg lg:text-2xl text-(--color-light-1) max-w-3xl"
          >
            We help brands grow through purpose-driven digital campaigns, PR
            <br className="hidden md:block" /> & creative design
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-10 lg:mt-16"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative group"
            >
              <Button
                onClick={() => router.push("/contact-us")}
                className="font-instrument w-72 sm:w-80 h-14 text-lg rounded-lg bg-primary text-black overflow-hidden relative"
              >
                <span className="relative z-10 flex items-center">
                  Get Free Consultation
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </span>

                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-cyan-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative group"
            >
              <Button
                variant="outline"
                onClick={() => {
                  document.getElementById("case-studies")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="font-instrument w-72 sm:w-80 h-14 text-lg rounded-lg border-white/30 text-white bg-transparent relative overflow-hidden"
              >
                <span className="relative z-10">View Case Studies</span>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
