"use client";

import Image from "next/image";
import Link from "next/link"; // ✅ added
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePartnersLogo from "@/hooks/use-partners-logo";
import { adminImageUrl } from "../../../utils/image";

const TOTAL_SLOTS = 8;

/* ------------------ Animations ------------------ */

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
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  hover: {
    scale: 1.05,
    y: -5,
    transition: { duration: 0.2 },
  },
};

/* ------------------ Component ------------------ */

export default function Trusted() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const { data: partners, loading, error } = usePartnersLogo();

  const positionedLogos = Array.from({ length: TOTAL_SLOTS }, (_, i) => {
    const pos = i + 1;
    return partners.find((p) => p.position === pos) ?? null;
  });

  return (
    <section className="w-full bg-white px-5 sm:px-8 md:px-12 lg:px-20 py-16 overflow-hidden">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto"
      >
        {/* ---------- HEADER ---------- */}
        <motion.div
          variants={containerVariants}
          className="flex flex-col lg:flex-row justify-between items-start mb-14 gap-10"
        >
          <motion.div variants={textVariants} className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-semibold mb-4 text-black">
              Trusted By Leading Web3 Brands
            </h2>
            <p className="text-gray-500 text-lg">
              Over 65+ global clients across DeFi, NFT, and blockchain
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            {/* ✅ redirect added */}
            <Link href="/enquiry">
              <Button
                variant="link"
                className="text-black flex items-center gap-2"
              >
                Build With Us <ArrowUpRight />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* ---------- LOGO GRID ---------- */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {loading &&
            Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
              <motion.div
                key={`skel-${i}`}
                variants={logoVariants}
                className="h-32 border rounded-xl bg-gray-100 animate-pulse"
              />
            ))}

          {!loading &&
            positionedLogos.map((logo, index) => {
              if (!logo) {
                return (
                  <motion.div
                    key={`empty-${index}`}
                    variants={logoVariants}
                    className="h-32 border rounded-xl bg-white"
                  />
                );
              }

              return (
                <motion.div
                  key={logo.id}
                  variants={logoVariants}
                  whileHover="hover"
                  className="flex items-center h-40 justify-center border rounded-xl bg-white"
                >
                  <img
                    src={adminImageUrl(logo.image)}
                    alt={logo.altText}
                    className="max-h-30 object-contain"
                  />
                </motion.div>
              );
            })}

          {error && (
            <div className="col-span-full text-red-500">
              Failed to load logos — {error}
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

