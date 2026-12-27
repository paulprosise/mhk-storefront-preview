"use client";

import { useEffect } from "react";
import { ArrowUpRight, X, ShieldCheck } from "lucide-react";
import type { MhkProduct } from "@/lib/fourthwall";

interface ProductModalProps {
  product: MhkProduct | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#040B16]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-t-3xl border border-[#C4A35A]/25 bg-[#FAF7F0] text-[#0B1F3A] shadow-2xl sm:grid-cols-12 sm:rounded-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A]/85 text-[#F4EFE4] transition hover:bg-[#0B1F3A]"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          className={`flex items-center justify-center p-6 sm:col-span-6 sm:p-8 ${
            product.backdrop === "light"
              ? "bg-[#F4EFE4]"
              : "bg-gradient-to-b from-[#0E2442] to-[#071427]"
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="max-h-72 w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)] sm:max-h-80"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-8">
          <div>
            <p className="font-mono-meta text-xs font-medium tracking-[0.14em] text-[#8B2E2E] uppercase">
              {product.collectionLabel}
            </p>
            <h3
              id="modal-product-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#0B1F3A]"
            >
              {product.name}
            </h3>
            <div className="mt-2 flex items-center gap-3">
              <span className="font-mono-meta text-lg font-bold text-[#0B1F3A]">
                {product.price}
              </span>
              <span className="rounded-full border border-[#0B1F3A]/15 bg-[#F4EFE4] px-2.5 py-0.5 font-mono-meta text-[11px] text-[#0B1F3A]/75">
                {product.scriptureRef}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#0B1F3A]/80">
              {product.shortDesc}
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#0B1F3A]/10 bg-[#F4EFE4] px-3.5 py-2.5 text-xs text-[#0B1F3A]/75">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#2F5D50]" />
              <span>Made to order and fulfilled securely through Fourthwall.</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={product.url}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold tracking-wide uppercase"
            >
              Shop on MakeHimKnown.store
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {product.hoodieUrl && product.hoodieUrl !== product.url && (
              <a
                href={product.hoodieUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#0B1F3A]/20 bg-white px-5 text-xs font-semibold tracking-wide text-[#0B1F3A] uppercase transition hover:border-[#0B1F3A]"
              >
                Also Available as Hoodie ({product.hoodiePrice})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
