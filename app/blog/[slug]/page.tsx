import type { Metadata } from "next";
import { load } from "cheerio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/public/PublicShell";
import { NeumorphicLink } from "@/components/ui/neumorphic/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { articleAuthor, articleDate, articleTitle, readingTimeLabel } from "@/components/blog/presentation";
import styles from "@/components/blog/blog.module.css";
import { blogCanonical, blogImageSource, blogOrigin, renderPublishedBlogHtml } from "@/lib/blog/content";
import { getPublishedBlog } from "@/lib/blog/public-data";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPublishedBlog(slug);
  if (!blog) return { title: "مقاله پیدا نشد", robots: { index: false, follow: false } };
  const title = articleTitle(blog), date = articleDate(blog), cover = blogImageSource(blog.media?.featuredImage || "");
  const image = cover ? new URL(cover, blogOrigin()).href : undefined;
  return { title, description: blog.seo.seoDescription, alternates: { canonical: blogCanonical(blog.slug) }, openGraph: { type: "article", title, description: blog.seo.seoDescription, url: blogCanonical(blog.slug), authors: [articleAuthor(blog)], publishedTime: date?.iso, ...(image ? { images: [{ url: image, alt: title }] } : {}) }, twitter: { card: image ? "summary_large_image" : "summary", title, description: blog.seo.seoDescription, ...(image ? { images: [image] } : {}) } };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const blog = await getPublishedBlog(slug);
  if (!blog) notFound();
  const title = articleTitle(blog), date = articleDate(blog), author = articleAuthor(blog), canonical = blogCanonical(blog.slug);
  const html = renderPublishedBlogHtml(blog.content.compiledHtml || "");
  const cover = blogImageSource(blog.media?.featuredImage || "");
  const coverEntry = blog.media?.mediaLibrary?.find(image => image.url === blog.media?.featuredImage);
  const $ = load(html, {}, false);
  const headings = $("h2[id],h3[id]").toArray().map(element => ({ id: $(element).attr("id")!, level: Number(element.tagName.slice(1)), text: $(element).text() })).filter(heading => heading.text.trim());
  const modified = blog.updatedAt ? new Date(blog.updatedAt) : null;
  const schema = [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description: blog.seo.seoDescription, mainEntityOfPage: canonical, url: canonical, author: { "@type": "Person", name: author }, publisher: { "@type": "Organization", name: "BeatMarketplace", url: blogOrigin() }, ...(date ? { datePublished: date.iso } : {}), ...(modified && Number.isFinite(modified.getTime()) ? { dateModified: modified.toISOString() } : {}), ...(cover ? { image: new URL(cover, blogOrigin()).href } : {}), ...(blog.wordCount ? { wordCount: blog.wordCount } : {}) }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "خانه", item: blogOrigin() }, { "@type": "ListItem", position: 2, name: "مجله بیت‌مارکت", item: blogCanonical() }, { "@type": "ListItem", position: 3, name: title, item: canonical }] }];
  return <PublicShell><article className={styles.reader} dir="rtl" lang="fa">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <nav aria-label="مسیر صفحه" className={styles.breadcrumb}><Link href="/blog">مجله بیت‌مارکت</Link><span aria-hidden="true">/</span><span>مقاله</span></nav>
    <header className={styles.articleHeading}><p className={styles.eyebrow}>{blog.seo.tags?.[0] || "مجله بیت‌مارکت"}</p><h1>{title}</h1>{blog.seo.seoDescription && <p className={styles.articleSummary}>{blog.seo.seoDescription}</p>}<div className={styles.byline}><span className={styles.authorAvatar} aria-hidden="true">B.</span><span><strong>{author}</strong><span>{date && <><time dateTime={date.iso}>{date.label}</time><span aria-hidden="true"> · </span></>}{readingTimeLabel(blog)}</span></span></div></header>
    {cover && <figure className={styles.cover}><Image src={cover} alt={coverEntry?.alt || title} width={1536} height={1024} unoptimized priority />{coverEntry?.caption && <figcaption>{coverEntry.caption}</figcaption>}</figure>}
    <div className={headings.length ? styles.readingLayout : styles.readingLayoutSolo}>
      {headings.length > 0 && <aside className={styles.toc}><nav aria-label="فهرست مطالب این مقاله"><p className={styles.eyebrow}>در این مقاله</p><h2>فهرست مطالب</h2><ol>{headings.map((heading, index) => <li key={heading.id + index} className={heading.level === 3 ? styles.tocNested : undefined}><a href={"#" + heading.id}>{heading.text}</a></li>)}</ol><Link href="/blog" className={styles.backToJournal}>بازگشت به مجله ←</Link></nav></aside>}
      <div><div className={styles.articleBody} dangerouslySetInnerHTML={{ __html: html }} /><footer className={styles.articleFooter}><p>به ساختن ادامه بده؛ صدای خودت را پیدا کن.</p>{!!blog.seo.tags?.length && <ul aria-label="موضوع‌های مقاله" className={styles.articleTags}>{blog.seo.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}<Link href="/blog" className={styles.readLink}>مقاله‌های بیشتر<ArrowRightIcon /></Link></footer></div>
    </div>
    <aside className={styles.marketplaceCta}><div><p className={styles.eyebrow}>ایده‌ها را به صدا تبدیل کن</p><h2>بیت مناسبِ قطعه بعدی‌ات را پیدا کن.</h2><p>صدای تازه و تهیه‌کنندگان مستقل؛ نقطه شروعی برای ساختن موسیقی خودت.</p></div><NeumorphicLink href="/marketplace" variant="accent">کاوش بیت‌ها<ArrowRightIcon className="size-4" /></NeumorphicLink></aside>
  </article></PublicShell>;
}
