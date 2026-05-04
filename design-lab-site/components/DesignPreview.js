"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { getBrandFontClass } from "@/lib/fonts";

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25, once: true });
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.35, delay }}
      className="rounded-2xl border"
    >
      {children}
    </motion.section>
  );
}

export default function DesignPreview({ entry }) {
  const { tokens, name, tagline } = entry;
  const fontClass = getBrandFontClass(tokens.fontFamily);

  return (
    <div className={`${fontClass} space-y-6`}>
      <Reveal>
        <div className="rounded-2xl border" style={{ borderColor: tokens.border, background: tokens.surface }}>
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4"
            style={{ borderColor: tokens.border }}
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: tokens.accent }} />
              <span className="font-semibold" style={{ color: tokens.text }}>
                {name}
              </span>
            </div>
            <div className="flex items-center gap-5 text-sm" style={{ color: tokens.muted }}>
              {["Features", "Docs", "Pricing", "Blog"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <button
              className="px-3 py-2 text-sm font-semibold"
              style={{
                borderRadius: tokens.borderRadius,
                background: tokens.accent,
                color: tokens.accentFg
              }}
            >
              Start now
            </button>
          </div>

          <div className="relative px-6 py-16 text-center">
            {tokens.gradientFrom && (
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${tokens.gradientFrom}44, ${tokens.gradientTo || tokens.gradientFrom}22)`
                }}
              />
            )}
            <p className="relative text-xs uppercase tracking-[0.16em]" style={{ color: tokens.accent }}>
              Real product preview
            </p>
            <h2 className="relative mt-4 text-4xl font-semibold" style={{ color: tokens.text }}>
              Build with {name}
            </h2>
            <p className="relative mx-auto mt-4 max-w-[520px] text-sm" style={{ color: tokens.muted }}>
              {tagline}
            </p>
            <div className="relative mt-8 flex justify-center gap-3">
              <button
                className="px-4 py-2 text-sm font-semibold"
                style={{ borderRadius: tokens.borderRadius, background: tokens.accent, color: tokens.accentFg }}
              >
                Primary action
              </button>
              <button
                className="border px-4 py-2 text-sm font-semibold"
                style={{ borderColor: tokens.border, borderRadius: tokens.borderRadius, color: tokens.text }}
              >
                Secondary
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="grid gap-4 md:grid-cols-3">
          {["Fast integration", "Built for scale", "Obsessed with quality"].map((item) => (
            <article
              key={item}
              className="rounded-xl border p-4"
              style={{ background: tokens.surface, borderColor: tokens.border, borderRadius: tokens.borderRadius }}
            >
              <span
                className="mb-3 inline-block h-8 w-8 rounded-md"
                style={{ background: tokens.accent, borderRadius: tokens.borderRadius }}
              />
              <h3 className="font-semibold" style={{ color: tokens.text }}>
                {item}
              </h3>
              <p className="mt-2 text-sm" style={{ color: tokens.muted }}>
                Purpose-built components that reflect this brand language in every interaction.
              </p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div
          className="grid divide-x rounded-xl border md:grid-cols-4"
          style={{ borderColor: tokens.border, borderRadius: tokens.borderRadius }}
        >
          {[
            ["99.99%", "Uptime"],
            ["4.8M", "Monthly users"],
            ["147ms", "Median response"],
            ["24/7", "Support"]
          ].map(([value, label]) => (
            <div key={label} className="p-5 text-center" style={{ borderColor: tokens.border }}>
              <p className="text-3xl font-bold" style={{ color: tokens.accent }}>
                {value}
              </p>
              <p className="text-sm" style={{ color: tokens.muted }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div
          className="rounded-xl border p-6"
          style={{ borderColor: tokens.border, background: tokens.surface, borderRadius: tokens.borderRadius }}
        >
          <h3 className="text-xl font-semibold" style={{ color: tokens.text }}>
            Get early access
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
            {["Your name", "Work email"].map((placeholder) => (
              <input
                key={placeholder}
                type={placeholder.includes("email") ? "email" : "text"}
                placeholder={placeholder}
                className="border px-3 py-2 text-sm outline-none"
                style={{
                  background: tokens.surfaceAlt,
                  borderColor: tokens.border,
                  borderRadius: tokens.borderRadius,
                  color: tokens.text
                }}
              />
            ))}
            <button
              className="px-4 py-2 text-sm font-semibold"
              style={{ background: tokens.accent, color: tokens.accentFg, borderRadius: tokens.borderRadius }}
            >
              Join waitlist
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <footer className="rounded-xl border p-6" style={{ borderColor: tokens.border, background: tokens.surface }}>
          <div className="grid gap-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <h4 className="font-semibold" style={{ color: tokens.text }}>
                {name}
              </h4>
              <p className="mt-2 text-sm" style={{ color: tokens.muted }}>
                Built from token-first design decisions.
              </p>
            </div>
            {["Product", "Resources", "Company"].map((column) => (
              <div key={column}>
                <h5 className="text-sm font-semibold" style={{ color: tokens.text }}>
                  {column}
                </h5>
                <ul className="mt-2 space-y-1 text-sm" style={{ color: tokens.muted }}>
                  <li>Overview</li>
                  <li>Guides</li>
                  <li>Pricing</li>
                </ul>
              </div>
            ))}
          </div>
          <div
            className="mt-6 flex items-center justify-between border-t pt-4 text-xs"
            style={{ borderColor: tokens.border, color: tokens.muted }}
          >
            <span>© {new Date().getFullYear()} {name}</span>
            <span>◉ ◉ ◉</span>
          </div>
        </footer>
      </Reveal>
    </div>
  );
}
