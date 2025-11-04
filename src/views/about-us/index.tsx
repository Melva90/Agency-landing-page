"use client";

import React from "react";
import AboutSection from "@/views/about-us/hero-section"; 
import OurPurpose from "@/views/about-us/our-purpose";
import CompanyStats from "@/views/about-us/company-stats";
import OurTeam from "@/views/about-us/our-team";
import OurClients from "@/views/about-us/our-clients";
import Web3Revolution from "@/views/about-us/web3revolution";
import ClientDetail from "@/views/about-us/clientdetail";
import OurJourney from "@/views/about-us/our-journey";
import MaxWidthWrapper from "@/components/max-width-wrapper";

export default function IndexPage() {
  return (
    <main className="overflow-hidden">
      <AboutSection />

      <MaxWidthWrapper>
      <OurPurpose />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
      <CompanyStats />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
      <OurTeam />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
      <OurClients />
      </MaxWidthWrapper>

      <MaxWidthWrapper>
      <OurJourney />
      </MaxWidthWrapper>

      <Web3Revolution />

      <MaxWidthWrapper>
      <ClientDetail />
      </MaxWidthWrapper>
    </main>
  );
}
