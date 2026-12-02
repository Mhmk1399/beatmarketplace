import type { PublishedBlog } from "@/lib/blog/public-data";

export function articleTitle(blog: PublishedBlog): string {
  return blog.seo.seoTitle?.trim() || blog.content.topic?.trim() || "از مجله بیت‌مارکت";
}
export function articleDate(blog: PublishedBlog): { iso: string; label: string } | null {
  const source = blog.seo.publishDate || blog.createdAt;
  if (!source) return null;
  const date = new Date(source);
  if (!Number.isFinite(date.getTime())) return null;
  return { iso: date.toISOString(), label: new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Tehran" }).format(date) };
}
export function readingMinutes(blog: PublishedBlog): number {
  if (blog.readingTime && Number.isFinite(blog.readingTime)) return Math.max(1, Math.ceil(blog.readingTime));
  const words = blog.wordCount || (blog.content.compiledHtml || "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
export function articleAuthor(blog: PublishedBlog): string {
  return blog.seo.author?.trim() || "تحریریه بیت‌مارکت";
}

export function readingTimeLabel(blog: PublishedBlog): string {
  return new Intl.NumberFormat("fa-IR").format(readingMinutes(blog)) + " دقیقه مطالعه";
}
