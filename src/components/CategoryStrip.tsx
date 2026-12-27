"use client";

import { ArrowUpRight } from "lucide-react";
import { STORE_ORIGIN, type CategoryKey } from "@/lib/fourthwall";

interface CategoryStripProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
}

const ITEMS: Array<{ key: CategoryKey; label: string; externalHref?: string }> = [
  { key: "all", label: "All" },
  { key: "tees", label: "Tees" },
  { key: "hoodies", label: "Hoodies" },
  { key: "womens", label: "Women's" },
  { key: "hats", label: "Hats", externalHref: `${STORE_ORIGIN}/collections/hats` },
  { key: "book", label: "Book" },
];

export function CategoryStrip({
  activeCategory,
  onSelectCategory,
}: CategoryStripProps) {
  const handlePick = (item: (typeof ITEMS)[number]) => {
    if (item.externalHref) {
      window.open(item.externalHref, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.key === "book") {
      onSelectCategory("book");
      document.getElementById("book-spotlight")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    onSelectCategory(item.key);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Quick category jump"
      className="sticky top-[62px] z-30 border-b border-[#0B1F3A]/10 bg-[#F4EFE4]/92 backdrop-blur-lg sm:top-[68px]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <span className="hidden font-mono-meta text-[11px] font-medium tracking-[0.14em] text-[#0B1F3A]/60 uppercase md:inline-block">
          Quick Jump
        </span>

        <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto md:justify-center">
          {ITEMS.map((item) => {
            const active = activeCategory === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handlePick(item)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
                  active
                    ? "bg-[#0B1F3A] text-[#F4EFE4] shadow-md"
                    : "border border-[#0B1F3A]/12 bg-[#FAF7F0] text-[#0B1F3A]/85 hover:border-[#C4A35A] hover:bg-white"
                }`}
              >
                <span>{item.label}</span>
                {item.externalHref && <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />}
              </button>
            );
          })}
        </div>

        <a
          href={`${STORE_ORIGIN}/collections/all`}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1 font-mono-meta text-xs font-medium text-[#0B1F3A]/75 transition hover:text-[#8B2E2E] lg:inline-flex"
        >
          Full Catalog
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
