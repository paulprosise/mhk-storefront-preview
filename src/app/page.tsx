import { getStorefrontCatalog } from "@/lib/fourthwall";
import { StorefrontClient } from "@/components/StorefrontClient";

export default async function HomePage() {
  const catalog = await getStorefrontCatalog();
  return <StorefrontClient catalog={catalog} />;
}
