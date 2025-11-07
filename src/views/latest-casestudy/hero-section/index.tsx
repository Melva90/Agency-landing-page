"use client";
import Image from "next/image";

export default function HeroSection({ image, title }: { image: string; title: string }) {
  return (
    <section className="font-host relative w-full min-h-screen flex flex-col items-center justify-center text-center bg-black text-white overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center px-6 translate-y-8">
        <div className="inline-block mb-8 px-5 py-1.5 border border-(--color-dark-3) text-(--color-light-1) rounded-full text-sm tracking-wide">
          Case Study
        </div>
        <div className="relative w-full max-w-lg mb-8">
          <Image
            src={image}
            alt="Case study hero"
            width={700}
            height={350}
            className="w-full h-auto rounded-2xl shadow-xl object-cover"
            priority
          />
        </div>
        <p className="text-sm sm:text-base text-(--color-light-1) mb-3">
          How TokenFlex X Ignited Community
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light leading-tight mb-6 max-w-2xl">
          {title}
        </h1>
        <a
          href="#"
          className=" text-base sm:text-lg text-(--color-light-1)"
        >
          Book Your Free Strategy Call →
        </a>
      </div>
    </section>
  );
}
