"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Enquiry from "@/views/enquiry";
import { usePagesSections } from "@/hooks/use-pages-sections";

export default function EnquiryPage() {
  const router = useRouter();
  const { data, isLoading, error } = usePagesSections();

  useEffect(() => {
    if (!isLoading && !error) {
      const enquiryPage = data?.find((p) => p.slug === "enquiry");

      if (!enquiryPage) {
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

  const enquiryPage = data?.find((p) => p.slug === "enquiry");
  if (!enquiryPage) return null;

  return <Enquiry />;
}
