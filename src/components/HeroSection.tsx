"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { AmbientShader } from "./AmbientShader";
import { TiltSurface } from "./TiltSurface";
import type { MhkProduct } from "@/lib/fourthwall";

interface HeroSectionProps {
  featured: MhkProduct[];
  onShopDrops: () => void;
  onInspectProduct: (p: MhkProduct) => void;
}

export function HeroSection({
  featured,
  onShopDrops,
  onInspectProduct,
}: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || featured.length <= 1) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featured.length);
    }, 4800);
    return () => clearInterval(id);
  }, [paused, featured.length]);

  const current = featured[activeIdx] ?? featured[0];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#061224] pt-28 pb-16 text-[#F4EFE4] sm:pt-32 sm:pb-24 lg:min-h-[88vh] lg:pt-36"
    >
      {/* Live 60fps WebGL Ambient Shader */}
      <AmbientShader />

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(244,239,228,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,228,0.45) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 40%, black 25%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Architectural Typography & CTAs */}
        <div className="lg:col-span-7">
          <div className="animate-spring-1 inline-flex items-center gap-2 rounded-full border border-[#C4A35A]/35 bg-[#0B1F3A]/70 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#C4A35A]" />
            <span className="font-mono-meta text-[11px] font-medium tracking-[0.16em] text-[#DFC07A] uppercase">
              Scripture Apparel &amp; Biblical Resources
            </span>
          </div>

          <h1 className="animate-spring-2 mt-6 font-display text-[2.65rem] leading-[1.02] font-bold tracking-[-0.025em] text-[#F4EFE4] sm:text-6xl lg:text-[4.25rem]">
            Wear the Truth.
            <span className="mt-1 block bg-gradient-to-r from-[#DFC07A] via-[#C4A35A] to-[#F4EFE4] bg-clip-text text-transparent">
              Make Him Known.
            </span>
          </h1>

          <p className="animate-spring-3 mt-6 max-w-xl text-base leading-relaxed text-[#F4EFE4]/80 sm:text-lg">
            Original scripture apparel and biblical resources from Paul Prosise.
            Built to wear anywhere.
          </p>

          <div className="animate-spring-4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onShopDrops}
              className="btn-gold-shimmer inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 text-sm font-bold tracking-wide uppercase"
            >
              Shop New Drops
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#book-spotlight"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#F4EFE4]/25 bg-white/8 px-6 text-sm font-semibold text-[#F4EFE4] backdrop-blur-md transition hover:border-[#C4A35A]/60 hover:bg-white/14 active:scale-[0.98]"
            >
              <BookOpen className="h-4 w-4 text-[#C4A35A]" />
              Get Render Unto Caesar
            </a>
          </div>

          {/* Collection quick metrics */}
          <div className="animate-spring-4 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/12 pt-6">
            <div>
              <p className="font-display text-xl font-bold text-[#DFC07A] sm:text-2xl">
                6 Lines
              </p>
              <p className="mt-0.5 text-xs text-[#F4EFE4]/65">
                Kingdom to Abide
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#F4EFE4] sm:text-2xl">
                ESV Rooted
              </p>
              <p className="mt-0.5 text-xs text-[#F4EFE4]/65">
                Original artwork
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#F4EFE4] sm:text-2xl">
                Fourthwall
              </p>
              <p className="mt-0.5 text-xs text-[#F4EFE4]/65">
                Made to order
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D-Tilting Flagship Pedestal */}
        <div
          className="animate-spring-3 lg:col-span-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <TiltSurface maxTilt={9} className="rounded-[28px]">
            <div className="glass-card-dark overflow-hidden rounded-[28px] p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="font-mono-meta text-[11px] tracking-[0.14em] text-[#C4A35A] uppercase">
                    {current.collectionLabel}
                  </p>
                  <p className="font-display text-lg font-semibold text-[#F4EFE4]">
                    {current.name}
                  </p>
                </div>
                <span className="rounded-full border border-[#C4A35A]/35 bg-[#C4A35A]/15 px-3 py-1 font-mono-meta text-xs font-semibold text-[#DFC07A]">
                  {current.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onInspectProduct(current)}
                className={`group relative flex aspect-[4/4.5] w-full items-center justify-center overflow-hidden rounded-2xl border transition ${
                  current.backdrop === "light"
                    ? "border-[#0B1F3A]/10 bg-[#F7F3EA]"
                    : "border-white/10 bg-gradient-to-b from-[#0E2442] to-[#071427]"
                }`}
              >
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  className="h-[88%] w-[88%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[#061224]/80 px-3 py-1 font-mono-meta text-[11px] text-[#F4EFE4]/90 backdrop-blur-md">
                  {current.scriptureRef}
                </span>
                <span className="absolute right-3 bottom-3 rounded-full bg-[#C4A35A] px-3 py-1 text-[11px] font-bold text-[#061224] opacity-95 transition group-hover:scale-105">
                  Quick View
                </span>
              </button>

              {/* Interactive switcher pills */}
              <div className="mt-4 grid grid-cols-4 gap-1.5">
                {featured.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setPaused(true);
                        setActiveIdx(idx);
                      }}
                      className={`min-h-[44px] rounded-xl px-2 text-center font-mono-meta text-[11px] font-medium transition ${
                        active
                          ? "bg-[#C4A35A] text-[#061224] shadow-md"
                          : "bg-white/6 text-[#F4EFE4]/75 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {item.collection === "abide"
                        ? "Abide"
                        : item.collectionLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </TiltSurface>
        </div>
      </div>
    </section>
  );
}
