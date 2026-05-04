"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { copyToClipboard } from "@/lib/utils";

const colorKeys = ["bg", "surface", "surfaceAlt", "accent", "text", "muted", "border"];

export default function TokenSwatches({ entry }) {
  const { tokens } = entry;
  const [copiedHex, setCopiedHex] = useState("");

  const copyHex = async (value) => {
    await copyToClipboard(value);
    setCopiedHex(value);
    setTimeout(() => setCopiedHex(""), 1300);
  };

  return (
    <aside
      className="sticky top-20 h-fit border p-4"
      style={{ borderColor: tokens.border, background: tokens.surface, borderRadius: tokens.borderRadius }}
    >
      <h3 className="text-base font-semibold" style={{ color: tokens.text }}>
        Color Tokens
      </h3>
      <div className="my-3 h-px" style={{ background: tokens.border }} />
      <div className="space-y-2">
        {colorKeys.map((key) => (
          <div key={key} className="relative flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border cursor-pointer" style={{ background: tokens[key], borderColor: tokens.border }} />
              <motion.button className="cursor-pointer" whileTap={{ scale: 0.95 }} onClick={() => copyHex(tokens[key])} style={{ color: tokens.text }}>
                {tokens[key]}
              </motion.button>
            </div>
            <span style={{ color: tokens.muted }}>{key}</span>
            {copiedHex === tokens[key] && (
              <span
                className="absolute -top-7 right-0 rounded px-2 py-1 text-[11px]"
                style={{ background: tokens.accent, color: tokens.accentFg }}
              >
                Copied {tokens[key]}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="my-4 h-px" style={{ background: tokens.border }} />
      <h4 className="text-sm font-semibold" style={{ color: tokens.text }}>
        Typography
      </h4>
      <p className="mt-2 text-sm" style={{ color: tokens.muted }}>
        Font: {tokens.fontFamily}
      </p>
      <p className="text-sm" style={{ color: tokens.muted }}>
        Radius: {tokens.borderRadius}
      </p>
      <p className="text-sm" style={{ color: tokens.muted }}>
        Shadow: {tokens.shadow}
      </p>

      <div className="my-4 h-px" style={{ background: tokens.border }} />
      <h4 className="text-sm font-semibold" style={{ color: tokens.text }}>
        Tags
      </h4>
      <div className="mt-2 flex flex-wrap gap-2">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border px-2 py-1 text-xs uppercase"
            style={{ borderColor: tokens.border, color: tokens.text, background: tokens.surfaceAlt }}
          >
            {tag}
          </span>
        ))}
      </div>
    </aside>
  );
}
