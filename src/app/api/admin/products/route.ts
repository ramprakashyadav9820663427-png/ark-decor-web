import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { isAdminAuthenticated } from "@/lib/adminAuth";

function makeSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ products });
  } catch {
    return NextResponse.json(
      { error: "Failed to load products from database" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const image = typeof body?.image === "string" ? body.image.trim() : "";

    if (!name || !category || !image) {
      return NextResponse.json(
        { error: "Name, category, and image are required" },
        { status: 400 }
      );
    }

    const rawSlug =
      typeof body?.slug === "string" && body.slug.trim() ? body.slug : name;
    const slug = makeSlug(rawSlug) || `product-${Date.now()}`;

    const rawPrice = body?.price;
    let price: number | null = null;
    if (rawPrice !== "" && rawPrice !== null && rawPrice !== undefined) {
      const parsed = Number(rawPrice);
      if (Number.isFinite(parsed) && parsed >= 0) {
        price = parsed;
      }
    }

    await connectDB();

    const product = await Product.create({
      slug,
      name,
      nameNe: typeof body?.nameNe === "string" ? body.nameNe.trim() : "",
      subtitle: typeof body?.subtitle === "string" ? body.subtitle.trim() : "",
      subtitleNe:
        typeof body?.subtitleNe === "string" ? body.subtitleNe.trim() : "",
      category,
      categoryNe:
        typeof body?.categoryNe === "string" ? body.categoryNe.trim() : "",
      image,
      description:
        typeof body?.description === "string" ? body.description.trim() : "",
      descriptionNe:
        typeof body?.descriptionNe === "string" ? body.descriptionNe.trim() : "",
      price,
      unit: typeof body?.unit === "string" && body.unit.trim() ? body.unit.trim() : "Unit",
      unitNe:
        typeof body?.unitNe === "string" && body.unitNe.trim()
          ? body.unitNe.trim()
          : "एकाइ",
      badge: typeof body?.badge === "string" ? body.badge.trim() : "",
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err: unknown) {
    const code =
      typeof err === "object" && err !== null && "code" in err
        ? (err as { code?: number }).code
        : undefined;
    if (code === 11000) {
      return NextResponse.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to save product" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const image = typeof body?.image === "string" ? body.image.trim() : "";

    if (!id || !name || !category || !image) {
      return NextResponse.json(
        { error: "ID, name, category, and image are required" },
        { status: 400 }
      );
    }

    const rawPrice = body?.price;
    let price: number | null = null;
    if (rawPrice !== "" && rawPrice !== null && rawPrice !== undefined) {
      const parsed = Number(rawPrice);
      if (Number.isFinite(parsed) && parsed >= 0) {
        price = parsed;
      }
    }

    await connectDB();

    const updated = await Product.findByIdAndUpdate(
      id,
      {
        name,
        nameNe: typeof body?.nameNe === "string" ? body.nameNe.trim() : "",
        subtitle: typeof body?.subtitle === "string" ? body.subtitle.trim() : "",
        subtitleNe:
          typeof body?.subtitleNe === "string" ? body.subtitleNe.trim() : "",
        category,
        categoryNe:
          typeof body?.categoryNe === "string" ? body.categoryNe.trim() : "",
        image,
        description:
          typeof body?.description === "string" ? body.description.trim() : "",
        descriptionNe:
          typeof body?.descriptionNe === "string" ? body.descriptionNe.trim() : "",
        price,
        unit:
          typeof body?.unit === "string" && body.unit.trim()
            ? body.unit.trim()
            : "Unit",
        unitNe:
          typeof body?.unitNe === "string" && body.unitNe.trim()
            ? body.unitNe.trim()
            : "एकाइ",
        badge: typeof body?.badge === "string" ? body.badge.trim() : "",
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product: updated }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Product id is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
