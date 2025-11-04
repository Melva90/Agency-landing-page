"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Web3Revolution() {
  return (
    <section className="font-instrument relative w-full sm:h-screen flex items-center justify-start overflow-hidden font-host">
      <Image
        src="/assets/web3rev-bg.png"
        alt="Web3 Revolution Team"
        fill
        priority
        className="object-cover grayscale"
      />
      <div className="relative z-10 h-200 flex items-center justify-start w-full px-4 sm:px-8 lg:px-20">
        <div
          className="bg-white/20 rounded-tr-[5rem] shadow-md 
                     max-w-sm sm:max-w-md w-full h-[88%] flex flex-col px-6 sm:px-10"
        >
          <h2 className="text-3xl sm:text-4xl mt-10 font-medium text-black leading-tight tracking-tight">
            Be a Part of the <br />
            <span className="text-black">Web3 Revolution</span>
          </h2>

          <p className="mt-4 text-(--color-light-6) text-sm sm:text-base leading-relaxed">
            We’re always looking for passionate minds ready to innovate, design,
            and build the future of blockchain marketing.
          </p>

          <button
            className="inline-flex items-center gap-2 px-5 py-2 mt-10 border border-(--color-light-3) 
                       rounded-md text-sm text-(--color-light-3) hover:bg-gray-100 transition-all w-fit"
          >
            View Open Roles
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
