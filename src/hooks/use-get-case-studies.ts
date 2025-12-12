import { useEffect, useState } from "react";

export type CaseStudy = {
  id: number;
  title: string;
  overview?: string | null;
  content?: string | null;
  thumbnail?: string | null; 
  CaseStudyService?: { id: number; name: string }[];
  CaseStudyTeamMember?: { id: number; name: string; role: string; image?: string | null }[];
  createdAt: string;
};

export async function getCaseStudyById(id: number) {
  const base = process.env.NEXT_PUBLIC_ADMIN_BASE?.replace(/\/$/, "") ?? "";
  const res = await fetch(`${base}/api/case-study/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) return null;

  const json = await res.json();
  return json.data;
}

export function useGetCaseStudies() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_ADMIN_BASE?.replace(/\/$/, "") ?? "";

    async function fetchCaseStudies() {
      try {
        const res = await fetch(`${base}/api/case-study`, {
          method: "GET",
        });
        if (!res.ok) throw new Error("Failed to fetch case studies");
        const json = await res.json();
        setCaseStudies(json.data);
      } catch (err: any) {
        setError(err.message ?? "Failed to load");
      } finally {
        setLoading(false);
      }
    }

    fetchCaseStudies();
  }, []);

  return { caseStudies, loading, error };
}
