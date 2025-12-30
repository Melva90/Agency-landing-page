"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import TagMarquee from "@/views/home-view/about-section/tags-marquee";
import { useRouter } from "next/navigation";

export default function AboutSection() {
  const router = useRouter();

  const revealText: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: {
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  const staggerContainer: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.25 },
    },
  };

  const floatIcon: Variants = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="font-host relative w-full min-h-screen flex flex-col items-center justify-center bg-white text-black overflow-hidden px-5 sm:px-8 py-10"
    >
      <motion.div variants={revealText} className="max-w-screen">
        <TagMarquee />
      </motion.div>

      <motion.div variants={staggerContainer} className="max-w-7xl w-full">
        <motion.p
          variants={revealText}
          className="flex items-center gap-2 text-(--color-secondary) font-medium text-sm sm:text-base mb-4 justify-start sm:ml-12 md:ml-20 overflow-hidden"
        >
          <motion.span
            variants={revealText}
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-(--color-secondary)"
          />
          About NC Global Media <sup>®</sup>
        </motion.p>

        <motion.h1
          variants={revealText}
          className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-light text-black leading-relaxed text-left sm:indent-12 md:indent-20 overflow-hidden"
        >
          NC Global Media{" "}
          <span className="text-black/40 font-normal">
            is a next-generation marketing and media agency powering growth for crypto,
            blockchain, and NFT brands. We bridge creativity, strategy, and innovation to
            launch campaigns and experiences that amplify visibility and long-term credibility.
          </span>
        </motion.h1>

        <motion.div
          variants={staggerContainer}
          className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-start justify-center gap-6 sm:gap-8 text-gray-700"
        >
          <motion.div variants={floatIcon} animate="animate">
            <Image
              src="/assets/updown.png"
              alt="arrow symbol"
              width={48}
              height={48}
              className="w-10 sm:w-14 lg:w-18 -mt-2 sm:-mt-3"
            />
          </motion.div>

          <motion.div variants={staggerContainer} className="max-w-md text-left">
            <motion.div variants={revealText} className="mb-5 sm:mb-6">
              <Separator className="bg-gray-300" />
            </motion.div>

            <motion.p
              variants={revealText}
              className="text-base sm:text-lg text-(--color-light-2) leading-relaxed overflow-hidden"
            >
              What sets NC Global Media apart is our way of blending creativity, technical expertise,
              and in-depth industry knowledge. From crypto-native marketing strategies to intuitive
              product designs, we develop solutions that drive real, measurable growth.
              <span className="block h-4" />
              We help crypto, NFT, and blockchain brands build trust, scale their communities,
              and own their narrative. Our team thrives on innovation, collaboration, and a passion
              for creating what’s next for digital media.
            </motion.p>

            <motion.div variants={revealText}>
              <Button
                variant="link"
                onClick={() => router.push("/enquiry")}
                className="font-host mt-5 sm:mt-6 px-0 text-black font-semibold hover:text-cyan-600 transition inline-flex items-center gap-2"
              >
                Let’s Build Together <ArrowUpRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
