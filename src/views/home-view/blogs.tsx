"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Bitcoin Breaks $100K",
    subtitle: "Crypto Unlocked: Breaking Down the Future of Finance",
    date: "July 2025",
    author: "NC Global Media",
  },
  {
    id: 2,
    title: "Top 5 DeFi Projects Dominating 2025",
    subtitle: "Crypto Unlocked: Breaking Down the Future of Finance",
    date: "July 2025",
    author: "NC Global Media",
  },
  {
    id: 3,
    title: "Why NFTs Are Making a Comeback in 2025",
    subtitle: "Crypto Unlocked: Breaking Down the Future of Finance",
    date: "July 2025",
    author: "NC Global Media",
  },
];

export default function Blogs() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="w-full bg-white px-6 md:px-12 lg:px-24 py-24 text-black font-host overflow-hidden"
    >
      <motion.div
        variants={fadeUp}
        custom={0}
        className="max-w-7xl mx-auto flex flex-col gap-12"
      >
        <motion.div
          variants={fadeUp}
          custom={0.1}
          className="flex justify-between items-start flex-col lg:flex-row gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-3 h-3 rounded-full bg-(--color-bg-2)"
              />
              <p className="text-sm tracking-wider text-black font-medium">
                Blog
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Insights from the <br className="hidden sm:block" /> digital edge.
            </h2>
          </div>
          <motion.div
            variants={fadeUp}
            custom={0.3}
            className="flex flex-col lg:items-end text-right"
          >
            <p className="text-(--color-light-2) text-sm lg:max-w-md mb-4">
              From strategy to execution, NC Global Media delivers a complete
              suite of marketing and media services
            </p>
            <Link
              href="/404"
              className="inline-flex items-center gap-2 text-base font-medium hover:text-(--color-light-8) transition mt-4 lg:mt-16 group"
            >
              <span>View all blogs</span>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ArrowUpRight className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              custom={index}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="flex flex-col items-start group cursor-pointer"
            >
              <motion.div
                whileHover={{
                  boxShadow:
                    "0px 12px 35px -10px rgba(0,0,0,0.15), 0px 0px 20px rgba(0,196,204,0.2)",
                }}
                transition={{ duration: 0.3 }}
                className="w-full rounded-2xl p-8 relative flex flex-col justify-between h-80 overflow-hidden"
              >
                <Image
                  src="/assets/blog-card.png"
                  alt="Blog background"
                  fill
                  className="object-cover absolute inset-0 z-0 rounded-2xl"
                />
                <div className="absolute inset-0  z-10 rounded-2xl transition group-hover:bg-black/20" />

                <div className="relative z-20 flex flex-col justify-between h-full">
                  <motion.div
                    animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex items-center mb-4"
                  >
                    <Image
                      src="/assets/updown2.png"
                      alt="decor"
                      width={60}
                      height={60}
                      className="object-contain opacity-80"
                    />
                  </motion.div>
                  <h3 className="text-2xl text-white max-w-xs font-semibold leading-snug mb-6">
                    {blog.title}
                  </h3>
                  <div className="border-t border-white/40 pt-4 text-sm text-white/70">
                    {blog.author}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="mt-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.2 + 0.5,
                  duration: 0.6,
                  ease: "easeOut",
                }}
              >
                <div className="flex items-center justify-between mb-1 max-w-68">
                  <p className="text-sm font-medium text-black group-hover:text-(--color-bg-2) transition">
                    {blog.subtitle}
                  </p>
                  <motion.div
                    whileHover={{ rotate: 45, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 250 }}
                  >
                    <ArrowUpRight className="w-10 h-10 text-black group-hover:text-(--color-bg-2) transition-colors" />
                  </motion.div>
                </div>
                <p className="text-sm text-black/50 font-instrument">
                  {blog.date}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
