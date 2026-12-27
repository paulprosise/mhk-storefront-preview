"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import {
  COLLECTIONS,
  STORE_ORIGIN,
  type CategoryKey,
  type CollectionKey,
} from "@/lib/fourthwall";

interface NavbarProps {
  onSelectCategory: (cat: CategoryKey) => void;
  onSelectCollection: (col: CollectionKey | "all") => void;
}

const SHOP_ITEMS: Array<{ label: string; cat: CategoryKey; href?: string }> = [
  { label: "All Products", cat: "all" },
  { label: "Tees", cat: "tees" },
  { label: "Hoodies & Crewnecks", cat: "hoodies" },
  { label: "Women's", cat: "womens" },
  { label: "Hats", cat: "hats", href: `${STORE_ORIGIN}/collections/hats` },
];

export function Navbar({ onSelectCategory, onSelectCollection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"shop" | "collections" | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<"shop" | "collections" | null>("collections");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const jumpToCatalog = (cat: CategoryKey) => {
    onSelectCategory(cat);
    setOpenMenu(null);
    setDrawerOpen(false);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const jumpToCollection = (col: CollectionKey) => {
    onSelectCollection(col);
    setOpenMenu(null);
    setDrawerOpen(false);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const jumpToSection = (id: string) => {
    setOpenMenu(null);
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav-scrolled py-2.5" : "glass-nav-dark py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-3 focus:outline-none"
            aria-label="Make Him Known Home"
          >
            <img
              src="/images/mhk-logo-white.svg"
              alt="Make Him Known"
              className="h-9 w-auto object-contain sm:h-10"
            />
            <span className="hidden font-display text-sm font-semibold tracking-[0.14em] text-[#F4EFE4] uppercase sm:inline-block">
              Make Him Known
            </span>
          </a>

          {/* Exact 6-item Mark CMO desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {/* 1. Shop */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("shop")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "shop" ? null : "shop")}
                className="flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
              >
                Shop
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "shop" ? "rotate-180 text-[#C4A35A]" : ""
                  }`}
                />
              </button>
              {openMenu === "shop" && (
                <div className="absolute left-0 top-full w-60 pt-2">
                  <div className="rounded-2xl border border-[#C4A35A]/25 bg-[#0B1F3A]/95 p-2 shadow-2xl backdrop-blur-xl">
                    {SHOP_ITEMS.map((item) =>
                      item.href ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-[#DFC07A]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => jumpToCatalog(item.cat)}
                          className="flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-[#DFC07A]"
                        >
                          {item.label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Collections */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("collections")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "collections" ? null : "collections")
                }
                className="flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
              >
                Collections
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "collections" ? "rotate-180 text-[#C4A35A]" : ""
                  }`}
                />
              </button>
              {openMenu === "collections" && (
                <div className="absolute left-0 top-full w-[380px] pt-2">
                  <div className="grid gap-1 rounded-2xl border border-[#C4A35A]/25 bg-[#0B1F3A]/95 p-2.5 shadow-2xl backdrop-blur-xl">
                    {COLLECTIONS.map((col) => (
                      <button
                        key={col.key}
                        type="button"
                        onClick={() => {
                          if (col.key === "known" || col.key === "presence") {
                            window.open(col.url, "_blank", "noopener,noreferrer");
                            setOpenMenu(null);
                          } else {
                            jumpToCollection(col.key);
                          }
                        }}
                        className="group flex flex-col rounded-xl px-3.5 py-2.5 text-left transition hover:bg-white/10"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-semibold text-[#F4EFE4] group-hover:text-[#DFC07A]">
                            {col.name}
                          </span>
                          {(col.key === "known" || col.key === "presence") && (
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#F4EFE4]/50" />
                          )}
                        </div>
                        <span className="mt-0.5 text-xs text-[#F4EFE4]/65">
                          {col.descriptor}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Book */}
            <button
              type="button"
              onClick={() => jumpToSection("book-spotlight")}
              className="flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
            >
              Book
            </button>

            {/* 4. Daily Verse */}
            <button
              type="button"
              onClick={() => jumpToSection("daily-verse")}
              className="flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
            >
              Daily Verse
            </button>

            {/* 5. Speaking */}
            <button
              type="button"
              onClick={() => jumpToSection("speaking")}
              className="flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
            >
              Speaking
            </button>

            {/* 6. About */}
            <button
              type="button"
              onClick={() => jumpToSection("about")}
              className="flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-[#F4EFE4]/90 transition hover:bg-white/10 hover:text-white"
            >
              About
            </button>
          </nav>

          {/* Right action + Mobile trigger */}
          <div className="flex items-center gap-2">
            <a
              href={`${STORE_ORIGIN}/collections/all`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-shimmer hidden min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-wider uppercase sm:inline-flex"
            >
              Live Store
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4EFE4] transition hover:bg-white/15 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Spring Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 lg:hidden ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#040B16]/75 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[86vw] max-w-sm flex-col border-l border-[#C4A35A]/25 bg-[#0B1F3A] text-[#F4EFE4] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/mhk-logo-white.svg"
                alt="Make Him Known"
                className="h-8 w-auto"
              />
              <span className="font-display text-xs font-semibold tracking-[0.14em] uppercase">
                Navigation
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#F4EFE4]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {/* Shop accordion */}
            <div className="border-b border-white/10 py-2">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "shop" ? null : "shop")
                }
                className="flex min-h-[48px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#C4A35A] transition-transform ${
                    mobileAccordion === "shop" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "shop" && (
                <div className="space-y-1 pb-2 pl-2">
                  {SHOP_ITEMS.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm text-[#F4EFE4]/80 hover:bg-white/10"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </a>
                    ) : (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => jumpToCatalog(item.cat)}
                        className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-left text-sm text-[#F4EFE4]/80 hover:bg-white/10"
                      >
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Collections accordion */}
            <div className="border-b border-white/10 py-2">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === "collections" ? null : "collections"
                  )
                }
                className="flex min-h-[48px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>Collections</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#C4A35A] transition-transform ${
                    mobileAccordion === "collections" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "collections" && (
                <div className="space-y-1 pb-2 pl-2">
                  {COLLECTIONS.map((col) => (
                    <button
                      key={col.key}
                      type="button"
                      onClick={() => {
                        if (col.key === "known" || col.key === "presence") {
                          window.open(col.url, "_blank", "noopener,noreferrer");
                          setDrawerOpen(false);
                        } else {
                          jumpToCollection(col.key);
                        }
                      }}
                      className="flex min-h-[48px] w-full flex-col justify-center rounded-xl px-3 py-2 text-left hover:bg-white/10"
                    >
                      <span className="text-sm font-semibold text-[#F4EFE4]">
                        {col.name}
                      </span>
                      <span className="text-xs text-[#F4EFE4]/60">
                        {col.descriptor}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct links */}
            <div className="divide-y divide-white/10">
              <button
                type="button"
                onClick={() => jumpToSection("book-spotlight")}
                className="flex min-h-[52px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>Book</span>
                <span className="font-mono-meta text-xs text-[#C4A35A]">
                  Render Unto Caesar
                </span>
              </button>
              <button
                type="button"
                onClick={() => jumpToSection("daily-verse")}
                className="flex min-h-[52px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>Daily Verse</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToSection("speaking")}
                className="flex min-h-[52px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>Speaking</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToSection("about")}
                className="flex min-h-[52px] w-full items-center justify-between font-display text-lg font-semibold"
              >
                <span>About</span>
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 p-5">
            <a
              href={`${STORE_ORIGIN}/collections/all`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-shimmer flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full text-sm font-bold tracking-wide uppercase"
            >
              Visit Live MakeHimKnown.store
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
