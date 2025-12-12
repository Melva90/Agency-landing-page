"use client";

import Image from "next/image";
import Link from "next/link";
import MaxWidthWrapper from "@/components/max-width-wrapper";

export default function NotFoundPage() {
  return (
    <section className="font-instrument min-h-screen w-full flex items-center justify-center bg-(--color-dark-1) text-white lg:h-250 font-host text-center">
      <MaxWidthWrapper>
        <p className="text-(--color-light-5) text-sm sm:text-base mb-4 sm:mb-6 mt-10 sm:mt-16 lg:mt-20">
          This page isn’t here.
        </p>
        <div className="relative flex items-center justify-center mb-6 sm:mb-8">
          <h1 className="text-[100px] sm:text-[150px] md:text-[200px] lg:text-[14rem] font-light leading-none tracking-tight select-none relative">
            <span className="text-transparent bg-clip-text bg-linear-to-bl from-(--color-light-4) via-gray-300 to-white">
              4
            </span>
            <span className="relative inline-block text-transparent bg-clip-text bg-linear-to-br from-(--color-light-4) via-gray-300 to-white">
              0
              <Image
                src="/assets/slanding-updown.png"
                alt="Logo inside zero"
                width={50}
                height={50}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 sm:w-[50px] md:w-[70px] lg:w-12"
              />
            </span>
            <span className="text-white">4</span>
          </h1>
        </div>
        <div className="border border-(--color-light-1)/40 rounded-lg px-5 sm:px-8 py-3 sm:py-5 md:py-6 max-w-xs sm:max-w-md md:max-w-lg mx-auto text-(--color-light-1) text-[11px] sm:text-sm leading-relaxed">
          Oops! The link may be broken or moved.
          <br />
          Try one of the options below or email us if you need help.
        </div>
        <p className="mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-(--color-light-4) text-base sm:text-lg md:text-2xl lg:text-3xl">
          Back to
        </p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 md:gap-6">
          {[
            { href: "/", label: "Home" },
            { href: "/contact", label: "Contact" },
            { href: "/services", label: "Services" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 border border-(--color-light-4) rounded-md text-(--color-light-1) hover:bg-white hover:text-black transition-all duration-300 text-sm sm:text-base"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
