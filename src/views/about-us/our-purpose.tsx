"use client";

import Image from "next/image";
import React from "react";

const OurPurpose = () => {
  return (
    <section className="w-full bg-white text-[#0C0C0C] font-host py-20 px-6 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="font-instrument text-sm font-semibold tracking-wider text-black uppercase mb-4">
            Our Purpose
          </p>
          <h2 className="font-host text-3xl sm:text-4xl font-bold leading-snug mb-4">
            The Mission That Moves NC Global Media Forward.
          </h2>
          <div className="h-0.5 bg-gray-300 mb-6"></div>
          <p className="font-instrument text-(--color-light-2) leading-relaxed mb-6">
            At NC Global Media, our mission is to empower blockchain and Web3
            brands to grow fearlessly. Through strategic storytelling, data
            driven campaigns, and global collaboration, we bridge brands with
            the next digital revolution.
          </p>
          <p className="text-(--color-light-2) leading-relaxed mb-6">
            We believe that every crypto and blockchain project has a story
            worth telling — a story that can inspire communities, spark
            innovation, and shape the future of decentralized technology. Our
            role is to make that story seen, heard, and celebrated across the
            world.
          </p>
          <p className="text-(--color-light-2) leading-relaxed mb-6">
            Driven by innovation and powered by trust, we have partnered with
            over 200+ global blockchain brands, helping them achieve visibility
            and credibility.
          </p>
          
        </div>
        <div className="relative w-full flex justify-center">
          <Image
            src="/assets/ourpurpose.png"
            alt="Our Purpose Background"
            width={500}
            height={500}
            className="rounded-2xl w-full h-auto object-cover"
          />
          <div className="font-instrument absolute top-2 right-2 bg-(--color-bg-2) text-white p-6 rounded-xl shadow-lg w-44 h-40">
            <h3 className="text-lg font-semibold mb-2">Vision.</h3>
            <p className="text-sm leading-snug opacity-90">
              To bridge the gap between brands 
            </p>
          </div>
          <div className="font-instrument absolute bottom-2 left-2 bg-(--color-primary) text-white p-6 rounded-xl shadow-lg w-44 h-40">
            <h3 className="text-lg font-semibold mb-2">Mission.</h3>
            <p className="text-sm leading-snug opacity-90">
              To redefine global digital marketing by empowering decentralized
              innovation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPurpose;
