"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { copyToClipboard, downloadMarkdown } from "@/lib/utils";

export default function ResourceFiles({ entry, resources = [] }) {
  const [copied, setCopied] = useState("");
  const { tokens, styleCategory, categoryDir } = entry;

  if (!resources.length) {
    return null;
  }

  return (
    <section
      className="min-w-0 rounded-2xl border p-4"
      style={{ borderColor: tokens.border, background: tokens.surface, borderRadius: tokens.borderRadius }}
    >
      <div className="mb-3 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
        <h3 className="text-lg font-semibold" style={{ color: tokens.text }}>
          Resources · {styleCategory}
        </h3>
        <span className="text-xs" style={{ color: tokens.muted }}>
          {resources.length} markdown files
        </span>
      </div>

      <div className="max-h-[360px] space-y-2 overflow-y-auto pr-1">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="min-w-0 rounded-xl border p-3"
            style={{ borderColor: tokens.border, background: tokens.surfaceAlt, borderRadius: tokens.borderRadius }}
          >
            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold" style={{ color: tokens.text }}>
                  {resource.designName}
                </p>
                <p className="overflow-hidden text-ellipsis whitespace-nowrap text-xs sm:whitespace-normal sm:break-all" style={{ color: tokens.muted }}>
                  /design-mds/{categoryDir}/{resource.relativePath}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="rounded-md border px-2 py-1 text-xs cursor-pointer"
                  style={{ borderColor: tokens.border, color: tokens.text }}
                  onClick={async () => {
                    await copyToClipboard(resource.content);
                    setCopied(resource.id);
                    setTimeout(() => setCopied(""), 1000);
                  }}
                >
                  {copied === resource.id ? "Copied" : "Copy"}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="rounded-md border px-2 py-1 text-xs cursor-pointer"
                  style={{ borderColor: tokens.border, color: tokens.text }}
                  onClick={() => downloadMarkdown(resource.content, `${resource.designName}.md`)}
                >
                  Download
                </motion.button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
