// src/hooks/use-create-enquiry.ts
import { useCallback, useState } from "react";
import axios, { AxiosResponse } from "axios";

export type EnquiryInput = {
  fullName: string;
  email: string;
  telegram: string;
  service: string;
  website?: string;
  project: string;
};

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/$/, "");
const API_URL = API_BASE ? `${API_BASE}/api/enquiry` : "/api/enquiry";

function isJsonContentType(ct: string | null) {
  return !!ct && ct.toLowerCase().includes("application/json");
}

export function useCreateEnquiry() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const createEnquiry = useCallback(async (payload: EnquiryInput) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const bodyString = JSON.stringify(payload);

    try {
      // 1) Primary attempt — axios POST with application/json (closest to curl)
      try {
        const res: AxiosResponse = await axios.post(API_URL, payload, {
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          withCredentials: false,
          timeout: 10000,
          validateStatus: () => true,
        });

        const ct = res.headers["content-type"] || "";
        if (isJsonContentType(ct)) {
          if (res.status >= 200 && res.status < 300) {
            const body = res.data;
            // dispatch created event
            try {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("enquiry:created", { detail: body.enquiry || body }));
              }
            } catch (evErr) {
              console.warn("Failed to dispatch enquiry:created", evErr);
            }
            setSuccess(true);
            return body;
          } else {
            const msg = res.data?.error || res.data?.message || JSON.stringify(res.data);
            throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
          }
        }
        // if not JSON, fallthrough to retry
        console.warn("[useCreateEnquiry] primary axios responded non-JSON, will retry with text/plain");
      } catch (firstErr: unknown) {
        console.warn("[useCreateEnquiry] primary axios failed:", firstErr instanceof Error ? firstErr.message : firstErr);
        // continue to fallback attempts
      }

      // 2) Retry with text/plain to avoid preflight (send JSON string)
      try {
        const res2: AxiosResponse = await axios.request({
          url: API_URL,
          method: "POST",
          data: bodyString,
          headers: { "Content-Type": "text/plain", Accept: "application/json" },
          withCredentials: false,
          timeout: 10000,
          validateStatus: () => true,
        });

        const ct2 = res2.headers["content-type"] || "";
        if (isJsonContentType(ct2)) {
          if (res2.status >= 200 && res2.status < 300) {
            const body = res2.data;
            try {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("enquiry:created", { detail: body.enquiry || body }));
              }
            } catch (evErr) {
              console.warn("Failed to dispatch enquiry:created", evErr);
            }
            setSuccess(true);
            return body;
          } else {
            const msg = res2.data?.error || res2.data?.message || JSON.stringify(res2.data);
            throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
          }
        }
        console.warn("[useCreateEnquiry] text/plain attempt returned non-JSON");
      } catch (secondErr: unknown) {
        console.warn("[useCreateEnquiry] text/plain axios attempt failed:", secondErr instanceof Error ? secondErr.message : secondErr);
      }

      // 3) Fallback: navigator.sendBeacon with application/json blob
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        try {
          const blob = new Blob([bodyString], { type: "application/json" });
          const ok = navigator.sendBeacon(API_URL, blob);
          console.info("[useCreateEnquiry] sendBeacon returned:", ok);
          if (ok) {
            // optimistic success — no server response available
            setSuccess(true);
            // try to notify table with minimal detail (we didn't get created id, so include payload)
            try {
              if (typeof window !== "undefined") {
                // include a timestamp so table can at least display
                window.dispatchEvent(new CustomEvent("enquiry:created", { detail: { ...payload, createdAt: new Date().toISOString() } }));
              }
            } catch (evErr) {
              console.warn("Failed to dispatch enquiry:created after beacon", evErr);
            }
            return { ok: true, fallback: "beacon" };
          } else {
            console.warn("[useCreateEnquiry] sendBeacon returned false");
          }
        } catch (beaconErr) {
          console.error("[useCreateEnquiry] sendBeacon threw:", beaconErr);
        }
      } else {
        console.warn("[useCreateEnquiry] navigator.sendBeacon not available");
      }

      throw new Error("All client-side attempts failed (axios + sendBeacon).");
    } catch (err: any) {
      const msg = err?.message || "Unknown error";
      setError(msg);
      console.error("[useCreateEnquiry] final error:", msg);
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

  return { createEnquiry, loading, error, success, reset } as const;
}
