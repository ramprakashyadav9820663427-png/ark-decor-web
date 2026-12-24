import mongoose, { Schema, type Model, type Document } from "mongoose";

export interface IProduct extends Document {
  slug: string;
  name: string;
  nameNe: string;
  subtitle: string;
  subtitleNe: string;
  category: string;
  categoryNe: string;
  image: string;
  description: string;
  descriptionNe: string;
  price: number | null;
  unit: string;
  unitNe: string;
  badge: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    nameNe: { type: String, default: "", trim: true },
    subtitle: { type: String, default: "", trim: true },
    subtitleNe: { type: String, default: "", trim: true },
    category: { type: String, required: true, trim: true },
    categoryNe: { type: String, default: "", trim: true },
    image: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    descriptionNe: { type: String, default: "", trim: true },
    price: { type: Number, default: null },
    unit: { type: String, default: "Unit", trim: true },
    unitNe: { type: String, default: "एकाइ", trim: true },
    badge: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
