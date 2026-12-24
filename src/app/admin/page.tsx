"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";

interface AdminProduct {
  _id: string;
  slug: string;
  name: string;
  nameNe?: string;
  subtitle?: string;
  category: string;
  image: string;
  description?: string;
  price: number | null;
  unit?: string;
  badge?: string;
  createdAt?: string;
}

const CATEGORY_OPTIONS = [
  "Boards & Ceilings",
  "Wall Panels & ACP",
  "Paints & Primers",
  "Wall Finish & Decor",
  "Hardware & Tools",
];

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  // Login state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Dashboard state
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // New product form
  const [name, setName] = useState("");
  const [nameNe, setNameNe] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("Sheet");
  const [badge, setBadge] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/admin/products", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.products)) {
        setProducts(data.products);
      }
    } catch {
      setStatusMsg({ type: "err", text: "Could not load products." });
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/login", { cache: "no-store" });
        const data = await res.json();
        if (data?.authenticated) {
          setAuthenticated(true);
          loadProducts();
        }
      } catch {
        setAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    }
    checkSession();
  }, [loadProducts]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data?.error || "Login failed");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      loadProducts();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setProducts([]);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data?.url) {
        setStatusMsg({
          type: "err",
          text: data?.error || "Image upload failed.",
        });
        return;
      }
      setImageUrl(data.url);
      setStatusMsg({ type: "ok", text: "Photo uploaded to Cloudinary!" });
    } catch {
      setStatusMsg({ type: "err", text: "Upload failed. Check connection." });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (!name.trim() || !imageUrl.trim()) {
      setStatusMsg({
        type: "err",
        text: "Product name and photo are required.",
      });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          nameNe: nameNe.trim(),
          subtitle: subtitle.trim(),
          category,
          price: price.trim() === "" ? null : Number(price),
          unit: unit.trim() || "Unit",
          badge: badge.trim(),
          description: description.trim(),
          image: imageUrl.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({
          type: "err",
          text: data?.error || "Failed to save product.",
        });
        return;
      }

      setStatusMsg({ type: "ok", text: "Product saved to MongoDB!" });
      setName("");
      setNameNe("");
      setSubtitle("");
      setPrice("");
      setBadge("");
      setDescription("");
      setImageUrl("");
      loadProducts();
    } catch {
      setStatusMsg({ type: "err", text: "Could not save product." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" from database?`)) return;
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setStatusMsg({ type: "err", text: "Delete failed." });
        return;
      }
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setStatusMsg({ type: "ok", text: `Deleted "${title}".` });
    } catch {
      setStatusMsg({ type: "err", text: "Delete request failed." });
    }
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0E161A] text-white">
        <Loader2 className="h-7 w-7 animate-spin text-[#D4AF37]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0E161A] px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#111A1E] p-7 shadow-2xl sm:p-9">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#F3D98B] ring-1 ring-[#D4AF37]/40">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              ARK Decor Admin
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Protected Owner Panel • Narayangadh, Chitwan
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-white/15 bg-[#0B1215] px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError ? (
              <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-300">
                {loginError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-5 py-3 text-sm font-bold text-[#0E161A] shadow-md transition-opacity hover:opacity-95 disabled:opacity-60"
            >
              {loginLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              <span>{loginLoading ? "Checking..." : "Unlock Admin Panel"}</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-slate-400 hover:text-[#F3D98B]"
            >
              ← Back to arkdecorcenter.shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#0E161A]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/30 bg-[#0E161A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37] font-bold text-[#0E161A]">
              A
            </div>
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                ARK Decor Admin Panel
              </h1>
              <p className="text-[11px] text-[#F3D98B]">
                MongoDB + Cloudinary Live
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:border-[#D4AF37]"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-500/15 px-3 py-2 text-xs font-bold text-red-200 ring-1 ring-red-500/30 hover:bg-red-500 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">DB Products</p>
            <p className="mt-1 text-2xl font-bold text-[#0E161A]">
              {products.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">Categories</p>
            <p className="mt-1 text-2xl font-bold text-[#0E161A]">
              {CATEGORY_OPTIONS.length}
            </p>
          </div>
          <div className="col-span-2 rounded-2xl border border-[#D4AF37]/40 bg-[#FDF8E7] p-4 shadow-sm sm:col-span-1">
            <p className="text-xs font-semibold text-[#7A5E14]">Security</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#0E161A]">
              <ShieldCheck className="h-4 w-4 text-[#15803D]" />
              Protected Session
            </p>
          </div>
        </div>

        {/* Status Banner */}
        {statusMsg ? (
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
              statusMsg.type === "ok"
                ? "border border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border border-red-300 bg-red-50 text-red-700"
            }`}
          >
            {statusMsg.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : null}
            <span>{statusMsg.text}</span>
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Add Product Form */}
          <section className="rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-[#8A6D1F]" />
              <h2 className="text-lg font-bold">Add New Product</h2>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              {/* Photo Upload */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Product Photo *
                </label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37]/60 bg-[#FAF8F3] p-4 text-center transition-colors hover:bg-[#FDF8E7]">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="h-36 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <>
                      {uploading ? (
                        <Loader2 className="h-7 w-7 animate-spin text-[#8A6D1F]" />
                      ) : (
                        <ImagePlus className="h-7 w-7 text-[#8A6D1F]" />
                      )}
                      <span className="mt-2 text-xs font-bold text-[#0E161A]">
                        {uploading
                          ? "Uploading to Cloudinary..."
                          : "Tap to Upload JPG / PNG / WebP"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Max 5 MB
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Gypsum Board"
                    className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Name (Nepali)
                  </label>
                  <input
                    type="text"
                    value={nameNe}
                    onChange={(e) => setNameNe(e.target.value)}
                    placeholder="जिप्सम बोर्ड"
                    className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Short Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. 4x8 ft Ceiling Sheet"
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Rate (NPR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="Sheet"
                    className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Badge
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Popular"
                    className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write product details..."
                  className="w-full rounded-xl border border-[#DDD7C9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving || uploading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E161A] px-5 py-3 text-sm font-bold text-[#F3D98B] shadow-md transition-colors hover:bg-[#1B2A32] disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                <span>{saving ? "Saving..." : "Save Product"}</span>
              </button>
            </form>
          </section>

          {/* Saved Products List */}
          <section className="rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-[#8A6D1F]" />
                <h2 className="text-lg font-bold">Saved Products (MongoDB)</h2>
              </div>
              <button
                type="button"
                onClick={loadProducts}
                className="rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-1.5 text-xs font-bold hover:border-[#D4AF37]"
              >
                Refresh
              </button>
            </div>

            {loadingProducts ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-[#8A6D1F]" />
              </div>
            ) : products.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D4AF37]/50 bg-[#FAF8F3] px-4 py-12 text-center">
                <p className="text-sm font-bold text-[#0E161A]">
                  No database products yet
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Add your first product on the left — your 30 static store
                  products remain safe and live.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {products.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-3 rounded-2xl border border-[#EFECE4] bg-[#FAF8F3] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#0E161A]">
                        {item.name}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {item.category}
                        {item.unit ? ` • ${item.unit}` : ""}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#7A5E14]">
                        {item.price !== null
                          ? `NPR ${item.price}`
                          : "Rate on WhatsApp"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id, item.name)}
                      aria-label={`Delete ${item.name}`}
                      className="shrink-0 rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-600 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
