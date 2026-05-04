"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export default function FilterBar({
  styleFilters,
  activeStyle,
  setActiveStyle,
  search,
  setSearch,
  shownBrands,
  totalBrands
}) {
  const [draftSearch, setDraftSearch] = useState(search);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const tabsRef = useRef(null);
  const styleTabs = useMemo(() => ["All", ...styleFilters], [styleFilters]);

  const updateScrollState = useCallback(() => {
    const element = tabsRef.current;
    if (!element) {
      return;
    }
    const maxLeft = element.scrollWidth - element.clientWidth;
    setCanScrollLeft(element.scrollLeft > 4);
    setCanScrollRight(element.scrollLeft < maxLeft - 4);
  }, []);

  useEffect(() => {
    const handle = setTimeout(() => setSearch(draftSearch), 150);
    return () => clearTimeout(handle);
  }, [draftSearch, setSearch]);

  useEffect(() => setDraftSearch(search), [search]);

  useEffect(() => {
    updateScrollState();
    const element = tabsRef.current;
    if (!element) {
      return;
    }

    const onScroll = () => updateScrollState();
    const onResize = () => updateScrollState();
    element.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      element.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [styleTabs, updateScrollState]);

  const scrollTabs = (direction) => {
    if (!tabsRef.current) {
      return;
    }
    tabsRef.current.scrollBy({ left: direction * 280, behavior: "smooth" });
  };

  return (
    <div className="sticky top-[66px] z-30 border-b border-white/10 bg-[#0a0a0a]/95 px-4 py-2.5 backdrop-blur md:px-8">
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-medium tracking-[0.08em] text-white/45 uppercase">Categories</p>
          <p className="text-xs text-white/60">
            {shownBrands}/{totalBrands}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTabs(-1)}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#101010] text-[11px] leading-none text-white/70 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          <div ref={tabsRef} className="no-scrollbar flex flex-1 gap-2 overflow-x-auto pb-1">
            {styleTabs.map((styleName) => {
              const active = styleName === activeStyle;
              return (
                <button
                  key={styleName}
                  onClick={() => setActiveStyle(styleName)}
                  className={`whitespace-nowrap rounded-full border px-3 py-1 text-xs transition ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/20 bg-[#101010] text-white/70 hover:bg-white/10"
                  }`}
                >
                  {styleName}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scrollTabs(1)}
            disabled={!canScrollRight}
            aria-label="Scroll categories right"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#101010] text-[11px] leading-none text-white/70 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>

        <input
          type="search"
          value={draftSearch}
          onChange={(event) => setDraftSearch(event.target.value)}
          placeholder="Search name, tagline, tags..."
          className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/35"
        />
      </div>
    </div>
  );
}
