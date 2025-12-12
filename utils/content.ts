export function extractBodyHtml(html?: string | null) {
  if (!html) return "";
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (m && m[1]) return m[1];

  return html;
}

export function htmlToSnippet(html?: string | null, max = 220) {
  const body = extractBodyHtml(html);
  const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return "";
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
}
