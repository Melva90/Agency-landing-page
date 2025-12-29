"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AboutUs from "@/views/about-us";
import { usePagesSections } from "@/hooks/use-pages-sections";

export default function AboutPage() {
  const router = useRouter();
  const { data, isLoading, error } = usePagesSections();

  useEffect(() => {
    if (!isLoading && !error) {
      const aboutPage = data?.find((p) => p.slug === "about-us");

      if (!aboutPage) {
        router.replace("/404");
      }
    }
  }, [data, isLoading, error, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return null;
  }

  const aboutPage = data?.find((p) => p.slug === "about-us");
  if (!aboutPage) {
    return null;
  }

  return <AboutUs />;
}
