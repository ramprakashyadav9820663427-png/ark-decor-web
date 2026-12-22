import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { CATALOG } from "@/data/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return CATALOG.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = CATALOG.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found | ARK Decor Center",
    };
  }

  return {
    title: `${product.name} | ARK Decor Center Narayangadh`,
    description: product.description,
    openGraph: {
      title: `${product.name} - ARK Decor Center`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = CATALOG.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const related = CATALOG.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, 4);

  return <ProductDetailClient product={product} related={related} />;
}