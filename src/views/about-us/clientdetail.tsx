"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ClientDetail() {
  return (
    <section className="font-instrument relative w-full h-auto lg:h-[80vh] flex flex-col lg:flex-row font-host overflow-hidden">
      <div className="flex flex-col justify-between w-full lg:w-[28%] min-w-[260px] px-6 sm:px-8 lg:px-12 py-10 lg:py-16 relative border-b lg:border-none">
        <div className="hidden lg:block absolute left-0 top-20 h-[75%] w-2 bg-(--color-dark-1)"></div>
        <div className="mt-4 lg:mt-10">
          <p className="text-sm sm:text-base text-(--color-dark-1) leading-relaxed max-w-xs">
            Let’s turn your blockchain vision into a{" "}
            <br className="hidden sm:block" /> global brand story.
          </p>
        </div>
        <div className="mt-8 lg:mb-10">
          <p className="text-sm sm:text-base text-(--color-dark-1) leading-relaxed max-w-xs">
            Schedule a free strategy call to explore how NC Global Media can help your
            project grow with clarity, creativity, and credibility.
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center items-start w-full lg:w-[45%] px-6 sm:px-10 lg:px-16 py-10">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-[0.2em] text-black mb-8">
          READY
        </h1>

        <form className="w-full max-w-md space-y-5">
          <Input
            type="text"
            placeholder="Your Name"
            className="border-(--color-light-9) text-(--color-light-2) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Input
            type="text"
            placeholder="Your Telegram or WhatsApp"
            className="border-(--color-light-9) text-(--color-light-2) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Input
            type="email"
            placeholder="Your Email"
            className="border-(--color-light-9) text-(--color-light-2) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Textarea
            placeholder="How Can We Help You?"
            rows={3}
            className="border-(--color-light-9) text-(--color-light-2) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
          />

          <div className="flex justify-end">
            <Button
              type="submit"
              className="bg-black text-white hover:bg-gray-800 rounded-md px-8 py-5 text-sm sm:text-base"
            >
              Submit
            </Button>
          </div>
        </form>
      </div>
      <div className="relative w-full lg:w-[27%] h-64 sm:h-80 md:h-100 lg:h-auto">
        <Image
          src="/assets/ready.png"
          alt="Ready Section Background"
          fill
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}
