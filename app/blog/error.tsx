"use client";
import { PublicShell } from "@/components/public/PublicShell";
import { NeumorphicButton, NeumorphicLink } from "@/components/ui/neumorphic/Button";
import styles from "@/components/blog/blog.module.css";

export default function BlogError({ retry }: { retry: () => void }) {
  return <PublicShell><div className={styles.journal}><section className={styles.emptyState}><p className={styles.eyebrow}>A BRIEF INTERRUPTION</p><h1 className="mt-4 mb-5 text-3xl font-semibold tracking-tight">The journal couldn’t load.</h1><p>Your music is still here. Try the journal again, or head back to the beats.</p><div className="flex flex-wrap justify-center gap-3"><NeumorphicButton variant="accent" onClick={retry}>Try again</NeumorphicButton><NeumorphicLink href="/marketplace">Explore beats</NeumorphicLink></div></section></div></PublicShell>;
}
