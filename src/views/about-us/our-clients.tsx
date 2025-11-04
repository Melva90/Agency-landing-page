"use client";

import Image from "next/image";
import React from "react";

export default function OurClients() {
  const logos = [
    "/assets/our-clients/our-clients1.png",
    "/assets/our-clients/our-clients2.png",
    "/assets/our-clients/our-clients3.png",
    "/assets/our-clients/our-clients4.png",
    "/assets/our-clients/our-clients5.png",
    "/assets/our-clients/our-clients6.png",
  ];

  const logoPositions: Record<number, string> = {
    3: logos[1],
    14: logos[1],
    15: logos[2],
    18: logos[3],
    22: logos[4],
    26: logos[0],
    27: logos[1],
    29: logos[2],
    33: logos[3],
    38: logos[4],
  };

  const darkCells = [3, 4, 6, 7, 11, 13, 14, 15, 16, 18, 22, 24, 25, 26, 27, 29, 33, 38];

  return (
    <section className="w-full bg-white font-host text-(--color-dark-1) py-16 sm:py-20 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] items-start gap-8 sm:gap-12 lg:gap-20">
        <div className="relative">
          <div className="absolute top-0 -left-full lg:w-160 h-1 bg-gray-300" />
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-semibold">
            Our Clients
          </h2>
        </div>
        <div className="text-sm sm:text-base text-(--color-light-2) leading-relaxed max-w-md">
          Trusted by leading brands across the globe, we take pride in building lasting
          partnerships that drive innovation and results.
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 sm:mt-16 grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-3 place-items-center">
        {Array.from({ length: 40 }).map((_, i) => {
          const index = i + 1;
          const isDark = darkCells.includes(index);
          const logoSrc = logoPositions[index];

          return (
            <div
              key={index}
              className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 
                rounded-lg flex items-center justify-center transition-all duration-500 transform hover:scale-105 hover:shadow-md
                ${isDark
                  ? "bg-linear-to-br from-[#EAF5F6] to-[#DFF0F1]"
                  : "bg-linear-to-br from-[#F8FBFB] to-[#F3F9F9]"
                }`}
            >
              {logoSrc && (
                <Image
                  src={logoSrc}
                  alt="Client Logo"
                  width={32}
                  height={32}
                  className="object-contain sm:w-9 sm:h-9 md:w-10 md:h-10 transition-transform duration-500 hover:scale-110"
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="max-w-7xl mx-auto mt-8 sm:mt-10 border-t border-gray-300"></div>
    </section>
  );
}
