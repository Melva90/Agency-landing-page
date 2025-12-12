"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Rocket, Users, Zap, TrendingUp } from "lucide-react";
import { adminImageUrl } from "../../../utils/image";

function isValidImageSrc(src?: string | null) {
  if (!src) return false;
  const s = String(src).trim();
  if (!s) return false;
  return /^https?:\/\//i.test(s) || s.startsWith("/");
}

export default function CaseStudyContent({ data }: { data: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showMainImage, setShowMainImage] = useState(true);

  const servicesFromDb = Array.isArray(data.CaseStudyService) ? data.CaseStudyService : [];
  const teamFromDb = Array.isArray(data.CaseStudyTeamMember) ? data.CaseStudyTeamMember : [];

  const services = [
    { icon: Rocket, text: servicesFromDb[0]?.name ?? "Web3 Growth Strategy" },
    { icon: Users, text: servicesFromDb[1]?.name ?? "NFT Launch" },
    { icon: Zap, text: servicesFromDb[2]?.name ?? "Community Development Plan" },
    { icon: TrendingUp, text: servicesFromDb[3]?.name ?? "Token Launch Strategy" },
  ];

  const thumbnailRaw = data?._thumbnailUrl ?? (data?.thumbnail ? adminImageUrl(data.thumbnail) : "");
  const thumbnail = isValidImageSrc(thumbnailRaw) ? thumbnailRaw : null;

  return (
    <section className="relative w-full bg-white text-black font-host py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="hidden lg:block w-70 text-sm text-gray-600 sticky h-max">
            <div className="bg-(--color-bg-4) rounded-lg p-5 shadow-sm">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full mb-3 focus:outline-none"
              >
                <p className="text-(--color-light-10) font-medium">Table of content</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className={`w-4 h-4 text-(--color-light-2) transform transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              <hr className="border-(--color-light-9) mb-4" />
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 pt-1">
                  <li className="flex items-center text-black font-medium">
                    <span className="w-2 h-2 bg-(--color-light-8) mr-2"></span>
                    Overview
                  </li>
                  <li className="pl-4 text-(--color-light-2)">Services provided</li>
                  <li className="pl-4 text-(--color-light-2)">Challenge</li>
                  <li className="pl-4 text-(--color-light-2)">Objective</li>
                  <li className="pl-4 text-(--color-light-2)">What We Did</li>
                  <li className="pl-4 text-(--color-light-2)">Results</li>
                  <li className="pl-4 text-(--color-light-2)">Why It Worked</li>
                  <li className="pl-4 text-(--color-light-2)">The Project Team</li>
                </ul>
              </div>
            </div>
          </aside>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 space-y-16 relative"
          >
            <Image
              src="/assets/updown.png"
              alt="decoration"
              width={80}
              height={80}
              className="absolute "
            />
            <div id="overview">
              <h2 className="font-host text-2xl font-medium mb-3 mt-20">Overview</h2>
              <p className="text-(--color-light-2) font-instrument leading-relaxed text-2xl">
                {data?.overview ?? ""}
              </p>
            </div>

            <div id="services">
              <h2 className="text-2xl font-host font-medium mb-5">Services provided</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
                {services.map(({ icon: Icon, text }, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 bg-(--color-bg-4) font-instrument text-md text-(--color-light-2) hover:shadow-sm transition"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <Icon className="w-4 h-4 text-black" />
                    </div>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div id="whatwedid">
              <h2 className="text-2xl font-medium font-host mb-3">What We Did</h2>
              <div
                className="text-(--color-light-2) font-instrument space-y-2 text-2xl leading-relaxed"
                dangerouslySetInnerHTML={{ __html: data.contentBody ?? data.content ?? "" }}
              />
            </div>

            <div className="w-full h-100 flex justify-center py-8">
              {thumbnail && showMainImage ? (
                <Image
                  src={thumbnail}
                  alt={data.title ?? data.client ?? `case-${data.id}`}
                  width={780}
                  height={360}
                  className="rounded-lg object-cover"
                  onError={() => setShowMainImage(false)}
                />
              ) : (
                <div className="w-full max-w-4xl h-72 rounded-lg bg-gray-50" />
              )}
            </div>

            <div id="team">
              <h2 className="text-2xl font-medium font-instrument mb-3">The Project Team</h2>
              <div className="flex flex-wrap gap-8 mt-8">
                {teamFromDb.length ? (
                  teamFromDb.map((m: any, i: number) => {
                    const imgUrl = m?.image ? adminImageUrl(m.image) : "";
                    return (
                      <div key={i} className="flex flex-col items-center text-center">
                        {imgUrl ? (
                         
                          <img
                            src={imgUrl}
                            alt={m.name}
                            width={80}
                            height={80}
                            className="rounded-full mb-3 object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.display = "none";
                            }}
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-full bg-gray-100 mb-3" />
                        )}
                        <p className="font-medium text-lg">{m.name}</p>
                        <p className="text-(--color-light-2) text-sm">{m.role}</p>
                      </div>
                    );
                  })
                ) : (
                  <>
                    {[
                      { name: "Alex Rivera", role: "Marketing Director", img: "/assets/case-study-member1.png" },
                      { name: "Priya Mehta", role: "Creative Lead", img: "/assets/case-study-member2.png" },
                      { name: "Ethan Zhao", role: "Growth Strategist", img: "/assets/case-study-member3.png" },
                    ].map((m, i) => (
                      <div key={i} className="flex flex-col items-center text-center">
                        <Image src={m.img} alt={m.name} width={80} height={80} className="rounded-full mb-3 object-cover" />
                        <p className="font-medium text-lg">{m.name}</p>
                        <p className="text-(--color-light-2) text-sm">{m.role}</p>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div className="pt-16 mt-16 text-left relative">
              <Image
                src="/assets/updown.png"
                alt="decoration"
                width={160}
                height={160}
                className="absolute -bottom-10 right-0 hidden lg:block"
              />
              <h2 className="text-2xl font-medium font-host mb-3">
                Ready to Launch Your Crypto Project?
              </h2>
              <p className="text-(--color-light-2) mb-6 max-w-md text-[15px]">
                Partner with us to build your community, scale token adoption, and ignite growth.
              </p>
              <Button className="px-10 py-6 bg-(--color-light-8) text-white font-host rounded-lg font-medium hover:opacity-90 transition">
                Book Your Free Strategy Call →
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
