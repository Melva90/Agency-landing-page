"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Footer() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.animationPlayState = "running";
  }, []);

  return (
    <footer className="font-host relative w-full text-white bg-gradient-to-b from-[var(--color-dark-1)] to-[var(--color-dark-2)] pt-20 pb-12 overflow-hidden min-h-[screen]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-20 z-10 relative">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/assets/Ncgm-logo.png"
              alt="NC Global Media"
              width={32}
              height={32}
            />
            <h3 className="font-semibold text-lg">NC Global Media</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Building visibility and trust for the next-gen digital brands.
          </p>
        </div>
        <div className="lg:ml-3">
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-primary)" />
            <span className="text-white font-medium text-base">Navigation</span>
          </div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>About</li>
            <li>Services</li>
            <li>Events</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-primary)" />
            <span className="text-white font-medium text-base">Insights</span>
          </div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Blogs</li>
            <li>Case Studies</li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-primary)" />
            <span className="text-white font-medium text-base">Socials</span>
          </div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>X</li>
            <li>LinkedIn</li>
            <li>Facebook</li>
            <li>Instagram</li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-primary)" />
            <span className="text-white font-medium text-base">Contact</span>
          </div>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>+91 87545 87656</li>
            <li>info@ncglobalmedia.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800/50 relative z-10 mb-8" />
      <div className="hidden lg:block absolute bottom-0 left-0 w-full overflow-hidden">
        <div className="relative w-full h-72">
          <div className="absolute bottom-0 left-0 w-full h-full bg-[linear-gradient(0deg,rgba(176,183,186,0.15)_0%,rgba(176,183,186,0)_100%)]"></div>
          <div
            ref={textRef}
            className="absolute bottom-0 left-0 flex whitespace-nowrap text-[16rem] text-white tracking-tighter animate-marquee opacity-5 leading-none"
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
          <div className="absolute bottom-0 left-0 w-full h-full bg-[linear-gradient(0deg,rgba(176,183,186,0.15)_0%,rgba(176,183,186,0)_100%)]"></div>
          <div className="absolute bottom-0 left-0 w-full flex justify-center text-6xl font-extrabold text-white opacity-5">
            NC GLOBAL MEDIA
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-80 flex flex-col md:flex-row items-center justify-between text-sm lg:text-base text-white/50 px-24">
        <p>© 2025 - Copyright</p>
        <p>© 2025 NC GLOBAL MEDIA All Rights Reserved</p>
        <p>Privacy Policy</p>
      </div>
    </footer>
  );
}
