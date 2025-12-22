"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const logoVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  hover: {
    scale: 1.05,
    y: -5,
    boxShadow:
      "0 10px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

const partners = [
  { src: "/assets/partners-logo1.png", url: "https://thenewscrypto.com" },
  { src: "/assets/partners-logo2.png", url: "https://www.livebitcoinnews.com" },
  { src: "/assets/partners-logo3.png", url: "https://techbullion.com" },
  { src: "/assets/partners-logo4.png", url: "https://www.coindesk.com" },
  { src: "/assets/partners-logo5.png", url: "https://www.binance.com/en-IN" },
  { src: "/assets/partners-logo6.png", url: "https://www.tradingview.com" },
  { src: "/assets/partners-logo7.png", url: "https://coincodex.com" },
  { src: "/assets/partners-logo8.png", url: "https://flipboard.com" },
];

export default function Trusted() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="font-host w-full bg-white text-(--color-light-6) px-5 sm:px-8 md:px-12 lg:px-20 py-16 md:py-20 lg:py-24 overflow-hidden">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          variants={containerVariants}
          className="flex flex-col lg:flex-row justify-between items-start mb-12 lg:mb-16 relative gap-8 lg:gap-0"
        >
          <motion.div variants={textVariants} className="max-w-2xl">
            <motion.h2
              variants={textVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight mb-3 sm:mb-4"
            >
              Trusted By Leading <br className="hidden sm:block" /> Web3 Brands
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="font-instrument-sans text-(--color-light-2) text-sm sm:text-base md:text-lg"
            >
              Over 65+ global clients across DeFi, NFT, and blockchain
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-6 sm:mt-8 lg:mt-0 text-left lg:text-right relative flex flex-col items-start lg:items-end"
          >
            <Image
              src="/assets/updown.png"
              alt="decor icon"
              width={56}
              height={56}
              className="mb-8 sm:mb-10 lg:mb-12"
            />

            <Link href="/enquiry">
              <Button
                variant="link"
                className="text-(--color-light-6) hover:text-primary flex items-center gap-2 text-sm sm:text-base md:text-lg font-medium pl-0"
              >
                Build With Us <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </Link>

            <motion.div
              className="w-full h-2 bg-black mt-1 origin-left"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-3"
        >
          {partners.map((partner, i) => (
            <motion.a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noreferrer"
              variants={logoVariants}
              whileHover="hover"
              className="flex items-center justify-center border border-gray-300 rounded-xl h-24 sm:h-32 md:h-40 lg:h-48 bg-white hover:shadow-md transition-all cursor-pointer"
            >
              <img
                src={partner.src}
                alt={`partner-${i + 1}`}
                width={120}
                height={60}
                className="object-contain"
              />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
