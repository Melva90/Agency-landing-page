export function adminImageUrl(image?: string | null) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  const base =
    process.env.NEXT_PUBLIC_ADMIN_BASE?.replace(/\/$/, "") ||
    "";

  return `${base}/${image.replace(/^\/+/, "")}`;
}
