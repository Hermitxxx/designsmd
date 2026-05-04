"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import DesignCard from "@/components/DesignCard";
import FilterBar from "@/components/FilterBar";

function sortDesigns(entries) {
  return [...entries].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.name.localeCompare(b.name);
  });
}

function dedupeForAll(entries) {
  const seen = new Set();
  const deduped = [];

  for (const entry of entries) {
    const key = String(entry.designDir || entry.name || "").toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    deduped.push(entry);
  }

  return deduped;
}

export default function GalleryPage({ designs, categories = [], initialStyle = "All" }) {
  const [activeStyle, setActiveStyle] = useState(initialStyle);
  const [search, setSearch] = useState("");

  const styleFilters = useMemo(() => {
    if (categories.length) {
      return categories;
    }
    return [...new Set(designs.map((entry) => entry.styleCategory || entry.category))].sort((a, b) => a.localeCompare(b));
  }, [categories, designs]);

  const filtered = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const sorted = sortDesigns(designs);

    const baseFiltered = sorted.filter((entry) => {
      const styleValue = entry.styleCategory || entry.category;
      const styleMatch = activeStyle === "All" || styleValue === activeStyle;
      const searchMatch =
        !normalizedSearch ||
        [entry.name, entry.tagline, entry.tags.join(" "), styleValue]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);
      return styleMatch && searchMatch;
    });

    if (activeStyle === "All") {
      return dedupeForAll(baseFiltered);
    }

    return baseFiltered;
  }, [activeStyle, designs, search]);

  const totalForCurrentMode = useMemo(() => {
    if (activeStyle === "All") {
      return dedupeForAll(sortDesigns(designs)).length;
    }

    return designs.filter((entry) => (entry.styleCategory || entry.category) === activeStyle).length;
  }, [activeStyle, designs]);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0a]/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-6 px-4 py-4 md:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight">DESIGN.md</h1>
            <p className="text-xs text-white/60 md:text-sm">A directory of design systems for AI coding agents</p>
          </div>
          <a
            href="https://github.com/Hermitxxx/designmd"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M12 2.5l2.8 5.67 6.26.91-4.53 4.41 1.07 6.24L12 16.75 6.4 19.73l1.07-6.24L2.94 9.08l6.26-.91L12 2.5z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <FilterBar
        styleFilters={styleFilters}
        activeStyle={activeStyle}
        setActiveStyle={setActiveStyle}
        search={search}
        setSearch={setSearch}
        shownBrands={filtered.length}
        totalBrands={totalForCurrentMode}
      />

      <section className="mx-auto w-full max-w-[1500px] px-4 py-6 md:px-8">
        <AnimatePresence mode="popLayout">
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((entry, index) => (
              <DesignCard key={entry.slug} entry={entry} index={index} />
            ))}
          </ul>
        </AnimatePresence>

        {!filtered.length && (
          <div className="rounded-2xl border border-white/15 bg-white/5 p-10 text-center text-white/70">
            No designs match this filter set.
            <div className="mt-3">
              <Link href="/" className="underline">
                Reset filters
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
