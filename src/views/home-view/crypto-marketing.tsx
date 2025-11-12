"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { Star } from "lucide-react";

export default function CryptoMarketing() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const float: Variants = {
    hidden: { y: 0, rotate: 0, scale: 1 },
    visible: {
      y: [0, -15, 0],
      rotate: [0, 3, 0, -3, 0],
      scale: [1, 1.05, 1],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  const letterVariant: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.05, duration: 0.28, ease: "easeOut" },
    }),
  };

  return (
    <section className="font-host w-full bg-white text-black px-6 md:px-12 lg:px-20 py-12 md:py-16 overflow-hidden mt-20 mb-20">
      <style jsx>{`
        @keyframes star-glow {
          0% {
            filter: drop-shadow(0 0 0px #00c4cc);
            transform: scale(1);
          }
          50% {
            filter: drop-shadow(0 0 10px #00c4cc);
            transform: scale(1.1);
          }
          100% {
            filter: drop-shadow(0 0 0px #00c4cc);
            transform: scale(1);
          }
        }
        .glowing-star {
          animation: star-glow 2s ease-in-out infinite;
        }
        .slide-reveal {
          display: inline-block;
          position: relative;
          overflow: hidden;
          vertical-align: bottom;
        }
        .slide-reveal span {
          display: inline-block;
          transform: translateX(-100%);
          animation: slideIn 1.5s forwards ease-out;
        }
        @keyframes slideIn {
          to {
            transform: translateX(0%);
          }
        }
      `}</style>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto flex flex-col items-center lg:items-start"
        variants={fadeUp}
      >
        <div className="w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col items-start space-y-32 sm:space-y-40 md:space-y-48 lg:space-y-60">
            <motion.div variants={fadeUp}>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-(--color-secondary) rounded-full" />
                <span className="text-sm sm:text-base font-medium text-(--color-secondary)">
                  CryptoMarketing
                </span>
              </div>
            </motion.div>
            <motion.div
              variants={float}
              initial="hidden"
              animate="visible"
              className="relative w-32 sm:w-36 md:w-40 lg:w-44 h-32 sm:h-36 md:h-38 lg:h-40 mx-auto lg:mx-0"
            >
              <Image
                src="/assets/updown.png"
                alt="arrow design"
                fill
                className="object-contain drop-shadow-[0_0_20px_rgba(0,196,204,0.4)]"
              />
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="relative pl-0 lg:pl-16 space-y-4 sm:space-y-5 md:space-y-6">
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-2 h-105 bg-black/90" />
            <motion.h2 variants={fadeUp} className="text-xl text-black sm:text-2xl md:text-[1.85rem] lg:text-[1.7rem] font-semibold leading-snug">
              {"We’re Your Crypto".split("").map((char, i) => (
                <motion.span key={i} variants={letterVariant} custom={i}>
                  {char}
                </motion.span>
              ))}
              <br />
              {"Marketing Partners".split("").map((char, i) => (
                <motion.span key={i} variants={letterVariant} custom={i + 20}>
                  {char}
                </motion.span>
              ))}
            </motion.h2>
            <motion.div variants={fadeUp} className="flex flex-col items-start">
              <div className="flex items-center space-x-2">
                <span className="text-3xl sm:text-[2.25rem] md:text-[2.5rem] font-medium">4.9</span>
                <Star className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 fill-black text-black glowing-star" />
              </div>
              <span className="text-xs sm:text-sm text-(--color-light-3) mt-1">10k+ reviews</span>
            </motion.div>
            <Separator className="bg-gray-300" />
            <motion.p variants={fadeUp} className="text-sm sm:text-base font-extralight text-(--color-light-4) leading-relaxed">
              Our experience across 100+ Web3 projects has taught us one thing: 
              hype might start attention, but only trust, innovation, and execution 
              sustain it. That belief drives everything we create, from token launches, 
              NFT campaigns to crypto consultations and blockchain audits.
            </motion.p>
            <motion.div variants={fadeUp}>
              <h4 className="font-medium text-sm sm:text-base">Rohit Mohan</h4>
              <p className="text-xs sm:text-sm font-extralight text-(--color-light-4)">
                Founder & CEO, NC Global Media
              </p>
            </motion.div>
          </motion.div>
        </div>
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 w-full mt-24 sm:mt-32 md:mt-36 lg:mt-40">
          {[
            { label: "Years of Experience", value: "12+" },
            { label: "Projects Delivered", value: "65+" },
            { label: "Client Satisfaction", value: "100%" },
          ].map((stat, index) => (
            <motion.div key={stat.label} custom={index} variants={fadeUp} whileHover={{ scale: 1.05 }} className="group transition-all">
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-2.5 h-2.5 bg-(--color-secondary) rounded-full group-hover:scale-125 transition-transform duration-300" />
                <span className="text-sm sm:text-base font-normal">{stat.label}</span>
              </div>
              <Separator className="bg-gray-300 mb-2" />
              <h3 className="text-3xl sm:text-2xl md:text-2xl lg:text-5xl font-medium group-hover:text-(--color-secondary) transition-colors duration-300">
                {stat.value}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
