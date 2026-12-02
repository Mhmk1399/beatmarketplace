import type { Metadata } from "next";
import { PublicShell } from "@/components/public/PublicShell";
import { NeumorphicLink } from "@/components/ui/neumorphic/Button";
import { ArrowRightIcon, MusicNoteIcon } from "@/components/ui/icons";
import { BlogCard } from "@/components/blog/BlogCard";
import styles from "@/components/blog/blog.module.css";
import { blogCanonical } from "@/lib/blog/content";
import { getPublishedBlogs } from "@/lib/blog/public-data";

export const dynamic = "force-dynamic";
export function generateMetadata(): Metadata {
  return { title: "مجله بیت‌مارکت", description: "راهنمای ساخت موسیقی، انتخاب بیت و شناخت مجوزها؛ برای هنرمندان و تهیه‌کنندگان مستقل.", alternates: { canonical: blogCanonical() }, openGraph: { type: "website", title: "مجله بیت‌مارکت", description: "ایده‌هایی برای انتشار بعدی شما؛ راهنمای تولید موسیقی، انتخاب بیت و مجوزها.", url: blogCanonical() } };
}
export default async function BlogPage() {
  const blogs = await getPublishedBlogs();
  return <PublicShell><div className={styles.journal} dir="rtl" lang="fa">
    <header className={styles.journalHeading}><div><p className={styles.eyebrow}>مجله بیت‌مارکت</p><h1>پشت هر صدا، یک ایده است.</h1><p>درباره ساخت موسیقی، انتخاب بیت و قدم بعدی در مسیر انتشار.</p></div><div className={styles.editorialMark} aria-hidden="true"><MusicNoteIcon /><span>بساز.<br />پرداخت کن.<br />منتشر کن.</span></div></header>
    <div className={styles.sectionLabel}><span>یادداشت‌هایی برای مسیر موسیقی شما</span><span>برای هنرمندان و تهیه‌کنندگان مستقل</span></div>
    {blogs.length ? <><BlogCard blog={blogs[0]} featured />{blogs.length > 1 && <section className={styles.moreStories} aria-labelledby="more-stories"><div className={styles.sectionLabel}><h2 id="more-stories">مقاله‌های بیشتر</h2><span>ایده‌های تازه، مسیرهای تازه</span></div><div className={styles.cardGrid}>{blogs.slice(1).map(blog => <BlogCard key={blog._id.toString()} blog={blog} />)}</div></section>}</> : <section className={styles.emptyState}><span className={styles.emptyIcon}><MusicNoteIcon /></span><p className={styles.eyebrow}>اولین یادداشت در راه است</p><h2>اینجا از پشت صحنه<br />موسیقی می‌نویسیم.</h2><p>به‌زودی راهنماهای انتخاب بیت، روند خلق موسیقی و شناخت مجوزها را اینجا می‌خوانید.</p><NeumorphicLink href="/marketplace" variant="accent">صدای بعدی‌ات را پیدا کن<ArrowRightIcon className="size-4" /></NeumorphicLink><span className={styles.emptyNote}>تا آن زمان، موسیقی آماده شنیدن است.</span></section>}
    <aside className={styles.marketplaceCta}><div><p className={styles.eyebrow}>از ایده تا یک قطعه تازه</p><h2>بیت مناسبِ ایده‌ات را پیدا کن.</h2><p>بیت‌های تازه را بشنو و صدایی را پیدا کن که به پروژه‌ات جان می‌دهد.</p></div><NeumorphicLink href="/marketplace">کاوش بیت‌ها<ArrowRightIcon className="size-4" /></NeumorphicLink></aside>
  </div></PublicShell>;
}
