"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Layers,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";

const CATEGORY_OPTIONS = [
  { id: "Boards & Ceilings", ne: "बोर्ड र सिलिङ" },
  { id: "Wall Panels & ACP", ne: "वाल प्यानल र ACP" },
  { id: "Paints & Primers", ne: "पेन्ट र प्राइमर" },
  { id: "Wall Finish & Decor", ne: "वाल फिनिस र डेकोर" },
  { id: "Hardware & Tools", ne: "हार्डवेयर र टूल्स" },
];

interface AdminProduct {
  _id: string;
  slug: string;
  name: string;
  nameNe?: string;
  subtitle?: string;
  subtitleNe?: string;
  category: string;
  categoryNe?: string;
  image: string;
  description?: string;
  descriptionNe?: string;
  price?: number | null;
  unit?: string;
  unitNe?: string;
  badge?: string;
  createdAt?: string;
}

const EMPTY_FORM = {
  name: "",
  nameNe: "",
  category: "Boards & Ceilings",
  subtitle: "",
  price: "",
  unit: "Length",
  badge: "",
  description: "",
  image: "",
};

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const showStatus = (type: "success" | "error", text: string) => {
    setStatusMsg({ type, text });
    window.setTimeout(() => {
      setStatusMsg((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  };

  const fetchProducts = async () => {
    setListLoading(true);
    try {
      const res = await fetch("/api/admin/products", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setProducts(Array.isArray(data?.products) ? data.products : []);
      setAuthenticated(true);
    } catch {
      showStatus("error", "Products load karne me dikkat aayi.");
    } finally {
      setListLoading(false);
      setAuthChecked(true);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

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
        setLoginError(data?.error || "Wrong password. Please try again.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      await fetchProducts();
    } catch {
      setLoginError("Server error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    document.cookie =
      "ark_admin_session=; path=/; max-age=0; samesite=strict";
    setAuthenticated(false);
    setProducts([]);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data?.url) {
        showStatus("error", data?.error || "Photo upload failed.");
        return;
      }
      setForm((prev) => ({ ...prev, image: data.url }));
      showStatus("success", "Photo Cloudinary par upload ho gayi!");
    } catch {
      showStatus("error", "Photo upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.image.trim()) {
      showStatus("error", "Pehle product ki photo upload karein.");
      return;
    }
    if (!form.name.trim()) {
      showStatus("error", "Product ka naam (English) zaroori hai.");
      return;
    }

    setSaving(true);
    try {
      const catObj = CATEGORY_OPTIONS.find((c) => c.id === form.category);
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        name: form.name.trim(),
        nameNe: form.nameNe.trim(),
        category: form.category,
        categoryNe: catObj?.ne || "",
        subtitle: form.subtitle.trim(),
        price: form.price.trim() === "" ? null : Number(form.price),
        unit: form.unit.trim() || "Unit",
        badge: form.badge.trim(),
        description: form.description.trim(),
        image: form.image.trim(),
      };

      const res = await fetch("/api/admin/products", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        showStatus("error", data?.error || "Save failed. Please try again.");
        return;
      }

      if (editingId) {
        setProducts((prev) =>
          prev.map((p) => (p._id === editingId ? data.product : p))
        );
        showStatus("success", "Product update ho gaya! Live site par dikhega.");
      } else {
        setProducts((prev) => [data.product, ...prev]);
        showStatus("success", "Naya product save ho gaya! Live site par aa gaya.");
      }

      setEditingId(null);
      setForm(EMPTY_FORM);
    } catch {
      showStatus("error", "Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleStartEdit = (product: AdminProduct) => {
    setEditingId(product._id);
    setForm({
      name: product.name || "",
      nameNe: product.nameNe || "",
      category: product.category || "Boards & Ceilings",
      subtitle: product.subtitle || "",
      price:
        typeof product.price === "number" && Number.isFinite(product.price)
          ? String(product.price)
          : "",
      unit: product.unit || "Unit",
      badge: product.badge || "",
      description: product.description || "",
      image: product.image || "",
    });
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (product: AdminProduct) => {
    const ok = window.confirm(
      `Kya aap "${product.name}" ko pakka delete karna chahte hain?`
    );
    if (!ok) return;

    try {
      const res = await fetch(
        `/api/admin/products?id=${encodeURIComponent(product._id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        showStatus("error", "Delete failed.");
        return;
      }
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
      if (editingId === product._id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      showStatus("success", `"${product.name}" delete ho gaya.`);
    } catch {
      showStatus("error", "Delete error.");
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat =
        filterCategory === "All" || p.category === filterCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const hay = [p.name, p.nameNe, p.subtitle, p.category, p.badge]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [products, searchQuery, filterCategory]);

  const whatsappRateCount = useMemo(
    () => products.filter((p) => p.price === null || p.price === undefined).length,
    [products]
  );

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0E161A] text-white">
        <Loader2 className="h-7 w-7 animate-spin text-[#D4AF37]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0E161A] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#131F25] p-8 text-white shadow-2xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37] text-xl font-extrabold text-[#0E161A]">
              A
            </div>
            <div>
              <h1 className="text-xl font-bold">ARK Decor Admin</h1>
              <p className="text-xs text-[#F3D98B]">
                Secure Store Manager • Narayangadh
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#0E161A] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                />
              </div>
            </div>

            {loginError ? (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {loginError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] py-3 text-sm font-bold text-[#0E161A] transition hover:opacity-95 disabled:opacity-60"
            >
              {loginLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              <span>Login to Admin Panel</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#0E161A]">
      {/* Top Luxury Header */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/30 bg-[#0E161A] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-lg font-extrabold text-[#0E161A]">
              A
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight sm:text-lg">
                ARK Decor Admin Panel
              </h1>
              <p className="text-[11px] font-medium text-[#F3D98B]">
                Easy Product Manager • MongoDB + Cloudinary Live
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Smart Summary Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">DB Products</p>
            <p className="mt-1 text-2xl font-extrabold text-[#0E161A]">
              {products.length}
            </p>
            <p className="text-[11px] text-slate-500">+ 30 static live items</p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">Categories</p>
              <Layers className="h-4 w-4 text-[#8A6D1F]" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-[#0E161A]">
              {CATEGORY_OPTIONS.length}
            </p>
            <p className="text-[11px] text-slate-500">Active store groups</p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">
                WhatsApp Rate
              </p>
              <MessageCircle className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-[#0E161A]">
              {whatsappRateCount}
            </p>
            <p className="text-[11px] text-slate-500">Items without fixed NPR</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FDF8E7] p-4 shadow-sm">
            <p className="text-xs font-semibold text-[#8A6D1F]">Security</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#0E161A]">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Protected Session
            </p>
            <p className="mt-0.5 text-[11px] text-[#8A6D1F]">
              Safe auto-logout cookie
            </p>
          </div>
        </div>

        {/* Status Toast Banner */}
        {statusMsg ? (
          <div
            className={`mb-5 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm ${
              statusMsg.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-red-300 bg-red-50 text-red-700"
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {statusMsg.text}
            </span>
            <button
              type="button"
              onClick={() => setStatusMsg(null)}
              className="rounded-lg p-1 hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Add / Edit Product Form + Live Preview */}
          <div ref={formTopRef} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#0E161A]">
                  {editingId ? (
                    <>
                      <Pencil className="h-5 w-5 text-[#8A6D1F]" />
                      Edit Product
                    </>
                  ) : (
                    <>
                      <Plus className="h-5 w-5 text-[#8A6D1F]" />
                      Add New Product
                    </>
                  )}
                </h2>
                {editingId ? (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
                  >
                    Cancel Edit
                  </button>
                ) : null}
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                {/* 1. Photo Upload */}
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0E161A]">
                    1. Product Photo *{" "}
                    <span className="font-normal text-slate-500">
                      (JPG/PNG/WebP, max 5 MB)
                    </span>
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#D4AF37]/60 bg-[#FAF8F2] p-3 text-center transition hover:border-[#D4AF37] hover:bg-[#FDF8E7]"
                  >
                    {form.image ? (
                      <div className="relative w-full">
                        <img
                          src={form.image}
                          alt="Preview"
                          className="h-44 w-full rounded-xl object-cover"
                        />
                        <span className="mt-2 inline-block rounded-lg bg-[#0E161A] px-3 py-1 text-[11px] font-bold text-[#F3D98B]">
                          {uploading ? "Uploading..." : "Tap to Change Photo"}
                        </span>
                      </div>
                    ) : (
                      <div className="py-8">
                        {uploading ? (
                          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#8A6D1F]" />
                        ) : (
                          <ImagePlus className="mx-auto h-8 w-8 text-[#8A6D1F]" />
                        )}
                        <p className="mt-2 text-xs font-bold text-[#0E161A]">
                          {uploading
                            ? "Uploading to Cloudinary..."
                            : "Tap to Upload Product Photo"}
                        </p>
                      </div>
                    )}
                  </button>
                </div>

                {/* 2. Name EN / NE */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#0E161A]">
                      2. Name (English) *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g. GI Ceiling Channel"
                      required
                      className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#0E161A]">
                      Name (Nepali)
                    </label>
                    <input
                      type="text"
                      value={form.nameNe}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, nameNe: e.target.value }))
                      }
                      placeholder="उदा. जी.आई. च्यानल"
                      className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* 3. Category */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0E161A]">
                    3. Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-2.5 text-sm font-medium focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id} ({c.ne})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Subtitle */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0E161A]">
                    4. Short Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subtitle: e.target.value }))
                    }
                    placeholder="e.g. Rust-Resistant Metal Framing"
                    className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* 5. Rate / Unit / Badge */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#0E161A]">
                      5. Rate (NPR)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={form.price}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, price: e.target.value }))
                      }
                      placeholder="Optional"
                      className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-2.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#0E161A]">
                      Unit
                    </label>
                    <input
                      type="text"
                      value={form.unit}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, unit: e.target.value }))
                      }
                      placeholder="Sheet"
                      className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-2.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#0E161A]">
                      Badge
                    </label>
                    <input
                      type="text"
                      value={form.badge}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, badge: e.target.value }))
                      }
                      placeholder="Popular"
                      className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-2.5 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <p className="-mt-2 text-[11px] text-slate-500">
                  Tip: Rate खाली छोड़ने पर वेबसाइट पर अपने-आप{" "}
                  <strong>Rate on WhatsApp</strong> दिखेगा।
                </p>

                {/* 6. Description */}
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0E161A]">
                    6. Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Write product details..."
                    className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-2.5 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E161A] py-3 text-sm font-bold text-[#F3D98B] shadow-md transition hover:bg-[#1B2A32] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : editingId ? (
                    <Pencil className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  <span>
                    {editingId ? "Save Changes" : "Save New Product"}
                  </span>
                </button>
              </form>
            </div>

            {/* Live Website Card Preview */}
            <div className="rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#8A6D1F]">
                Live Preview (Website par aisa dikhega)
              </p>
              <div className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-[#FCFBF8]">
                <div className="relative h-40 w-full bg-slate-100">
                  {form.image ? (
                    <img
                      src={form.image}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-slate-400">
                      Photo preview
                    </div>
                  )}
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0E161A]/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {form.category}
                  </span>
                  {form.badge ? (
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-bold text-[#0E161A]">
                      {form.badge}
                    </span>
                  ) : null}
                </div>
                <div className="p-3.5">
                  <p className="truncate text-sm font-bold text-[#0E161A]">
                    {form.name || "Product Name"}
                  </p>
                  <p className="truncate text-xs text-[#8A6D1F]">
                    {form.subtitle || "Short subtitle here"}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-xs">
                    <span className="rounded-lg bg-[#FDF8E7] px-2 py-1 font-bold text-[#8A6D1F]">
                      {form.price ? `NPR ${form.price}` : "Rate on WhatsApp"}
                    </span>
                    <span className="font-semibold text-slate-500">
                      {form.unit || "Unit"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Saved Products with Search + Category Filter */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5E0D5] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#0E161A]">
                  Saved Products (MongoDB)
                </h2>
                <button
                  type="button"
                  onClick={fetchProducts}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3 py-1.5 text-xs font-bold text-[#0E161A] hover:bg-[#EFECE4]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${listLoading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
              </div>

              {/* Search Box */}
              <div className="relative mb-3">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search saved products (English / Nepali)..."
                  className="w-full rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] py-2.5 pl-10 pr-9 text-sm focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              {/* Category Filter Pills */}
              <div className="mb-5 flex flex-wrap gap-1.5">
                {["All", ...CATEGORY_OPTIONS.map((c) => c.id)].map((cat) => {
                  const active = filterCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilterCategory(cat)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        active
                          ? "bg-[#0E161A] text-[#F3D98B]"
                          : "border border-[#E5E0D5] bg-[#F8F6F1] text-slate-600 hover:border-[#D4AF37]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Product List */}
              {filteredProducts.length > 0 ? (
                <div className="space-y-3">
                  {filteredProducts.map((product) => (
                    <div
                      key={product._id}
                      className={`flex flex-col gap-3 rounded-2xl border p-3 transition sm:flex-row sm:items-center sm:justify-between ${
                        editingId === product._id
                          ? "border-[#D4AF37] bg-[#FDF8E7]/60"
                          : "border-[#E5E0D5] bg-[#FCFBF8] hover:border-[#D4AF37]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-16 w-16 shrink-0 rounded-xl border border-[#E5E0D5] object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="truncate text-sm font-bold text-[#0E161A]">
                              {product.name}
                            </p>
                            {product.badge ? (
                              <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold text-[#8A6D1F]">
                                {product.badge}
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs text-slate-500">
                            {product.category} • {product.unit || "Unit"}
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#8A6D1F]">
                            {typeof product.price === "number"
                              ? `NPR ${product.price}`
                              : "Rate on WhatsApp"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <a
                          href={`/products/${product.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Live Page"
                          className="inline-flex items-center gap-1 rounded-xl border border-[#E5E0D5] bg-white px-2.5 py-2 text-xs font-bold text-[#0E161A] hover:border-[#D4AF37]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">Live</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleStartEdit(product)}
                          title="Edit Product"
                          className="inline-flex items-center gap-1 rounded-xl border border-[#D4AF37]/50 bg-[#FDF8E7] px-2.5 py-2 text-xs font-bold text-[#8A6D1F] hover:bg-[#D4AF37] hover:text-[#0E161A]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          title="Delete Product"
                          className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#D4AF37]/50 bg-[#FAF8F2] px-4 py-14 text-center">
                  <p className="text-sm font-bold text-[#0E161A]">
                    No matching products found
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try clearing the search/filter or add a new product on the
                    left.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
