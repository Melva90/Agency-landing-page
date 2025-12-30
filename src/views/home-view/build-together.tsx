"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function BuildTogether() {
  const router = useRouter();
  const text = "Let’s Build Beyond the Hype";

  return (
    <section className="font-host flex items-center justify-center w-full py-16">
      <div className="border border-black/10 w-4/5 max-w-5xl bg-white p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-start gap-6">
          <motion.div
            className="bg-(--color-secondary) w-9 h-32"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <div className="mt-5">
            <motion.h2
              className="text-2xl font-semibold leading-tight text-(--color-light-7)"
              initial="hidden"
              animate="visible"
            >
              {text.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  {char === "\n" ? <br /> : char}
                </motion.span>
              ))}
            </motion.h2>
            <motion.p
              className="text-base text-(--color-light-2) mt-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: text.length * 0.03 + 0.4 }}
            >
              Your vision. Our strategy. For what’s next.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
        >
          <Button
            onClick={() => router.push("/enquiry")}
            className="group relative overflow-hidden bg-(--color-light-7) hover:bg-(--color-light-3) text-(--color-light-5) text-sm font-medium rounded-2xl h-16 px-8 transition-all duration-500"
          >
            <span className="relative z-10 flex items-center">
              START YOUR JOURNEY
              <ArrowUpRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
            <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-out" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
