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
    return <div>Loading...</div>;
  }

  if (error) {
    return null;
  }

  const contactPage = data?.find((p) => p.slug === "contact-us");
  if (!contactPage) {
    return null;
  }

  return <ContactUs />;
}
