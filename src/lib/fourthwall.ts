export type CollectionKey = "kingdom" | "revival" | "sent" | "abide" | "known" | "presence";
export type CategoryKey = "all" | "tees" | "hoodies" | "womens" | "hats" | "book";

export interface MhkProduct {
  id: string;
  slug: string;
  name: string;
  collection: CollectionKey;
  collectionLabel: string;
  category: Exclude<CategoryKey, "all" | "book">;
  price: string;
  hoodieUrl?: string;
  hoodiePrice?: string;
  image: string;
  backdrop: "dark" | "light";
  scriptureRef: string;
  shortDesc: string;
  featuredInHero?: boolean;
  url: string;
}

export interface CollectionMeta {
  key: CollectionKey;
  name: string;
  descriptor: string;
  url: string;
  accent: string;
}

export const STORE_ORIGIN = "https://makehimknown.store";

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: "kingdom",
    name: "Kingdom",
    descriptor: "Bold faith and heritage prints built for daily wear.",
    url: `${STORE_ORIGIN}/collections/kingdom`,
    accent: "#C4A35A",
  },
  {
    key: "revival",
    name: "Revival",
    descriptor: "Scripture graphics rooted in renewal, fire, and living water.",
    url: `${STORE_ORIGIN}/collections/revival`,
    accent: "#8B2E2E",
  },
  {
    key: "sent",
    name: "Sent",
    descriptor: "Great Commission apparel for believers living on mission.",
    url: `${STORE_ORIGIN}/collections/sent`,
    accent: "#2F5D50",
  },
  {
    key: "abide",
    name: "Abide (Women's)",
    descriptor: "Refined women's scripture pieces inspired by rest in Christ.",
    url: `${STORE_ORIGIN}/collections/abide`,
    accent: "#C4A35A",
  },
  {
    key: "known",
    name: "Known",
    descriptor: "Clean everyday essentials carrying the Make Him Known mark.",
    url: `${STORE_ORIGIN}/collections/known`,
    accent: "#0B1F3A",
  },
  {
    key: "presence",
    name: "Presence",
    descriptor: "Minimalist staples reminding you to walk in his presence.",
    url: `${STORE_ORIGIN}/collections/presence`,
    accent: "#0B1F3A",
  },
];

