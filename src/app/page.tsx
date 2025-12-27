"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import HomeView from "@/views/home-view";
import { usePagesSections } from "@/hooks/use-pages-sections";

export default function HomePage() {
  const router = useRouter();
  const { data, isLoading, error } = usePagesSections();

  useEffect(() => {
    if (!isLoading && !error) {
      const homePage = data?.find((p) => p.slug === "home");

      if (!homePage) {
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

  const homePage = data?.find((p) => p.slug === "home");
  if (!homePage) {
    return null;
  }

  return <HomeView />;
}
