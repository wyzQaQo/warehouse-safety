import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/views/ProductDetailView";
import { products, getProductBySlug } from "@/data/products";
import { buildProductMetadata } from "@/lib/i18n";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildProductMetadata(
    "en",
    product.id,
    product.name,
    product.description,
    product.image,
    product.imageAlt
  );
}

export default async function EnglishProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailView locale="en" product={product} />;
}
