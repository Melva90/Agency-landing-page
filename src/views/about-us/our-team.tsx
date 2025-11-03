"use client";

import Image from "next/image";
import React from "react";
import { ArrowRight } from "lucide-react";
import { RiTwitterXFill } from "react-icons/ri";
import { FaLinkedinIn } from "react-icons/fa";

const teamMembers = [
  { name: "Arjun Mehta", role: "Founder & CEO", img: "/assets/team-member/team-member1.png" },
  { name: "Sofia Chen", role: "Chief Technology Officer", img: "/assets/team-member/team-member2.png" },
  { name: "Liam Johnson", role: "Head of Marketing", img: "/assets/team-member/team-member3.png" },
  { name: "Ava Patel", role: "Product Manager", img: "/assets/team-member/team-member4.png" },
  { name: "Rajiv Sharma", role: "Co-Founder & Managing Director", img: "/assets/team-member/team-member5.png" },
  { name: "Maya Li", role: "Chief Innovation Officer", img: "/assets/team-member/team-member6.png" },
  { name: "Ethan Brown", role: "Director of Brand Strategy", img: "/assets/team-member/team-member7.png" },
  { name: "Nina Gupta", role: "Senior Product Lead", img: "/assets/team-member/team-member8.png" },
];

export default function OurTeam() {
  return (
    <section className="font-instrument w-full bg-white text-(--color-dark-1) font-host py-20 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto text-left mb-16">
        <p className="text-sm mb-2">Meet the Team</p>
        <h2 className="font-host text-4xl md:text-5xl font-semibold mb-6">
          The People Powering <br /> NC Global Media
        </h2>
        <div className="h-0.5 bg-gray-300 mb-6"></div>
        <div className="grid md:grid-cols-2 gap-8 leading-relaxed">
          <p>
            A collective of strategists, designers, creators, and crypto believers — 
            all united by one goal: to make blockchain mainstream.
          </p>
          <p className="text-(--color-light-2)">
            At NC Global Media, our values form the foundation of every idea, 
            collaboration, and success story we create. We’re not just a marketing agency —
            we’re a collective of strategists, designers, creators, and crypto believers, 
            all united by one mission: to make blockchain mainstream.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16">
        {teamMembers.map((member, i) => (
          <div
            key={i}
            className="flex flex-col lg:items-start items-center text-center lg:text-left group cursor-pointer"
          >
            <div className="relative w-full h-60 aspect-square bg-cyan-400/15 overflow-visible shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 rounded-2xl">
              <Image
                src={member.img}
                alt={member.name}
                width={160}
                height={180}
                className="absolute bottom-0 left-1/2 lg:left-[-20%] -translate-x-1/2 lg:translate-x-0 object-cover opacity-90 scale-100 group-hover:scale-100 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-(--color-dark-1) text-white flex items-center justify-center shadow hover:bg-(--color-primary) hover:text-white transition"
                >
                  <RiTwitterXFill size={16} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-(--color-dark-1) text-white flex items-center justify-center shadow hover:bg-(--color-primary) hover:text-white transition"
                >
                  <FaLinkedinIn size={16} />
                </a>
              </div>
            </div>
            <div className="flex flex-col lg:items-start items-center mt-3 lg:-ml-6">
              <h3 className="text-sm font-medium border border-gray-300 rounded-full px-4 py-1">
                {member.name}
              </h3>
              <p className="text-xs text-(--color-light-2) mt-1">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-14">
        <button className="flex items-center gap-2 border border-(--color-light-9) px-6 py-2 hover:bg-gray-50 transition">
          View more <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
