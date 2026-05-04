import Link from "next/link";
import DesignCard from "@/components/DesignCard";

export default function MoreDesigns({ items, entry }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold" style={{ color: entry.tokens.text }}>
          More Designs
        </h2>
        <Link
          href={`/?style=${encodeURIComponent(entry.category)}`}
          className="text-sm font-semibold"
          style={{ color: entry.tokens.accent }}
        >
          View all →
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto p-4">
        {items.map((item, index) => (
          <DesignCard key={item.slug} entry={item} index={index} compact />
        ))}
      </div>
    </section>
  );
}
