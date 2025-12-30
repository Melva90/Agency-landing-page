"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { FaTelegram } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

type PageItem = {
  slug: string;
  title: string;
};

const STATIC_LINKS = [
  { title: "Events", href: "https://ncblockfiesta.com/", external: true },
];

const TELEGRAM_LINK = "https://t.me/aj_0432";

const Header = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [pages, setPages] = useState<PageItem[]>([]);

  useEffect(() => {
    fetch("/api/pages")
      .then((res) => res.json())
      .then((data: PageItem[]) => setPages(data))
      .catch(() => setPages([]));
  }, []);

  function pageHref(slug: string) {
    if (slug === "home") return "/";
    return `/${slug}`;
  }

  const scrollToServices = () => {
    document.getElementById("our-services")?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <>
      <header className="font-instrument hidden lg:flex items-center justify-between px-8 py-6 w-[90%] mx-auto absolute left-1/2 transform -translate-x-1/2 top-10 z-50">
        <Image
          src="/assets/logo.png"
          alt="Logo"
          width={55}
          height={55}
          className="rounded-full"
          priority
        />

        <nav className="flex gap-8 items-center">
          {pages.map((p) => (
            <Link
              key={p.slug}
              href={pageHref(p.slug)}
              className="lg:text-2xl font-medium text-white hover:text-gray-400 transition"
            >
              {p.title}
            </Link>
          ))}
          {isHome && (
            <button
              onClick={scrollToServices}
              className="lg:text-2xl font-medium text-white hover:text-gray-400 transition"
            >
              Services
            </button>
          )}

          {STATIC_LINKS.map((l) => (
            <Link
              key={l.title}
              href={l.href}
              target="_blank"
              className="lg:text-2xl font-medium text-white hover:text-gray-400 transition"
            >
              {l.title}
            </Link>
          ))}
        </nav>

        <Link href={TELEGRAM_LINK} target="_blank">
          <Button className="flex items-center gap-2 px-10 py-6 bg-primary text-black rounded-lg hover:bg-cyan-600">
            <FaTelegram className="w-6 h-6" />
            Talk to an Expert
          </Button>
        </Link>
      </header>
      <header className="lg:hidden px-5 py-4 absolute top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full"
            priority
          />
          <Button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </Button>
        </div>

        {menuOpen && (
          <nav className="mt-5 flex flex-col gap-4 bg-white rounded-2xl p-5">
            {pages.map((p) => (
              <Link
                key={p.slug}
                href={pageHref(p.slug)}
                onClick={() => setMenuOpen(false)}
                className="flex justify-between text-lg font-medium text-gray-800 hover:text-cyan-600"
              >
                {p.title}
                <ChevronDown className="w-3 h-3 opacity-50" />
              </Link>
            ))}
            {isHome && (
              <button
                onClick={scrollToServices}
                className="flex justify-between text-lg font-medium text-gray-800 hover:text-cyan-600"
              >
                Services
                <ChevronDown className="w-3 h-3 opacity-50" />
              </button>
            )}

            {STATIC_LINKS.map((l) => (
              <Link
                key={l.title}
                href={l.href}
                target="_blank"
                className="flex justify-between text-lg font-medium text-gray-800"
              >
                {l.title}
                <ChevronDown className="w-3 h-3 opacity-50" />
              </Link>
            ))}

            <Link href={TELEGRAM_LINK} target="_blank">
              <Button className="mt-2 bg-primary text-black rounded-full w-full">
                Talk to an Expert <FaTelegram className="ml-2" />
              </Button>
            </Link>
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
