import { useEffect, useState } from "react";

export type PartnerLogo = {
  id: number;
  image: string;
  altText: string;
  position: number | null;
  createdAt: string;
  deletedAt: string | null;
};

export default function usePartnersLogo() {
  const [data, setData] = useState<PartnerLogo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLogos() {
      try {
        const res = await fetch("/api/partners-logo");
        if (!res.ok) throw new Error("Failed to fetch partner logos");

        const json = await res.json();
        setData(json.data ?? []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLogos();
  }, []);

  return { data, loading, error };
}
