import { PublicShell } from "@/components/public/PublicShell";
import styles from "@/components/blog/blog.module.css";

export default function BlogLoading() {
  return <PublicShell><div className={styles.journal} role="status" aria-live="polite"><p className={styles.eyebrow}>BEATMARKETPLACE / THE JOURNAL</p><p className="mt-5 text-lg text-secondary">Opening the journal…</p><div className="neo-inset mt-8 h-64 rounded-[var(--radius-card)]" aria-hidden="true" /></div></PublicShell>;
}
