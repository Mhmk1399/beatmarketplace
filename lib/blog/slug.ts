/** Page and metadata params may arrive encoded or decoded. Decode a single path segment once. */
export function normalizedBlogSlug(value: string): string | null {
  if (typeof value !== "string" || value.length > 1440) return null;
  let slug: string;
  try {slug = decodeURIComponent(value).normalize("NFC");} catch {return null;}
  // Combining marks and Persian half spaces are valid inside human-readable slugs.
  return /^[\p{L}\p{N}][\p{L}\p{N}\p{M}\u200c-]{0,119}$/u.test(slug) ? slug : null;
}
