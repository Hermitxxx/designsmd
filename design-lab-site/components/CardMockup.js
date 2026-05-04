import { getBrandFontClass } from "@/lib/fonts";

function pickContrast(color) {
  if (!color || !color.startsWith("#")) {
    return "#111111";
  }
  const hex = color.replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((v) => v + v).join("") : hex;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luma > 0.58 ? "#111111" : "#F8F8F8";
}

export default function CardMockup({ entry }) {
  const { tokens } = entry;
  const accentForeground = tokens.accentFg || pickContrast(tokens.accent);
  const fontClass = getBrandFontClass(tokens.fontFamily);

  return (
    <div
      className={`${fontClass} flex h-full flex-col overflow-hidden rounded-xl border p-3 sm:p-3.5`}
      style={{
        background: tokens.surface,
        borderColor: tokens.border,
        borderRadius: tokens.borderRadius,
        boxShadow: tokens.shadow
      }}
    >
      <div className="flex items-center justify-between text-[10px]" style={{ color: tokens.muted }}>
        <span
          className="inline-block h-5 w-11 rounded-md"
          style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}` }}
        />
        <span className="text-[9px] uppercase tracking-[0.08em]">{entry.styleCategory}</span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm" style={{ background: tokens.accent }} />
        <p
          className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.05em]"
          style={{ color: tokens.text }}
        >
          {entry.name} / UI
        </p>
      </div>

      <div className="mt-4 hidden gap-4 text-[10px] sm:flex" style={{ color: tokens.muted }}>
        <span>Foundations</span>
        <span>Components</span>
      </div>

      <div className="mt-4 flex gap-2 text-[10px]">
        <button
          className="rounded-md border px-2.5 py-1 font-semibold"
          style={{
            borderColor: tokens.border,
            color: tokens.text,
            borderRadius: tokens.borderRadius
          }}
        >
          DOCS
        </button>
        <button
          className="rounded-md px-2.5 py-1 font-semibold uppercase tracking-[0.08em]"
          style={{
            background: tokens.accent,
            color: accentForeground,
            borderRadius: tokens.borderRadius
          }}
        >
          INSTALL
        </button>
      </div>

      <div className="mt-auto hidden items-center justify-between border-t pt-3 sm:flex" style={{ borderColor: tokens.border }}>
        <p className="text-[10px] uppercase tracking-[0.08em]" style={{ color: tokens.muted }}>
          Preview
        </p>
        <div className="flex gap-1.5">
          {[tokens.accent, tokens.surfaceAlt].map((color, colorIndex) => (
            <span key={`${color}-${colorIndex}`} className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t pt-2.5 sm:hidden" style={{ borderColor: tokens.border }}>
        <p className="text-[9px] uppercase tracking-[0.08em]" style={{ color: tokens.muted }}>
          Preview
        </p>
        <div className="flex gap-1.5">
          {[tokens.accent, tokens.surfaceAlt].map((color, colorIndex) => (
            <span key={`${color}-mobile-${colorIndex}`} className="h-2 w-2 rounded-full" style={{ background: color }} />
          ))}
        </div>
      </div>
    </div>
  );
}
