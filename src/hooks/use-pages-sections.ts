import { useQuery } from "@tanstack/react-query";

export type PageSection = {
  isEnabled: unknown;
  key: string;
  label: string;
  order: number;
};

export type PageWithSections = {
  slug: string;
  title: string;
  PageSection: PageSection[];
};


const fetchPagesSections = async (): Promise<PageWithSections[]> => {
  const res = await fetch("/api/pages-sections", {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch pages and sections");
  }

  return res.json();
};


export function usePagesSections() {
  return useQuery<PageWithSections[]>({
    queryKey: ["pages-sections"],
    queryFn: fetchPagesSections,
  });
}
