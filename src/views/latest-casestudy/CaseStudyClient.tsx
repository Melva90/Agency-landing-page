"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import HeroSection from "./hero-section";
import CaseStudyContent from "./casestudy-content";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { getCaseStudyById } from "@/hooks/use-get-case-studies";
import { adminImageUrl } from "../../../utils/image";
import { extractBodyHtml } from "../../../utils/content";

export default function CaseStudyClient() {
  const params = useSearchParams();
  const router = useRouter();
  const idParam = params.get("id");

  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(!!idParam);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!idParam) {
      router.push("/404");
      return;
    }

    const id = Number(idParam);
    if (Number.isNaN(id)) {
      router.push("/404");
      return;
    }

    let mounted = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getCaseStudyById(id);
        const cs = res && typeof res === "object" && "data" in res ? res.data : res;

        if (!cs) {
          if (mounted) router.push("/404");
          return;
        }
        const rawThumbnail = cs?.thumbnail ?? null;
        const built = rawThumbnail ? adminImageUrl(String(rawThumbnail)) : "";
        if (rawThumbnail && !built) {
          console.warn(
            `casestudy-client: thumbnail present in DB but adminImageUrl returned empty. thumbnail: ${rawThumbnail}`
          );
        }

        const _thumbnailUrl = built || null;

        const contentBody = extractBodyHtml(cs?.content ?? "");

        if (mounted) setData({ ...cs, _thumbnailUrl, contentBody });
      } catch (err: any) {
        console.error("Failed to load case study:", err);
        if (mounted) setError("Failed to load case study");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [idParam, router]);

  if (loading) return <div className="py-24 text-center">Loading case study…</div>;
  if (error) return <div className="py-24 text-center text-red-500">{error}</div>;
  if (!data) return null;

  return (
    <>
      <HeroSection image={data._thumbnailUrl ?? null} title={data.title ?? "Case Study"} />
      <MaxWidthWrapper>
        <CaseStudyContent data={data} />
      </MaxWidthWrapper>
    </>
  );
}
