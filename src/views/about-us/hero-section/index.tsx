"use client";
import React from "react";
import Image from "next/image";

const Index = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-between font-host text-white px-6 sm:px-10 lg:px-20 py-10 lg:py-0">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/assets/about-bg.mp4" type="video/mp4" />
      </video>
      <div className="relative z-10 flex flex-col justify-center w-full mt-16 lg:w-[60%] space-y-10 max-w-4xl">
        <div className="flex items-center gap-2 lg:mb-30">
          <div className="w-3 h-3 bg-(--color-primary) rounded-full"></div>
          <span className="font-instrument text-sm sm:text-base md:text-lg  text-white uppercase">
            ABOUT US
          </span>
        </div>
        <h1 className="font-instrument text-3xl sm:text-4xl md:text-5xl text-white lg:text-3xl font-semibold border-b border-(--color-dark-3) pb-3 tracking-wide">
          NC GLOBAL MEDIA
        </h1>
        <p className="font-host text-base sm:text-lg md:text-xl lg:text-3xl leading-[1.6] font-medium text-(--color-light-1) max-w-[40ch] pt-4 text-left">
        We are a Dubai-based Web3 marketing agency helping crypto and blockchain
        brands grow globally through strategy, creativity, and technology.
        </p>
      </div>
      <div className="relative z-10 flex justify-center lg:justify-end w-full lg:w-[35%] mt-12 lg:mt-100">
        <Image
          src="/assets/updown.png"
          alt="Decoration Icon"
          width={220}
          height={220}
          className="opacity-90 animate-float"
        />
      </div>
    </section>
  );
};

export default Index;
