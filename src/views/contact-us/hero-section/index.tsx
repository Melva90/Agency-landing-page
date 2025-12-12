"use client";

import Image from "next/image";
import ContactForm from "../contact-form";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { motion } from "framer-motion";
import React from "react";

export default function ContactHero() {
  return (
    <motion.section
      className="font-host relative w-full min-h-screen bg-(--color-dark-1) text-white flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <MaxWidthWrapper className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-1 items-start w-full px-6 sm:px-10 lg:px-10 py-16 sm:py-20 lg:mt-40 lg:mb-20 lg:max-w-300">
        <motion.div
          className="flex flex-col justify-between h-full"  
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight mb-4 mt-10 lg:mt-0">
              Contact Us
            </h1>

            <p className="text-(--color-light-1) text-sm sm:text-base leading-relaxed max-w-sm">
              We’d love to hear from you — whether it’s a project idea,
              partnership, or just to say hi.
              <br />
              <span className="block mt-3">Description:</span>
            </p>
          </div>

          <div className="mt-12 sm:mt-16 flex flex-wrap gap-6 text-sm sm:text-base text-(--color-light-1)">
            <motion.a
              href="#"
              className="hover:text-(--color-light-5) transition"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Twitter/X
            </motion.a>
            <motion.a
              href="#"
              className="hover:text-(--color-light-5) transition"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Instagram
            </motion.a>
            <motion.a
              href="#"
              className="hover:text-(--color-light-5) transition"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              LinkedIn
            </motion.a>
            <motion.a
              href="#"
              className="hover:text-(--color-light-5) transition"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              YouTube
            </motion.a>
          </div>
        </motion.div>
        <motion.div
          className="flex flex-col gap-24 lg:gap-28"
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-15 text-sm sm:text-base">
            <div>
              <h3 className="font-medium mb-2">Email</h3>
              <p className="text-(--color-light-1)">hello@ncglobalmedia.com</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Telegram</h3>
              <p className="text-(--color-light-1)">@NCGlobalMedia</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">WhatsApp</h3>
              <p className="text-(--color-light-1)">+91 98745 63210</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-14 text-sm sm:text-base text-(--color-light-1)">
            <div>
              <h3 className="font-medium mb-2">Address</h3>
              <p>
                NC Global Media FZCO <br />
                Building A2, Dubai Digital Park, <br />
                Dubai Silicon Oasis, <br />
                Dubai, United Arab Emirates — 00000
              </p>
            </div>
            <div>
              <p className="lg:mt-8">
                NC Global Media FZCO <br />
                Building A2, Dubai Digital Park, <br />
                Dubai Silicon Oasis, <br />
                Dubai, United Arab Emirates — 00000
              </p>
            </div>
          </div>

          <motion.div
            className="w-full rounded-xl overflow-hidden mt-4"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.995 }}
          >
            <Image
              src="/assets/contact.png"
              alt="Contact background"
              width={800}
              height={400}
              className="w-180 h-70 object-cover rounded-xl"
              priority
            />
          </motion.div>
        </motion.div>
      </MaxWidthWrapper>

      <motion.div
        className="w-full bg-black px-6 sm:px-10 lg:px-20 py-16 sm:py-20"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
      >
        <div className="max-w-7xl mx-auto">
          <ContactForm />
        </div>
      </motion.div>
    </motion.section>
  );
}
