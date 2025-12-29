"use client";

import { Suspense, useEffect } from "react";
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
    return <div>Loading...</div>;
  }

  if (error) {
    return null;
  }
  const enquiryPage = data?.find((p) => p.slug === "enquiry");
  if (!enquiryPage) {
    return null;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Enquiry />
    </Suspense>
  );
}
