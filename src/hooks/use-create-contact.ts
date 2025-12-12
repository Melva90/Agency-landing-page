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

const USE_CREDENTIALS = (process.env.NEXT_PUBLIC_API_USE_CREDENTIALS || "false") === "true";

function isJsonContentType(ct: string | null | undefined) {
  return !!ct && ct.toLowerCase().includes("application/json");
}

function sendBeaconFallback(url: string, payload: CreateContactInput) {
  try {
    if (typeof navigator === "undefined" || typeof navigator.sendBeacon !== "function") return false;

    const fd = new FormData();
    fd.append("payload", JSON.stringify(payload));

    return navigator.sendBeacon(url, fd);
  } catch (err) {
    console.warn("sendBeacon fallback failed:", err);
    return false;
  }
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
        withCredentials: USE_CREDENTIALS,
        timeout: 10000,
        validateStatus: () => true,
      });

      const ctHeader = (res.headers && (res.headers["content-type"] || res.headers["Content-Type"])) || "";

      const body = res.data;

      const contentLooksJson = isJsonContentType(ctHeader) || (body && typeof body === "object");

      if (!contentLooksJson) {
        if (res.status >= 200 && res.status < 300) {
          return { data: res.data };
        }
        throw new Error(`Unexpected response content-type: ${ctHeader || "unknown"}`);
      }

      if (!(res.status >= 200 && res.status < 300)) {
        const msg =
          (body && (body.error || body.message || body.title)) ||
          JSON.stringify(body) ||
          `HTTP ${res.status}`;
        throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
      }

      try {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("contact:created", { detail: body.contact ?? body }));
        }
      } catch (evErr) {
        console.warn("Failed to dispatch contact:created event", evErr);
      }

      setSuccess(true);
      return body;
    } catch (err: any) {
      if (err?.isAxiosError) {
        const axiosErr = err;
        if (axiosErr.response) {
          const r = axiosErr.response;
          const body = r.data;
          const serverMsg = body && (body.error || body.message || JSON.stringify(body));
          const msg = serverMsg || `Server responded with status ${r.status}`;
          setError(msg);
          console.error("[useCreateContact] server error:", msg);
          throw new Error(msg);
        } else if (axiosErr.request) {
          console.error("[useCreateContact] network/no-response error:", axiosErr.message);

          const beaconOk = sendBeaconFallback(API_URL, payload);
          if (beaconOk) {
            const fallbackMsg = "Sent via beacon fallback";
            setSuccess(true);
            return { fallback: "beacon", message: fallbackMsg };
          }

          const netMsg = "Network error — request made but no response. Check server/CORS/network.";
          setError(netMsg);
          throw new Error(netMsg);
        } else {
          const msg = axiosErr.message || "Axios request setup error";
          setError(msg);
          console.error("[useCreateContact] axios setup error:", msg);
          throw new Error(msg);
        }
      }

      const genericMsg = err?.message ?? "Unknown error";
      setError(genericMsg);
      console.error("[useCreateContact] error:", genericMsg);
      const beaconTried = sendBeaconFallback(API_URL, payload);
      if (beaconTried) {
        setSuccess(true);
        return { fallback: "beacon", message: "Sent via beacon fallback" };
      }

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
