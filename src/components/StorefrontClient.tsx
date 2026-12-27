"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Mic2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { CategoryStrip } from "./CategoryStrip";
import { TiltSurface } from "./TiltSurface";
import { ProductModal } from "./ProductModal";
import {
  COLLECTIONS,
  STORE_ORIGIN,
  type CategoryKey,
  type CollectionKey,
  type MhkProduct,
  type StorefrontCatalog,
} from "@/lib/fourthwall";

interface StorefrontClientProps {
  catalog: StorefrontCatalog;
}

const COLLECTION_TABS: Array<{ key: "all" | CollectionKey; label: string }> = [
  { key: "all", label: "All Flagship" },
  { key: "kingdom", label: "Kingdom" },
  { key: "revival", label: "Revival" },
  { key: "sent", label: "Sent" },
  { key: "abide", label: "Abide Women's" },
];

export function StorefrontClient({ catalog }: StorefrontClientProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [activeCollection, setActiveCollection] = useState<"all" | CollectionKey>("all");
  const [selectedProduct, setSelectedProduct] = useState<MhkProduct | null>(null);

  const heroFeatured = useMemo(() => {
    const picks = catalog.products.filter((p) => p.featuredInHero);
    return picks.length > 0 ? picks : catalog.products.slice(0, 4);
  }, [catalog.products]);

  const filteredProducts = useMemo(() => {
    return catalog.products.filter((p) => {
      if (activeCollection !== "all" && p.collection !== activeCollection) {
        return false;
      }
      if (activeCategory === "tees") return p.category === "tees";
      if (activeCategory === "hoodies") return p.category === "hoodies" || Boolean(p.hoodieUrl);
      if (activeCategory === "womens") return p.category === "womens" || p.collection === "abide";
      return true;
    });
  }, [catalog.products, activeCategory, activeCollection]);

  const activeCollectionMeta = COLLECTIONS.find((c) => c.key === activeCollection);

  // Scroll-reveal choreography
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal-card"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [filteredProducts.length]);

  const handleSelectCategory = (cat: CategoryKey) => {
    setActiveCategory(cat);
    if (cat === "womens") {
      setActiveCollection("abide");
    } else if (cat === "all") {
      setActiveCollection("all");
    } else {
      setActiveCollection("all");
    }
  };

  const handleSelectCollection = (col: CollectionKey | "all") => {
    setActiveCollection(col);
    setActiveCategory(col === "abide" ? "womens" : "all");
  };

  return (
    <div className="min-h-screen bg-[#F4EFE4] text-[#0B1F3A]">
      <Navbar
        onSelectCategory={handleSelectCategory}
        onSelectCollection={handleSelectCollection}
      />

      <main>
        {/* Direction B: Dark Architectural Motion Hero */}
        <HeroSection
          featured={heroFeatured}
          onShopDrops={() => {
            setActiveCategory("all");
            setActiveCollection("all");
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
          onInspectProduct={setSelectedProduct}
        />

        {/* 1-Tap Category Quick-Jump Strip */}
        <CategoryStrip
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Interactive Flagship Merch Grid with Collection Switcher Tabs */}
        <section
          id="catalog"
          className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-[0.16em] text-[#8B2E2E] uppercase">
                Flagship Apparel
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Shop by Collection
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#0B1F3A]/75 sm:text-base">
                {activeCollectionMeta
                  ? activeCollectionMeta.descriptor
                  : "Browse original scripture pieces across Kingdom, Revival, Sent, and Abide Women's without leaving the page."}
              </p>
            </div>

            {/* Collection Switcher Tabs */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#0B1F3A]/10 bg-[#FAF7F0] p-1.5">
              {COLLECTION_TABS.map((tab) => {
                const active = activeCollection === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleSelectCollection(tab.key)}
                    className={`min-h-[44px] shrink-0 rounded-xl px-4 text-xs font-bold tracking-wide uppercase transition-all ${
                      active
                        ? "bg-[#0B1F3A] text-[#DFC07A] shadow-sm"
                        : "text-[#0B1F3A]/70 hover:bg-[#F4EFE4] hover:text-[#0B1F3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <TiltSurface
                key={product.id}
                maxTilt={5}
                className="reveal-card is-visible rounded-3xl"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-[#FAF7F0] shadow-[0_8px_28px_rgba(11,31,58,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(11,31,58,0.14)]">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className={`relative flex aspect-[4/4.6] w-full items-center justify-center overflow-hidden p-5 ${
                      product.backdrop === "light"
                        ? "bg-[#F4EFE4]"
                        : "bg-gradient-to-b from-[#102849] to-[#071427]"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#061224]/75 px-2.5 py-1 font-mono-meta text-[10px] font-medium tracking-wider text-[#DFC07A] uppercase backdrop-blur-md">
                      {product.collectionLabel}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold leading-snug text-[#0B1F3A]">
                          {product.name}
                        </h3>
                        <span className="shrink-0 font-mono-meta text-sm font-bold text-[#0B1F3A]">
                          {product.price}
                        </span>
                      </div>
                      <p className="mt-1 font-mono-meta text-[11px] text-[#0B1F3A]/55">
                        {product.scriptureRef}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B1F3A] px-3.5 text-xs font-bold tracking-wide text-[#F4EFE4] uppercase transition hover:bg-[#14335E]"
                      >
                        Shop
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C4A35A]" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white px-3.5 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#C4A35A]"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              </TiltSurface>
            ))}
          </div>
        </section>

        {/* Direction C: Adaptive 12-Column Editorial Bento Storefront & Ministry Hub */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-[0.16em] text-[#2F5D50] uppercase">
                Book, Scripture &amp; Ministry
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Built Around the Mission
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* 1. 3D Interactive Render Unto Caesar Book Spotlight Tile (8 cols) */}
            <div
              id="book-spotlight"
              className="reveal-card overflow-hidden rounded-[32px] border border-[#C4A35A]/30 bg-[#0B1F3A] p-6 text-[#F4EFE4] shadow-xl sm:p-10 lg:col-span-8"
            >
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C4A35A]/35 bg-[#C4A35A]/15 px-3 py-1 font-mono-meta text-[11px] font-medium tracking-[0.14em] text-[#DFC07A] uppercase">
                    <BookOpen className="h-3.5 w-3.5" />
                    Featured Book
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4EFE4] sm:text-4xl">
                    Render Unto Caesar
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#F4EFE4]/82">
                    What does Scripture actually say about Christians, government,
                    and the state? Clear biblical thinking for a confused culture.
                  </p>
                  <p className="mt-3 font-serif-editorial text-lg italic text-[#DFC07A]">
                    By Paul Prosise
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={`${STORE_ORIGIN}/pages/book`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold-shimmer inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide uppercase"
                    >
                      Order the Book
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`${STORE_ORIGIN}/collections/books`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/6 px-5 text-xs font-semibold tracking-wider text-[#F4EFE4] uppercase transition hover:bg-white/14"
                    >
                      All Books
                    </a>
                  </div>
                </div>

                {/* Official Render Unto Caesar Book Cover in 3D Tilt Stage */}
                <div className="book-stage flex justify-center md:col-span-5">
                  <TiltSurface maxTilt={11} className="rounded-xl">
                    <div className="book-3d relative overflow-hidden rounded-xl border border-[#C4A35A]/40 shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
                      <img
                        src="/images/render-unto-caesar-cover.webp"
                        alt="Render Unto Caesar by Paul Prosise official book cover"
                        className="h-auto w-52 object-cover sm:w-56"
                      />
                    </div>
                  </TiltSurface>
                </div>
              </div>
            </div>

            {/* 2. Abide Women's Feature Tile (4 cols) */}
            <div className="reveal-card flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#0B1F3A]/10 bg-[#FAF7F0] p-6 shadow-md sm:p-8 lg:col-span-4">
              <div>
                <span className="font-mono-meta text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2E] uppercase">
                  Women&apos;s Collection
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
                  Abide Women&apos;s
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B1F3A]/75">
                  Still Waters and Be Still front-print tees crafted for quiet
                  strength and daily scripture reminder.
                </p>
              </div>

              <div className="my-5 grid grid-cols-2 gap-3">
                <a
                  href={`${STORE_ORIGIN}/products/abide-still-waters-womens-tee`}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#0B1F3A]/10 bg-[#F4EFE4] p-2.5 transition hover:border-[#C4A35A]"
                >
                  <img
                    src="/images/abide-still-waters.webp"
                    alt="Abide Still Waters Women's Tee"
                    className="aspect-[4/4.5] w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>
                <a
                  href={`${STORE_ORIGIN}/products/abide-be-still-womens-tee`}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#0B1F3A]/10 bg-[#F4EFE4] p-2.5 transition hover:border-[#C4A35A]"
                >
                  <img
                    src="/images/abide-be-still.webp"
                    alt="Abide Be Still Women's Tee"
                    className="aspect-[4/4.5] w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>
              </div>

              <a
                href={`${STORE_ORIGIN}/collections/abide`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0B1F3A] px-5 text-xs font-bold tracking-wider text-[#F4EFE4] uppercase transition hover:bg-[#14335E]"
              >
                Shop Abide Women&apos;s
                <ArrowUpRight className="h-4 w-4 text-[#C4A35A]" />
              </a>
            </div>

            {/* 3. Daily Verse Bento Tile (5 cols, Steward Green #2F5D50) */}
            <div
              id="daily-verse"
              className="reveal-card flex flex-col justify-between rounded-[32px] bg-[#2F5D50] p-6 text-[#F4EFE4] shadow-lg sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 font-mono-meta text-[11px] font-medium tracking-[0.14em] text-[#DFC07A] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Daily Verse
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  Start Every Morning in Scripture
                </h3>
                <blockquote className="mt-4 rounded-2xl border border-white/15 bg-black/15 p-4 font-serif-editorial text-xl leading-snug italic text-[#F4EFE4]">
                  &ldquo;Be still, and know that I am God. I will be exalted among
                  the nations, I will be exalted in the earth!&rdquo;
                  <footer className="mt-2 font-mono-meta text-[11px] not-italic tracking-wider text-[#DFC07A] uppercase">
                    Psalm 46:10 (ESV)
                  </footer>
                </blockquote>
              </div>

              <div className="mt-6">
                <a
                  href={`${STORE_ORIGIN}/pages/verse-of-the-day`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4EFE4] px-6 text-xs font-bold tracking-wider text-[#0B1F3A] uppercase transition hover:bg-white"
                >
                  Read Today&apos;s Verse
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* 4. Speaking Bento Tile (7 cols, Covenant Red #8B2E2E) */}
            <div
              id="speaking"
              className="reveal-card flex flex-col justify-between rounded-[32px] bg-[#8B2E2E] p-6 text-[#F4EFE4] shadow-lg sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 font-mono-meta text-[11px] font-medium tracking-[0.14em] text-[#DFC07A] uppercase">
                  <Mic2 className="h-3.5 w-3.5" />
                  Speaking &amp; Preaching
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  Bring Paul to Your Church or Event
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F4EFE4]/88 sm:text-base">
                  Clear, Scripture-rooted preaching and teaching for Sunday
                  services, men&apos;s gatherings, conferences, and Christian
                  citizenship events.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`${STORE_ORIGIN}/pages/speaking`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4EFE4] px-6 text-xs font-bold tracking-wider text-[#0B1F3A] uppercase transition hover:bg-white"
                >
                  Inquire About Speaking
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`${STORE_ORIGIN}/pages/contact`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/8 px-5 text-xs font-semibold tracking-wider text-[#F4EFE4] uppercase transition hover:bg-white/15"
                >
                  Contact Paul
                </a>
              </div>
            </div>

            {/* 5. About Paul & Mission Tile (12 cols, Ink Navy #0B1F3A) */}
            <div
              id="about"
              className="reveal-card rounded-[32px] border border-[#C4A35A]/25 bg-gradient-to-br from-[#0B1F3A] via-[#0E2647] to-[#061224] p-7 text-[#F4EFE4] shadow-xl sm:p-10 lg:col-span-12"
            >
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 font-mono-meta text-[11px] font-medium tracking-[0.16em] text-[#C4A35A] uppercase">
                    <Compass className="h-4 w-4" />
                    Our Mission
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Know Jesus. Follow Jesus. Make Him Known.
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F4EFE4]/80 sm:text-base">
                    Make Him Known exists to equip believers with faithful
                    scripture apparel, clear biblical resources, and bold gospel
                    teaching from Paul Prosise.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href={`${STORE_ORIGIN}/pages/about`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold-shimmer inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-xs font-bold tracking-wider uppercase"
                  >
                    About Paul
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`${STORE_ORIGIN}/pages/mission`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/8 px-5 text-xs font-semibold tracking-wider text-[#F4EFE4] uppercase transition hover:bg-white/16"
                  >
                    Mission Story
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real-Proof Trust Bar (Zero invented shipping claims, zero public codes) */}
        <section className="border-y border-[#0B1F3A]/10 bg-[#FAF7F0]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#0B1F3A]/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3.5 py-6 sm:px-6 sm:first:pl-0">
              <Sparkles className="h-5 w-5 shrink-0 text-[#C4A35A]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0B1F3A]">
                  Original Scripture Designs
                </p>
                <p className="text-xs text-[#0B1F3A]/65">
                  Created exclusively for Make Him Known
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 py-6 sm:px-6">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F5D50]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0B1F3A]">
                  Made to Order
                </p>
                <p className="text-xs text-[#0B1F3A]/65">
                  Printed fresh per order with crisp ink fidelity
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 py-6 sm:px-6 sm:last:pr-0">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#0B1F3A]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0B1F3A]">
                  Fulfilled by Fourthwall
                </p>
                <p className="text-xs text-[#0B1F3A]/65">
                  Secure checkout and reliable order tracking
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#061224] text-[#F4EFE4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/mhk-logo-white.svg"
                  alt="Make Him Known"
                  className="h-10 w-auto"
                />
                <span className="font-display text-base font-bold tracking-[0.14em] uppercase">
                  Make Him Known
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F4EFE4]/68">
                Original scripture apparel, Render Unto Caesar, and biblical
                resources from Paul Prosise.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="font-mono-meta text-xs font-semibold tracking-[0.14em] text-[#C4A35A] uppercase">
                  Shop
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#F4EFE4]/75">
                  <li>
                    <a href={`${STORE_ORIGIN}/collections/all`} target="_blank" rel="noreferrer" className="hover:text-white">
                      All Products
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/collections/kingdom`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Kingdom
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/collections/revival`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Revival
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/collections/sent`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Sent
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/collections/abide`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Abide Women&apos;s
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono-meta text-xs font-semibold tracking-[0.14em] text-[#C4A35A] uppercase">
                  Resources
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#F4EFE4]/75">
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/book`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Render Unto Caesar
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/verse-of-the-day`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Daily Verse
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/speaking`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Speaking
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/about`} target="_blank" rel="noreferrer" className="hover:text-white">
                      About Paul
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono-meta text-xs font-semibold tracking-[0.14em] text-[#C4A35A] uppercase">
                  Support
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#F4EFE4]/75">
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/returns-faq`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Returns &amp; FAQ
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/contact`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href={`${STORE_ORIGIN}/pages/privacy-policy`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F4EFE4]/50 sm:flex-row sm:items-center">
            <p>Interactive Redesign Preview for MakeHimKnown.store (Hybrid B + C).</p>
            <p className="font-mono-meta">
              API Mode: {catalog.source === "fourthwall-api" ? "Live Fourthwall API" : "Verified Flagship Catalog"}
            </p>
          </div>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
