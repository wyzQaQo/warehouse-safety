import type { Metadata } from "next";
import ProductsView from "@/components/views/ProductsView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "products");

export default function EnglishProductsPage() {
  return <ProductsView locale="en" />;
}
