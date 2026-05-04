"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { copyToClipboard, downloadMarkdown } from "@/lib/utils";

export default function MarkdownPanel({ entry, markdownHtml }) {
  const { tokens, markdownContent } = entry;
  const [copied, setCopied] = useState(false);
  const [copyFlash, setCopyFlash] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(markdownContent);
    setCopied(true);
    setCopyFlash(true);
    setTimeout(() => setCopyFlash(false), 200);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    setDownloading(true);
    downloadMarkdown(markdownContent);
    setTimeout(() => setDownloading(false), 800);
  };

  return (
    <section
      className="overflow-hidden border"
      style={{ borderColor: tokens.border, borderRadius: tokens.borderRadius, background: tokens.surface }}
    >
      <div
        className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur"
        style={{ borderColor: tokens.border, background: `${tokens.surface}EB` }}
      >
        <h3 className="text-sm font-semibold tracking-[0.08em]" style={{ color: tokens.text }}>
          DESIGN.md
        </h3>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="rounded-md border px-3 py-2 text-xs font-semibold"
            style={{
              borderColor: tokens.border,
              background: copyFlash ? tokens.accent : "transparent",
              color: copyFlash ? tokens.accentFg : tokens.text
            }}
          >
            {copied ? "✓ Copied!" : "📋 Copy Markdown"}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="rounded-md border px-3 py-2 text-xs font-semibold"
            style={{ borderColor: tokens.border, color: tokens.text }}
          >
            {downloading ? "Downloading..." : "Download .md"}
          </motion.button>
        </div>
      </div>

      <div className="max-h-[600px] overflow-y-auto p-4">
        <div dangerouslySetInnerHTML={{ __html: markdownHtml }} />
      </div>
    </section>
  );
}
