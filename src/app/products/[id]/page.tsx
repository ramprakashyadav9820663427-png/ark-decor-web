import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import {
  CATALOG,
  CATEGORIES,
  type CatalogProduct,
  type CategoryId,
} from "@/data/catalog";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = true;

export function generateStaticParams() {
  return CATALOG.map((product) => ({
    id: product.id,
  }));
}

function mapDbDocToProduct(doc: Record<string, unknown>, fallbackId: string): CatalogProduct {
  const name = typeof doc.name === "string" ? doc.name.trim() : "Product";
  const id =
    (typeof doc.slug === "string" && doc.slug.trim()) ||
    (typeof doc.id === "string" && doc.id.trim()) ||
    fallbackId;

  const rawCategory =
    typeof doc.category === "string" ? doc.category.trim() : "Boards & Ceilings";
  const matchedCat = CATEGORIES.find((c) => c.id === rawCategory);
  const category: Exclude<CategoryId, "All"> =
    matchedCat && matchedCat.id !== "All" ? matchedCat.id : "Boards & Ceilings";

  const image =
    (typeof doc.image === "string" && doc.image.trim()) ||
    (typeof doc.imageUrl === "string" && doc.imageUrl.trim()) ||
    "/images/ark-banner.jpg";

  const nameNe =
    typeof doc.nameNe === "string" && doc.nameNe.trim()
      ? doc.nameNe.trim()
      : name;
  const subtitle =
    typeof doc.subtitle === "string" ? doc.subtitle.trim() : "";
  const subtitleNe =
    typeof doc.subtitleNe === "string" && doc.subtitleNe.trim()
      ? doc.subtitleNe.trim()
      : subtitle;
  const description =
    typeof doc.description === "string" ? doc.description.trim() : "";
  const descriptionNe =
    typeof doc.descriptionNe === "string" && doc.descriptionNe.trim()
      ? doc.descriptionNe.trim()
      : description;
  const unit =
    typeof doc.unit === "string" && doc.unit.trim() ? doc.unit.trim() : "Unit";
  const badge =
    typeof doc.badge === "string" && doc.badge.trim()
      ? doc.badge.trim()
      : undefined;

  return {
    id,
    name,
    nameNe,
    subtitle,
    subtitleNe,
    category,
    categoryNe: matchedCat ? matchedCat.labelNe : category,
    description,
    descriptionNe,
    unit,
    image,
    badge,
    price: typeof doc.price === "number" ? doc.price : undefined,
  } as CatalogProduct;
}

async function findProductById(id: string): Promise<CatalogProduct | null> {
  const staticProduct = CATALOG.find((item) => item.id === id);
  if (staticProduct) return staticProduct;

  try {
    await connectDB();
    const doc = await Product.findOne({ slug: id }).lean();
    if (!doc) return null;
    return mapDbDocToProduct(doc as unknown as Record<string, unknown>, id);
  } catch (error) {
    console.error("Error loading product detail from MongoDB:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await findProductById(id);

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
  const product = await findProductById(id);

  if (!product) {
    notFound();
  }

  const related = CATALOG.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, 4);

  return <ProductDetailClient product={product} related={related} />;
}

