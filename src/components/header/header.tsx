"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { FaTelegram } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header className="font-instrument hidden lg:flex items-center justify-between px-8 py-6 w-[90%] mx-auto absolute left-1/2 transform -translate-x-1/2 top-10 z-50">
        <div className="flex items-center">
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={55}
            height={55}
            className="rounded-full"
            priority
          />
        </div>

        <nav className="flex lg:gap-8 2xl:gap-18">
          {["Home", "Services", "About", "Events", "Contact Us"].map((item) => {
            if (item === "Services") {
              return (
                <button
                  key={item}
                  onClick={() => handleScroll("our-services")}
                  className="flex items-center gap-1 lg:text-2xl font-medium text-white hover:text-gray-400 transition"
                >
                  Services
                </button>
              );
            }

            let href = "/";
            if (item === "About") href = "/about-us";
            if (item === "Events") href = "https://ncblockfiesta.com/";
            if (item === "Contact Us") href = "/contact-us";

            return (
              <Link
                key={item}
                href={href}
                target={item === "Events" ? "_blank" : "_self"}
                className="flex items-center gap-1 lg:text-2xl font-medium text-white hover:text-gray-400 transition"
              >
                {item}
              </Link>
            );
          })}
        </nav>
        <Link href="https://t.me/aj_0432" target="_blank">
          <Button className="font-instrument flex items-center justify-center font-medium lg:text-lg px-10 py-6 lg:w-55 cursor-pointer rounded-lg bg-primary text-black transition-all hover:bg-cyan-600">
            <FaTelegram className="w-7 h-7 mr-2" />
            Talk to an Expert
          </Button>
        </Link>
      </header>
      <header className="flex lg:hidden flex-col w-full px-5 py-4 absolute top-0 left-0 z-50 bg-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full"
            priority
          />
          <Button
            className="text-white hover:text-cyan-600 transition"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>

        {menuOpen && (
          <nav className="mt-5 flex flex-col space-y-4 bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            {["Home", "Services", "About", "Events", "Contact Us"].map((item) => {
              if (item === "Services") {
                return (
                  <button
                    key={item}
                    onClick={() => handleScroll("our-services")}
                    className="flex items-center justify-between text-lg font-medium text-gray-800 hover:text-cyan-600 transition"
                  >
                    Services
                    <ChevronDown className="w-3 h-3 text-black/50" />
                  </button>
                );
              }

              let href = "/";
              if (item === "About") href = "/about-us";
              if (item === "Events") href = "https://ncblockfiesta.com/";
              if (item === "Contact Us") href = "/contact-us";

              return (
                <Link
                  key={item}
                  href={href}
                  target={item === "Events" ? "_blank" : "_self"}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between text-lg font-medium text-gray-800 hover:text-cyan-600 transition"
                >
                  {item}
                  <ChevronDown className="w-3 h-3 text-black/50" />
                </Link>
              );
            })}
            <Link href="https://t.me/aj_0432" target="_blank">
              <Button className="flex items-center justify-center font-extralight text-xl px-6 py-3 bg-primary rounded-full transition hover:bg-cyan-600">
                Talk to an Expert <FaTelegram className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
