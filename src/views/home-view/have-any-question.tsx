"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Info, Heart, Award, Calendar, FileCheck } from "lucide-react";

export default function HaveAnyQuestion() {
  const text = "Have Any\nQuestions?";

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const letter: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.12,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const faqs = [
    {
      id: "item-1",
      icon: Info,
      question: "What makes NC Global Media different?",
      answer:
        "We’re crypto-native, not outsiders. We understand Web3 culture and speak your community’s language.",
    },
    {
      id: "item-2",
      icon: Heart,
      question: "Do you work with startups too, or just established brands?",
      answer:
        "We partner with projects of all sizes, from early-stage startups to global Web3 leaders.",
    },
    {
      id: "item-3",
      icon: FileCheck,
      question: "How soon can I expect results?",
      answer:
        "Results vary by campaign. Depending on goals and scope, you’ll see early traction within weeks and measurable growth over time.",
    },
    {
      id: "item-4",
      icon: Award,
      question: "What’s the first step to working with you?",
      answer:
        "Book a quick discovery call. We’ll review your goals and create the right growth plan for your brand.",
    },
    {
      id: "item-5",
      icon: Calendar,
      question: "How do I start?",
      answer:
        "Just reach out through our contact form or schedule a quick discovery call. Our experts will walk you through a simple onboarding process to kick things off.",
    },
  ];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="font-instrument w-full flex flex-col lg:flex-row justify-center items-start gap-16 py-24 px-8 bg-white overflow-hidden"
    >
      <motion.div
        variants={fadeUp}
        custom={0}
        className="flex flex-col items-start justify-center lg:w-1/3"
      >
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [0, 3, -3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/assets/updown2.png"
            alt="UpDown Icon"
            width={50}
            height={50}
            className="mb-4"
          />
        </motion.div>
        <motion.h2
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-semibold leading-[1.1] text-black text-left whitespace-pre-line"
        >
          {text.split("").map((char, idx) =>
            char === "\n" ? (
              <br key={idx} />
            ) : (
              <motion.span key={idx} variants={letter}>
                {char}
              </motion.span>
            )
          )}
        </motion.h2>
      </motion.div>
      <motion.div
        variants={fadeUp}
        custom={0.5}
        className="w-full lg:w-3/5 border border-black/10 p-2"
      >
        <Accordion type="single" collapsible className="w-full flex flex-col gap-2">
          {faqs.map((faq, i) => {
            const Icon = faq.icon;
            return (
              <motion.div
                key={faq.id}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="overflow-hidden"
              >
                <AccordionItem
                  value={faq.id}
                  className="rounded-xl border border-black/10 data-[state=open]:bg-(--color-bg-3) transition-all duration-300"
                >
                  <AccordionTrigger className="group flex items-center justify-between w-full text-left font-light text-lg text-(--color-light-2) py-6 px-8 hover:no-underline data-[state=open]:text-(--color-light-6)">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 6 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Icon className="w-5 h-5 text-(--color-light-9) group-data-[state=open]:text-(--color-light-8) transition-colors duration-300" />
                      </motion.div>
                      {faq.question}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-(--color-light-2) px-16 pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            );
          })}
        </Accordion>
      </motion.div>
    </motion.section>
  );
}
