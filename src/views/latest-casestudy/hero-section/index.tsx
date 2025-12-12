"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";

type Props = { image?: string | null; title: string };

function isValidImageSrc(src?: string | null) {
  if (!src) return false;
  const s = String(src).trim();
  if (!s) return false;
  return /^https?:\/\//i.test(s) || s.startsWith("/");
}

export default function HeroSection({ image, title }: Props) {
  const [showImage, setShowImage] = useState(true);

  const imageIsValid = useMemo(() => isValidImageSrc(image), [image]);

  return (
    <section className="font-host relative w-full min-h-250 flex flex-col items-center justify-center text-center bg-black text-white overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center px-6 translate-y-8">
        <div className="inline-block mb-8 px-5 py-1.5 border border-(--color-dark-3) text-(--color-light-1) rounded-full text-sm tracking-wide">
          Case Study
        </div>

        <div className="relative w-full max-w-lg mb-8">
          {imageIsValid && showImage ? (
            <Image
              src={image as string}
              alt="Case study hero"
              width={700}
              height={350}
              className="w-full h-80 rounded-2xl shadow-xl object-cover"
              priority
              onError={() => setShowImage(false)}
            />
          ) : (
            <div className="w-full h-80 rounded-2xl bg-gray-900/30" />
          )}
        </div>

        <p className="text-sm sm:text-base text-(--color-light-1) mb-3">
          How TokenFlex X Ignited Community
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light leading-tight mb-6 max-w-2xl">
          {title}
        </h1>
        <a href="#" className=" text-base sm:text-lg text-(--color-light-1)">
          Book Your Free Strategy Call →
        </a>
      </div>
    </section>
  );
}
