"use client";
import React from "react";
import Image from "next/image";

const ImageSection = () => {
  return (
    <section className="relative w-full h-[45vh] sm:h-[60vh] md:h-[80vh] lg:h-screen overflow-hidden">
      <Image
        src="/assets/group-people.png"
        alt="Group of people"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent sm:from-black/5 md:from-transparent"></div>
    </section>
  );
};

export default ImageSection;
