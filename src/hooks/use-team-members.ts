import { useEffect, useState } from "react";

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string | null;
  order?: number | null;
  createdAt: string;
  updatedAt?: string | null;
  deletedAt: string | null;
};

export default function useTeamMembers() {
  const [data, setData] = useState<TeamMember[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_ADMIN_BASE?.replace(/\/$/, "") ?? "";

    async function fetchMembers() {
      try {
        const res = await fetch(`${base}/api/team-members`);
        if (!res.ok) throw new Error("Failed to fetch team members");
        const json = await res.json();
        setData(json.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, []);

  return { data, loading, error };
}
