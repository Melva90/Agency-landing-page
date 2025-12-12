export function adminImageUrl(filename?: string | null) {
  if (!filename) return "";

  const base =
    (process.env.NEXT_PUBLIC_API_BASE ||
      process.env.NEXT_PUBLIC_ADMIN_BASE ||
      "")
      .replace(/\/$/, "");

  if (!base) {
    console.warn("adminImageUrl: missing NEXT_PUBLIC_API_BASE / NEXT_PUBLIC_ADMIN_BASE");
    return `/api/uploads?file=${filename}`;
  }
  
  return `${base}/api/uploads?file=${filename}`;
}
