"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import HeroSection from "./hero-section";
import CaseStudyContent from "./casestudy-content";
import MaxWidthWrapper from "@/components/max-width-wrapper";

const caseStudies = [
  {
    id: "degenx",
    image: "/assets/case-study1.png",
    client: "DegenX",
    category: "Token Marketing & PR",
    title: "From zero to 52K engaged members in 8 weeks",
    overview:
      "DegenX is a utility token focused on sustainable ecosystem growth. We helped them launch and scale a thriving crypto community through data-driven marketing and storytelling.",
  },
  {
    id: "metapaws",
    image: "/assets/case-study2.png",
    client: "MetaPaws Club",
    category: "NFT Branding & Social Media Strategy",
    title: "Creating viral NFT brand engagement that sold 8K NFTs",
    overview:
      "MetaPaws Club is an NFT collection celebrating the crypto dog culture. We developed branding, content strategy, and organic social growth to scale community adoption.",
  },
  {
    id: "degenx2",
    image: "/assets/case-study1.png",
    client: "DegenX",
    category: "Token Marketing & PR",
    title: "How DegenX achieved 1M+ impressions in 10 days",
    overview:
      "A deep dive into how DegenX’s influencer campaigns and PR created massive pre-launch traction and token sell-out success.",
  },
];

export default function CaseStudyClient() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id");
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const caseData = caseStudies.find((c) => c.id === id);
    if (!caseData) {
      router.push("/404");
    } else {
      setData(caseData);
    }
  }, [id, router]);

  if (!data) return null;

  return (
    <>
      <HeroSection image={data.image} title={data.title} />
      <MaxWidthWrapper>
        <CaseStudyContent data={data} />
      </MaxWidthWrapper>
    </>
  );
}
