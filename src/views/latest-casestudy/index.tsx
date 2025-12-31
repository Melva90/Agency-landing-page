"use client";

import CaseStudyClient from "./CaseStudyClient";
import { usePagesSections } from "@/hooks/use-pages-sections";

export default function Page() {
  const { isLoading, error } = usePagesSections();

  /* -------------------- LOADING -------------------- */
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-900">
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span className="w-5 h-5 rounded-full border-2 border-gray-500 border-t-white animate-spin" />
          Loading content…
        </div>
      </div>
    );
  }

  /* -------------------- ERROR -------------------- */
  if (error) return null;

  /* -------------------- RENDER -------------------- */
  return (
    <main className="bg-white text-black">
      <CaseStudyClient />
    </main>
  );
}
