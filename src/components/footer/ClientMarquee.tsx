"use client";

import { useEffect, useRef } from "react";

export default function ClientMarquee() {
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;
    textRef.current.style.animationPlayState = "running";
  }, []);

  return (
    <>
      <div className="hidden lg:block absolute bottom-0 left-0 w-full overflow-hidden">
        <div className="relative w-full h-72">
          <div className="absolute bottom-0 left-0 w-full h-full bg-[linear-gradient(0deg,rgba(176,183,186,0.15)_0%,rgba(176,183,186,0)_100%)]" />
          <div
            ref={textRef}
            className="absolute bottom-0 left-0 flex whitespace-nowrap text-[16rem] text-(--color-light-5) tracking-tighter animate-marquee opacity-5 leading-none"
          >
            <span className="mx-10">NC GLOBAL MEDIA</span>
            <span className="mx-10">NC GLOBAL MEDIA</span>
            <span className="mx-10">NC GLOBAL MEDIA</span>
            <span className="mx-10">NC GLOBAL MEDIA</span>
          </div>
        </div>
      </div>

      <div className="lg:hidden absolute bottom-0 left-0 w-full overflow-hidden">
        <div className="relative w-full h-32">
          <div className="absolute bottom-0 left-0 w-full h-full bg-[linear-gradient(0deg,rgba(176,183,186,0.15)_0%,rgba(176,183,186,0)_100%)]" />
          <div className="absolute bottom-0 left-0 w-full flex justify-center text-6xl font-extrabold text-(--color-light-5) opacity-5">
            NC GLOBAL MEDIA
          </div>
        </div>
      </div>
    </>
  );
}
