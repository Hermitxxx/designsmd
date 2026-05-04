"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import CardMockup from "@/components/CardMockup";
import { getBrandFontClass } from "@/lib/fonts";

export default function DesignCard({ entry, index = 0, compact = false }) {
  const fontClass = getBrandFontClass(entry.tokens.fontFamily);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, transition: { delay: index * 0.03 } }}
      exit={{ opacity: 0, y: 10 }}
      whileHover={{
        scale: 1.015,
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        transition: { duration: 0.18, ease: "easeOut" }
      }}
      className={compact ? "list-none min-w-[250px] sm:min-w-[280px]" : "list-none"}
    >
      <Link
        href={`/design/${entry.slug}`}
        className={`${fontClass} block h-full overflow-hidden border p-3 sm:p-3.5`}
        style={{
          borderColor: entry.tokens.border,
          background: entry.tokens.bg,
          borderRadius: entry.tokens.borderRadius,
          color: entry.tokens.text,
          boxShadow: entry.tokens.shadow
        }}
      >
        <div className={compact ? "h-[170px] sm:h-[192px]" : "h-[186px] sm:h-[214px]"}>
          <CardMockup entry={entry} />
        </div>

        <div className="my-2 h-px sm:my-3" style={{ background: entry.tokens.border }} />

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] leading-tight font-semibold sm:text-[19px]">{entry.name}</h3>
          <span
            className="rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em]"
            style={{
              background: entry.tokens.accent,
              color: entry.tokens.accentFg || "#111111"
            }}
          >
            {entry.styleCategory || entry.category}
          </span>
        </div>

        <p className="mt-1 overflow-hidden text-[11px] whitespace-nowrap text-ellipsis sm:text-xs" style={{ color: entry.tokens.muted }}>
          {entry.tagline}
        </p>

        <div className="mt-2 flex items-center justify-between sm:hidden">
          <span
            className="rounded-full border px-2 py-1 text-[9px] uppercase tracking-[0.08em]"
            style={{
              borderColor: entry.tokens.border,
              background: entry.tokens.surfaceAlt,
              color: entry.tokens.text
            }}
          >
            {entry.tags[0]}
          </span>
          <div className="flex gap-1.5">
            {[entry.tokens.accent, entry.tokens.surfaceAlt].map((color, colorIndex) => (
              <span key={`${color}-meta-${colorIndex}`} className="h-2 w-2 rounded-full" style={{ background: color }} />
            ))}
          </div>
        </div>

        <div className="mt-1 hidden sm:mt-2 sm:block">
          <span
            className="rounded-full border px-2 py-1 text-[9px] uppercase tracking-[0.08em]"
            style={{
              borderColor: entry.tokens.border,
              background: entry.tokens.surfaceAlt,
              color: entry.tokens.text
            }}
          >
            {entry.tags[0]}
          </span>
        </div>
      </Link>
    </motion.li>
  );
}
