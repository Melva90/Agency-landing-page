"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ContactUs from "@/views/contact-us/hero-section";
import { usePagesSections } from "@/hooks/use-pages-sections";

export default function ContactPage() {
  const router = useRouter();
  const { data, isLoading, error } = usePagesSections();

  useEffect(() => {
    if (!isLoading && !error) {
      const contactPage = data?.find((p) => p.slug === "contact-us");

      if (!contactPage) {
        router.replace("/404");
      }
    }
  }, [data, isLoading, error, router]);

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

  if (error) return null;

  const contactPage = data?.find((p) => p.slug === "contact-us");
  if (!contactPage) return null;

  return <ContactUs />;
}
