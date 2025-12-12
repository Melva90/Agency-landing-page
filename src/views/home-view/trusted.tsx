"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import usePartnersLogo from "@/hooks/use-partners-logo";
import { adminImageUrl } from "../../../utils/image";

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

export default function Trusted() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { data: partners, loading, error } = usePartnersLogo();


  if (partners) {
    console.log(
      "partner image urls:",
      partners.map((p) => adminImageUrl(p.image))
    );
  }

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
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col lg:flex-row justify-between items-start mb-12 lg:mb-16 relative gap-8 lg:gap-0"
        >
          <motion.div variants={textVariants} className="max-w-2xl">
            <motion.h2
              variants={textVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight mb-3 sm:mb-4"
            >
              Trusted By Leading <br className="hidden sm:block" /> Web3 Brands
            </motion.h2>
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="font-instrument-sans text-(--color-light-2) text-sm sm:text-base md:text-lg"
            >
              Over 65+ global clients across DeFi, NFT, and blockchain
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-6 sm:mt-8 lg:mt-0 text-left lg:text-right relative flex flex-col items-start lg:items-end"
          >
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/assets/updown.png"
                alt="decor icon"
                width={56}
                height={56}
                className="mb-8 sm:mb-10 lg:mb-12"
              />
            </motion.div>
            <motion.div whileHover={{ x: 5 }}>
              <Button
                variant="link"
                className="text-(--color-light-6) hover:text-primary flex items-center gap-2 text-sm sm:text-base md:text-lg font-medium pl-0 relative group"
              >
                Build With Us{" "}
                <motion.span
                  whileHover={{ x: 2, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.span>
              </Button>
            </motion.div>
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
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-3"
        >

          {loading &&
            Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={`skel-${i}`}
                variants={logoVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                whileHover="hover"
                className="flex items-center justify-center border border-gray-300 rounded-xl h-24 sm:h-32 md:h-40 lg:h-48 bg-white hover:shadow-md transition-all cursor-pointer"
              >
                <div className="w-24 h-10 bg-gray-200 animate-pulse rounded" />
              </motion.div>
            ))}

          {error && (
            <div className="col-span-full text-red-500">
              Failed to load partners — {String(error)}
            </div>
          )}

          {!loading &&
            partners?.map((p, i) => {
              if (!p.image) return null;

              const src = adminImageUrl(p.image);
              const alt = p.altText ?? `logo-${i + 1}`;

              return (
                <motion.div
                  key={p.id ?? i}
                  variants={logoVariants}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  whileHover="hover"
                  className="flex items-center justify-center border border-gray-300 rounded-xl h-24 sm:h-32 md:h-40 lg:h-48 bg-white hover:shadow-md transition-all cursor-pointer"
                >
                  <img
                    src={src}
                    alt={alt}
                    width={100}
                    height={60}
                    className="object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                </motion.div>
              );
            })}

          {!loading && (!partners || partners.length === 0) &&
            Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={`empty-${i}`}
                variants={logoVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                whileHover="hover"
                className="flex items-center justify-center border border-gray-300 rounded-xl h-24 sm:h-32 md:h-40 lg:h-48 bg-white hover:shadow-md transition-all cursor-pointer"
              />
            ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