export const FLAGSHIP_PRODUCTS: MhkProduct[] = [
  {
    id: "kingdom-soldier-tee",
    slug: "kingdom-soldier-tee",
    name: "Kingdom Soldier",
    collection: "kingdom",
    collectionLabel: "Kingdom",
    category: "tees",
    price: "$19.99",
    hoodieUrl: `${STORE_ORIGIN}/products/kingdom-soldier-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/kingdom-soldier.webp",
    backdrop: "dark",
    scriptureRef: "Ephesians 6:10-11",
    shortDesc: "Detailed back-print artwork honoring steadfast devotion to the Kingdom of God. Available as a heavyweight tee or hoodie.",
    featuredInHero: true,
    url: `${STORE_ORIGIN}/products/kingdom-soldier-tee`,
  },
  {
    id: "revival-dry-bones-tee",
    slug: "revival-dry-bones-tee",
    name: "Revival Dry Bones",
    collection: "revival",
    collectionLabel: "Revival",
    category: "tees",
    price: "$24.99",
    hoodieUrl: `${STORE_ORIGIN}/products/revival-dry-bones-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/revival-dry-bones.webp",
    backdrop: "dark",
    scriptureRef: "Ezekiel 37:5",
    shortDesc: "Woodcut-inspired scripture print depicting life breathed into dry bones. Built to hold its crisp ink wash after wash.",
    featuredInHero: true,
    url: `${STORE_ORIGIN}/products/revival-dry-bones-tee`,
  },
  {
    id: "sent-globe-tee",
    slug: "sent-globe-tee",
    name: "Sent to the Nations",
    collection: "sent",
    collectionLabel: "Sent",
    category: "tees",
    price: "$24.99",
    hoodieUrl: `${STORE_ORIGIN}/products/sent-globe-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/sent-globe.webp",
    backdrop: "dark",
    scriptureRef: "Matthew 28:19",
    shortDesc: "Heritage globe engraving calling believers to make disciples of all nations. Offered in tee and pullover hoodie.",
    featuredInHero: true,
    url: `${STORE_ORIGIN}/products/sent-globe-tee`,
  },
  {
    id: "abide-still-waters-womens-tee",
    slug: "abide-still-waters-womens-tee",
    name: "Abide Still Waters",
    collection: "abide",
    collectionLabel: "Abide (Women's)",
    category: "womens",
    price: "$29.99",
    image: "/images/abide-still-waters.webp",
    backdrop: "light",
    scriptureRef: "Psalm 23:2-3",
    shortDesc: "Fine botanical front-print women's tee designed for quiet strength and everyday comfort.",
    featuredInHero: true,
    url: `${STORE_ORIGIN}/products/abide-still-waters-womens-tee`,
  },
  {
    id: "kingdom-korea-tee",
    slug: "kingdom-korea-tee",
    name: "Kingdom Heritage",
    collection: "kingdom",
    collectionLabel: "Kingdom",
    category: "tees",
    price: "$19.99",
    hoodieUrl: `${STORE_ORIGIN}/products/kingdom-korea-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/kingdom-korea.webp",
    backdrop: "dark",
    scriptureRef: "Psalm 145:13",
    shortDesc: "Intricate illustrated back print celebrating the everlasting Kingdom across every tongue and nation.",
    url: `${STORE_ORIGIN}/products/kingdom-korea-tee`,
  },
  {
    id: "revival-living-water-tee",
    slug: "revival-living-water-tee",
    name: "Revival Living Water",
    collection: "revival",
    collectionLabel: "Revival",
    category: "tees",
    price: "$24.99",
    hoodieUrl: `${STORE_ORIGIN}/products/revival-living-water-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/revival-living-water.webp",
    backdrop: "dark",
    scriptureRef: "John 7:38",
    shortDesc: "Expressive engraving of rivers of living water flowing from faith in Christ. Available in tee and hoodie.",
    url: `${STORE_ORIGIN}/products/revival-living-water-tee`,
  },
  {
    id: "revival-altar-fire-tee",
    slug: "revival-altar-fire-tee",
    name: "Revival Altar Fire",
    collection: "revival",
    collectionLabel: "Revival",
    category: "hoodies",
    price: "$39.99",
    hoodieUrl: `${STORE_ORIGIN}/products/revival-altar-fire-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/revival-altar-fire.webp",
    backdrop: "dark",
    scriptureRef: "1 Kings 18:38",
    shortDesc: "Bold altar flame back print reminding the church to keep the fire burning. Shown in pullover hoodie and tee ($24.99).",
    url: `${STORE_ORIGIN}/products/revival-altar-fire-hoodie`,
  },
  {
    id: "sent-lantern-tee",
    slug: "sent-lantern-tee",
    name: "Sent Lantern",
    collection: "sent",
    collectionLabel: "Sent",
    category: "hoodies",
    price: "$39.99",
    hoodieUrl: `${STORE_ORIGIN}/products/sent-lantern-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/sent-lantern.webp",
    backdrop: "dark",
    scriptureRef: "Psalm 119:105",
    shortDesc: "Vintage lantern artwork honoring the Word as a lamp to our feet and a light to our path. Hoodie ($39.99) and tee ($24.99).",
    url: `${STORE_ORIGIN}/products/sent-lantern-hoodie`,
  },
  {
    id: "sent-sandals-tee",
    slug: "sent-sandals-tee",
    name: "Sent Gospel of Peace",
    collection: "sent",
    collectionLabel: "Sent",
    category: "tees",
    price: "$24.99",
    hoodieUrl: `${STORE_ORIGIN}/products/sent-sandals-hoodie`,
    hoodiePrice: "$39.99",
    image: "/images/sent-sandals.webp",
    backdrop: "dark",
    scriptureRef: "Romans 10:15",
    shortDesc: "Classic linework illustration celebrating those who carry the good news wherever they go.",
    url: `${STORE_ORIGIN}/products/sent-sandals-tee`,
  },
  {
    id: "abide-be-still-womens-tee",
    slug: "abide-be-still-womens-tee",
    name: "Abide Be Still",
    collection: "abide",
    collectionLabel: "Abide (Women's)",
    category: "womens",
    price: "$29.99",
    image: "/images/abide-be-still.webp",
    backdrop: "light",
    scriptureRef: "Psalm 46:10",
    shortDesc: "Graceful front-print women's tee pairing timeless typography with gentle botanical line art.",
    url: `${STORE_ORIGIN}/products/abide-be-still-womens-tee`,
  },
];

export interface StorefrontCatalog {
  source: "fourthwall-api" | "verified-fallback";
  collections: CollectionMeta[];
  products: MhkProduct[];
}

/**
 * Fourthwall Storefront API adapter.
 * When NEXT_PUBLIC_FW_STOREFRONT_TOKEN is set in Vercel env vars, fetches live
 * collection and product data from https://storefront-api.fourthwall.com/v1.
 * Otherwise serves the verified live MakeHimKnown.store flagship catalog.
 */
export async function getStorefrontCatalog(): Promise<StorefrontCatalog> {
  const token = process.env.NEXT_PUBLIC_FW_STOREFRONT_TOKEN;
  if (!token) {
    return {
      source: "verified-fallback",
      collections: COLLECTIONS,
      products: FLAGSHIP_PRODUCTS,
    };
  }

  try {
    const res = await fetch(
      `https://storefront-api.fourthwall.com/v1/collections/all/products?storefront_token=${encodeURIComponent(token)}&size=24`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) throw new Error(`Fourthwall API ${res.status}`);
    const data = (await res.json()) as { results?: Array<{
      id: string;
      slug: string;
      name: string;
      description?: string;
      images?: Array<{ url: string }>;
      variants?: Array<{ unitPrice?: { value: number } }>;
    }> };

    if (!data.results || data.results.length === 0) {
      return { source: "verified-fallback", collections: COLLECTIONS, products: FLAGSHIP_PRODUCTS };
    }

    const mapped: MhkProduct[] = data.results.slice(0, 12).map((item) => {
      const lower = item.slug.toLowerCase();
      const collection: CollectionKey = lower.includes("abide")
        ? "abide"
        : lower.includes("revival")
          ? "revival"
          : lower.includes("sent")
            ? "sent"
            : lower.includes("kingdom")
              ? "kingdom"
              : lower.includes("known")
                ? "known"
                : "presence";
      const category: MhkProduct["category"] = lower.includes("womens") || collection === "abide"
        ? "womens"
        : lower.includes("hoodie")
          ? "hoodies"
          : lower.includes("hat")
            ? "hats"
            : "tees";
      const priceVal = item.variants?.[0]?.unitPrice?.value;
      const meta = COLLECTIONS.find((c) => c.key === collection) ?? COLLECTIONS[0];
      return {
        id: item.id,
        slug: item.slug,
        name: item.name,
        collection,
        collectionLabel: meta.name,
        category,
        price: typeof priceVal === "number" ? `$${priceVal.toFixed(2)}` : "$24.99",
        image: item.images?.[0]?.url ?? "/images/kingdom-soldier.webp",
        backdrop: collection === "abide" ? "light" : "dark",
        scriptureRef: "Make Him Known",
        shortDesc: (item.description ?? "Original scripture apparel from Make Him Known.").replace(/<[^>]+>/g, "").slice(0, 140),
        url: `${STORE_ORIGIN}/products/${item.slug}`,
      };
    });

    return {
      source: "fourthwall-api",
      collections: COLLECTIONS,
      products: mapped,
    };
  } catch {
    return {
      source: "verified-fallback",
      collections: COLLECTIONS,
      products: FLAGSHIP_PRODUCTS,
    };
  }
}
