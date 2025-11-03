"use client";

import React from "react";

const CompanyStats = () => {
  return (
    <section className="font-host w-full bg-white text-black font-host py-24 px-6 sm:px-10 lg:px-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-md mb-3">
          The Values That Shape Every Campaign
        </p>
        <div className="h-0.5 bg-gray-300 mb-6"></div>
        <h2 className="text-xl sm:text-2xl font-medium leading-relaxed">
          At NC Global Media, our foundation is built on principles that go
          beyond marketing metrics — they define how we think, collaborate, and
          grow.
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center lg:mt-40 sm:gap-6 lg:gap-0 gap-10">
        <div className="relative rounded-2xl w-[240px] h-[280px] p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md">
          <div className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]" />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <h3 className="text-4xl font-semibold mb-1">100+</h3>
            <p className="text-sm text-(--color-light-2) mb-8">
              Web3 projects scaled globally
            </p>
            <p className="text-xs text-(--color-light-7) leading-snug">
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </p>
          </div>
        </div>
        <div className="relative rounded-2xl w-[240px] h-[280px] p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md sm:rotate-0 lg:rotate-[16deg] sm:bottom-0 lg:bottom-20">
          <div className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]" />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <h3 className="text-4xl font-semibold mb-1">90%</h3>
            <p className="text-sm text-(--color-light-2) mb-8">client retention rate</p>
            <p className="text-xs text-(--color-light-7) leading-snug">
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </p>
          </div>
        </div>
        <div className="relative rounded-2xl w-[240px] h-[280px] p-8 text-center border border-(--color-light-9) shadow-sm transition-all hover:shadow-md">
          <div className="absolute top-0 left-0 w-12 h-12 bg-cyan-300/20 rounded-br-[20px] rounded-tl-2xl backdrop-blur-[1px]" />
          <div className="font-instrument flex flex-col justify-center items-center h-full">
            <h3 className="text-4xl font-semibold mb-1">360°</h3>
            <p className="text-sm text-(--color-light-2) mb-8">
              creative + data-driven strategy
            </p>
            <p className="text-xs text-(--color-light-7) leading-snug">
              We constantly experiment, learn, and adapt exploring the evolving
              Web3 space to bring
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStats;
