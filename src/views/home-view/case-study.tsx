"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LuSquareCheck } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRef } from "react";

const caseStudies = [
  {
    id: "degenx",
    image: "/assets/case-study1.png",
    client: "DegenX",
    category: "Token Marketing & PR",
    desc: "We helped DegenX create massive pre-launch hype through a multi-channel marketing strategy, combining influencer campaigns, press releases, and animated teaser videos.",
    results: [
      "1M+ impressions in 10 days",
      "25K early investors onboarded",
      "Token sold out within 48 hours",
    ],
  },
  {
    id: "metapaws",
    image: "/assets/case-study2.png",
    client: "MetaPaws Club",
    category: "NFT Branding & Social Media Strategy",
    desc: "NC Global Media crafted a premium brand identity and community growth strategy for MetaPaws Club — an NFT collection celebrating the crypto dog culture.",
    results: [
      "Brand visuals went viral on X (Twitter)",
      "40% organic follower growth",
      "Sold 8,000 NFTs in Phase 1",
    ],
  },
  {
    id: "degenx2",
    image: "/assets/case-study1.png",
    client: "DegenX",
    category: "Token Marketing & PR",
    desc: "We helped DegenX create massive pre-launch hype through a multi-channel marketing strategy, combining influencer campaigns, press releases, and animated teaser videos.",
    results: [
      "1M+ impressions in 10 days",
      "25K early investors onboarded",
      "Token sold out within 48 hours",
    ],
  },
];

export default function CaseStudy() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardVariants: any = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const imageVariants: any = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const listItemVariants: any = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const handleDragScroll = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const startX = e.pageX - container.offsetLeft;
    const scrollLeft = container.scrollLeft;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const x = moveEvent.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5;
      container.scrollLeft = scrollLeft - walk;
    };

    const stopDragging = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stopDragging);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopDragging);
  };


  const handleCardClick = (id: string) => {
    router.push(`/latest-casestudy?id=${id}`);
  };

  return (
    <section className="w-full bg-white text-black px-5 sm:px-8 md:px-12 lg:px-20 py-16 md:py-20 lg:py-24 overflow-hidden font-host">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start mb-12 lg:mb-16 relative gap-8 lg:gap-0">
          <motion.div variants={itemVariants} className="max-w-xl">
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }}>
              <Image
                src="/assets/updown.png"
                alt="decor icon"
                width={56}
                height={56}
                className="mb-5 sm:mb-6"
              />
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight"
            >
              Latest Case <br className="hidden sm:block" /> Studies
            </motion.h2>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="mt-4 sm:mt-8 lg:mt-0 text-left lg:text-right flex flex-col items-start lg:items-end"
          >
            <motion.div whileHover={{ x: 5 }}>
              <Button
                variant="link"
                className="text-black hover:text-primary flex items-center gap-2 text-sm sm:text-base md:text-lg font-medium mb-2 relative group"
              >
                Let's Build Together{" "}
                <motion.span whileHover={{ x: 2, y: -2 }} transition={{ duration: 0.2 }}>
                  <ArrowUpRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </motion.span>
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                  initial={false}
                />
              </Button>
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="text-(--color-light-2) text-xs sm:text-sm max-w-xs lg:max-w-60 sm:max-w-sm text-left lg:text-right mt-16 lg:mt-24 sm:mt-20 font-instrument"
            >
              Over 60+ global clients in DeFi, NFT, and Blockchain sectors.
            </motion.p>
          </motion.div>
        </div>
        <div className="relative -mr-5 sm:-mr-8">
          <motion.div
            ref={scrollContainerRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto scroll-smooth pb-4 sm:pb-6 snap-x snap-mandatory scrollbar-hidden cursor-grab active:cursor-grabbing select-none"
            style={{ scrollPadding: "1.25rem" }}
            onMouseDown={handleDragScroll}
          >
            {caseStudies.map((item, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover="hover"
                className="snap-start shrink-0 w-72 sm:w-88 md:w-104 lg:w-120 overflow-hidden rounded-2xl transition-shadow duration-300 cursor-pointer"
                onClick={() => handleCardClick(item.id)}
              >
                <motion.div variants={imageVariants} whileHover="hover" className="overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.client}
                    width={400}
                    height={224}
                    className="w-full h-40 sm:h-48 md:h-52 lg:h-56 object-cover rounded-2xl"
                  />
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={containerVariants}
                  className="p-5 sm:p-6"
                >
                  <motion.div
                    variants={listItemVariants}
                    className="flex justify-between items-center mb-2 text-sm sm:text-base"
                  >
                    <p className="text-black leading-tight">
                      <span className="font-medium text-(--color-light-4) text-xs sm:text-sm">
                        Client
                      </span>
                      <br />
                      {item.client}
                    </p>
                    <p className="text-black text-right leading-tight">
                      <span className="font-medium text-(--color-light-4) text-xs sm:text-sm">
                        Category
                      </span>
                      <br />
                      {item.category}
                    </p>
                  </motion.div>
                  <motion.p
                    variants={listItemVariants}
                    className="text-(--color-light-2) text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4"
                  >
                    {item.desc}
                  </motion.p>
                  <motion.h4
                    variants={listItemVariants}
                    className="text-(--color-light-4) font-medium text-xs sm:text-sm mb-2"
                  >
                    Results
                  </motion.h4>
                  <motion.ul className="space-y-1 sm:space-y-2">
                    {item.results.map((result, index) => (
                      <motion.li
                        key={index}
                        variants={listItemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-start gap-2 text-black text-xs sm:text-sm"
                      >
                        <motion.span whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                          <LuSquareCheck className="w-4 sm:w-5 h-4 sm:h-5 text-(--color-secondary)" />
                        </motion.span>
                        {result}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gray-300 rounded-full hidden sm:block"
          >
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
