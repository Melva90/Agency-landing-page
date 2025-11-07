// src/hooks/use-create-contact.ts
import { useCallback, useState } from "react";
import axios, { AxiosResponse } from "axios";

export type CreateContactInput = {
  name: string;
  telegramOrWhatsapp: string;
  email: string;
  message: string;
};

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/$/, "");
const API_URL = API_BASE ? `${API_BASE}/api/contact` : "/api/contact";

function isJsonContentType(ct: string | null) {
  return !!ct && ct.toLowerCase().includes("application/json");
}

export function useCreateContact() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const createContact = useCallback(async (payload: CreateContactInput) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res: AxiosResponse = await axios.post(API_URL, payload, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        withCredentials: false, // set true if backend requires cookies
        timeout: 10000,
        validateStatus: () => true,
      });

      const ct = res.headers["content-type"] || "";

      if (!isJsonContentType(ct)) {
        throw new Error(`Unexpected response content-type: ${ct}`);
      }

      if (!(res.status >= 200 && res.status < 300)) {
        const msg = res.data?.error || res.data?.message || JSON.stringify(res.data);
        throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
      }

      // res.data expected: { message: "...", contact: { ... } }
      const body = res.data;

      // Dispatch a global event so any listening component (table) can refresh
      try {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("contact:created", { detail: body.contact }));
        }
      } catch (evErr) {
        // non-fatal — still return success
        console.warn("Failed to dispatch contact:created event", evErr);
      }

      setSuccess(true);
      return body;
    } catch (err: any) {
      const msg = err?.message || "Unknown error";
      setError(msg);
      console.error("[useCreateContact] error:", msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setSuccess(false);
  }, []);

  return { createContact, loading, error, success, reset } as const;
}
