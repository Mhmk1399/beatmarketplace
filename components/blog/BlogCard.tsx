import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, MusicNoteIcon } from "@/components/ui/icons";
import { blogImageSource } from "@/lib/blog/content";
import type { PublishedBlog } from "@/lib/blog/public-data";
import { articleAuthor, articleDate, articleTitle, readingTimeLabel } from "./presentation";
import styles from "./blog.module.css";

export function BlogCard({ blog, featured = false }: { blog: PublishedBlog; featured?: boolean }) {
  const title = articleTitle(blog);
  const date = articleDate(blog);
  const cover = blogImageSource(blog.media?.featuredImage || "");
  const alt = blog.media?.mediaLibrary?.find(image => image.url === blog.media?.featuredImage)?.alt || title;
  return <article className={featured ? styles.featured : styles.card} dir="rtl" lang="fa">
    <Link href={"/blog/" + encodeURIComponent(blog.slug)} className={styles.cardArtwork} tabIndex={-1} aria-hidden="true">
      {cover ? <Image src={cover} alt={alt} width={1536} height={1024} unoptimized priority={featured} /> : <div className={styles.artworkFallback}><MusicNoteIcon /><span>مجله بیت‌مارکت</span></div>}
    </Link>
    <div className={styles.cardCopy}>
      <div className={styles.cardMeta}><span>{blog.seo.tags?.[0] || "مجله موسیقی"}</span><span>{readingTimeLabel(blog)}</span></div>
      <h2 dir="auto"><Link href={"/blog/" + encodeURIComponent(blog.slug)}>{title}</Link></h2>
      {blog.seo.seoDescription && <p dir="auto">{blog.seo.seoDescription}</p>}
      <div className={styles.cardFoot}><span>{articleAuthor(blog)}{date && <time dateTime={date.iso}>{date.label}</time>}</span><Link href={"/blog/" + encodeURIComponent(blog.slug)} className={styles.readLink} aria-label={"مطالعه مقاله: " + title}><span>مطالعه مقاله</span><ArrowRightIcon /></Link></div>
    </div>
  </article>;
}
