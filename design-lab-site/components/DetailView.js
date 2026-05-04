"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getBrandFontClass } from "@/lib/fonts";
import DesignPreview from "@/components/DesignPreview";
import MarkdownPanel from "@/components/MarkdownPanel";
import TokenSwatches from "@/components/TokenSwatches";
import MoreDesigns from "@/components/MoreDesigns";
import ResourceFiles from "@/components/ResourceFiles";

export default function DetailView({ entry, markdownHtml, moreDesigns, resources }) {
  const { tokens } = entry;
  const fontClass = getBrandFontClass(tokens.fontFamily);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${fontClass} min-h-screen`}
      style={{ background: tokens.bg, color: tokens.text }}
    >
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-10 px-4 py-8 md:px-8">
        <header className="space-y-4">
          <Link href="/" className="inline-flex text-sm font-semibold" style={{ color: tokens.accent }}>
            ← Back to Directory
          </Link>
          <h1 className="text-5xl font-semibold">{entry.name}</h1>
          <p className="max-w-3xl text-lg" style={{ color: tokens.muted }}>
            {entry.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em]"
              style={{ background: tokens.accent, color: tokens.accentFg }}
            >
              {entry.category}
            </span>
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-3 py-1 text-xs uppercase tracking-[0.08em]"
                style={{ borderColor: tokens.border, color: tokens.text }}
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <DesignPreview entry={entry} />

        <section className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <MarkdownPanel entry={entry} markdownHtml={markdownHtml} />
          <TokenSwatches entry={entry} />
        </section>

        <ResourceFiles entry={entry} resources={resources} />

        <MoreDesigns items={moreDesigns} entry={entry} />
      </div>
    </motion.main>
  );
}
