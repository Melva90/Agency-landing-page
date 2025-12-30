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
      if (!homePage) router.replace("/404");
    }
  }, [data, isLoading, error, router]);

  // ✅ Proper in-page loader
  if (isLoading) {
  return (
    <div className="flex items-center justify-center min-h-[100vh] bg-neutral-900">
      <div className="flex items-center gap-3 text-sm text-gray-300">
        <span className="w-5 h-5 rounded-full border-2 border-gray-500 border-t-white animate-spin" />
        Loading content…
      </div>
    </div>
  );
}


  if (error) return null;

  const homePage = data?.find((p) => p.slug === "home");
  if (!homePage) return null;

  return <HomeView />;
}
