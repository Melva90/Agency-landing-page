"use client";

import Image from "next/image";
import React from "react";
import { ArrowRight } from "lucide-react";
import { RiTwitterXFill } from "react-icons/ri";
import { FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";
import useTeamMembers from "@/hooks/use-team-members"; 
import { adminImageUrl } from "../../../utils/image"; 

export default function OurTeam() {
  const { data, loading, error } = useTeamMembers();

  const teamMembers = (data ?? []).filter((m) => m.image && m.image.trim().length > 0);

  return (
    <motion.section
      className="font-instrument w-full bg-white text-(--color-dark-1) font-host py-20 px-6 lg:px-16"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="max-w-6xl mx-auto text-left mb-16">
        <motion.p
          className="text-sm mb-2"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Meet the Team
        </motion.p>

        <motion.h2
          className="font-host text-4xl md:text-5xl font-semibold mb-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08 }}
          viewport={{ once: true }}
        >
          The People Powering <br /> NC Global Media
        </motion.h2>

        <motion.div
          className="h-0.5 bg-gray-300 mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ transformOrigin: "left" }}
        />

        <div className="grid md:grid-cols-2 gap-24 leading-relaxed">
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            viewport={{ once: true }}
          >
            A collective of strategists, designers, creators, and crypto believers — 
            all united by one goal: to make blockchain mainstream.
          </motion.p>

          <motion.p
            className="text-(--color-light-2)"
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            viewport={{ once: true }}
          >
            At NC Global Media, our values form the foundation of every idea, 
            collaboration, and success story we create.
            <span className="block h-4" />
            We’re not just a marketing agency — we’re a collective of strategists, designers, creators, and crypto believers, 
            all united by one mission: to make blockchain mainstream.
          </motion.p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16">
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={`skel-${i}`}
              className="group flex flex-col lg:items-start items-center text-center lg:text-left cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 + i * 0.04 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full h-70 aspect-square bg-(--color-bg-5) shadow-md rounded-none" />
            </motion.div>
          ))}

        {error && (
          <div className="col-span-full text-red-500">Failed to load team members — {String(error)}</div>
        )}

        {!loading &&
          teamMembers.map((member, i) => {
            const entranceDelay = 0.12 + i * 0.06;
            const src = adminImageUrl(member.image);

            return (
              <motion.div
                key={member.id ?? i}
                className="group flex flex-col lg:items-start items-center text-center lg:text-left cursor-pointer"
                initial={{ opacity: 0, y: 20, scale: 0.995 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: "easeOut", delay: entranceDelay }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="relative w-full h-70 aspect-square bg-(--color-bg-5) shadow-md transition-all duration-500 transform rounded-none 
                           group-hover:rounded-tr-xl group-hover:rounded-br-xl group-hover:-translate-y-2 overflow-visible"
                >
                  <motion.div
                    className="w-full h-full relative"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + (i % 3) * 0.4, ease: "easeInOut", repeat: Infinity }}
                    whileHover={{ y: -6 }}
                  >
                    <Image
                      src={src}
                      alt={member.name}
                      width={160}
                      height={180}
                      unoptimized
                      className="absolute bottom-0 left-1/2 lg:left-[-20%] lg:w-50 lg:h-60 -translate-x-1/2 lg:translate-x-0 object-cover opacity-90 
                                 grayscale group-hover:grayscale-0 transition-all duration-500"
                    />

                    <div
                      className="absolute top-3 right-3 flex gap-2 opacity-0 pointer-events-none transition-all duration-300 
                                 group-hover:opacity-100 group-hover:pointer-events-auto"
                    >
                      <a
                        href="#"
                        className="w-8 h-8 rounded-full bg-(--color-dark-1) text-white flex items-center justify-center shadow 
                                   hover:bg-primary hover:text-white transition"
                        aria-label={`${member.name} Twitter`}
                      >
                        <RiTwitterXFill size={16} />
                      </a>
                      <a
                        href="#"
                        className="w-8 h-8 rounded-full bg-(--color-dark-1) text-white flex items-center justify-center shadow 
                                   hover:bg-primary hover:text-white transition"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <FaLinkedinIn size={16} />
                      </a>
                    </div>
                  </motion.div>
                </motion.div>

                <div className="flex flex-col lg:items-start items-center mt-3 lg:-ml-6">
                  <motion.h3
                    className="text-sm font-medium border border-gray-300 rounded-full px-4 py-1"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: entranceDelay + 0.06 }}
                    viewport={{ once: true }}
                  >
                    {member.name}
                  </motion.h3>

                  <motion.p
                    className="text-xs text-(--color-light-2) mt-1"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: entranceDelay + 0.08 }}
                    viewport={{ once: true }}
                  >
                    {member.role}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* <div className="flex justify-center mt-14">
        <motion.button
          className="flex items-center gap-2 border border-(--color-light-9) px-6 py-2 hover:bg-gray-50 transition"
          whileHover={{ translateY: -3 }}
          whileTap={{ scale: 0.98 }}
        >
          View more <ArrowRight size={16} />
        </motion.button>
      </div> */}
    </motion.section>
  );
}
