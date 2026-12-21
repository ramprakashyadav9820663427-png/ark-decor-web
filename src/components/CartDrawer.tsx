"use client";

import { useState } from "react";
import {
  X,
  ShoppingBag,
  Trash2,
  MessageCircle,
  Copy,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { SHOP_CONFIG } from "@/data/products";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  variant: string;
  unitLabel: string;
  image: string;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [waNumber, setWaNumber] = useState(SHOP_CONFIG.primaryWhatsApp);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const buildOrderMessage = () => {
    const siteUrl =
      typeof window !== "undefined" &&
      window.location.origin.startsWith("http") &&
      !window.location.hostname.includes("localhost")
        ? window.location.origin
        : "";

    const lines = [
      `Namaste ${SHOP_CONFIG.businessName}!`,
      "I would like to order / get the best rate for:",
      "",
    ];

    if (items.length === 0) {
      lines.push("(General inquiry about interior & board materials)");
    } else {
      items.forEach((item, idx) => {
        lines.push(
          `${idx + 1}. *${item.name}* — ${item.variant} (Qty: ${item.qty} ${item.unitLabel})`
        );
        if (siteUrl) {
          lines.push(`   Photo: ${siteUrl}${item.image}`);
        }
      });
    }

    lines.push("");
    lines.push(`Customer Name: ${customerName.trim() || "Walk-in / Online"}`);
    lines.push(`Delivery Location: ${deliveryArea.trim() || "Chitwan"}`);
    lines.push("Sent via ARK Decor Center Website");
    return lines.join("\n");
  };

  const handleCheckout = () => {
    const msg = buildOrderMessage();
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopy = async () => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close Order List"
        className="absolute inset-0 bg-[#0b181d]/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 bg-[#102127] text-white flex items-center justify-between border-b border-[#d4af5a]/25">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#d4af5a]" />
            <div>
              <h2 className="font-serif font-bold text-lg leading-none">
                Your Order List
              </h2>
              <p className="text-[11px] text-white/65 mt-0.5">
                {items.reduce((s, i) => s + i.qty, 0)} total items selected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-[#f7f5f0]">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3 shadow-sm">
                <ShoppingBag className="w-6 h-6 text-slate-400" />
              </div>
              <p className="font-bold text-[#102127]">
                Your order list is empty
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Tap &ldquo;Add List&rdquo; on any board, putty, P.O.P. or cornice
                butta to send a combined WhatsApp order.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm flex items-center gap-3"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1b3a44] to-[#102127] text-[#d4af5a] font-serif font-bold text-xs flex items-center justify-center text-center px-1 shrink-0 overflow-hidden">
                  <span>{item.name.slice(0, 3).toUpperCase()}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-[#102127] truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {item.variant}
                  </div>

                  <div className="mt-2 inline-flex items-center gap-2 bg-[#f7f5f0] rounded-full px-1.5 py-0.5 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#102127] transition"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-[#102127] min-w-[52px] text-center">
                      {item.qty} {item.unitLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#102127] transition"
                      aria-label="Increase"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.key)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-white space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your Name"
              className="px-3 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-xs font-medium outline-none focus:border-[#1b3a44]"
            />
            <input
              type="text"
              value={deliveryArea}
              onChange={(e) => setDeliveryArea(e.target.value)}
              placeholder="Area (e.g. Bharatpur)"
              className="px-3 py-2.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-xs font-medium outline-none focus:border-[#1b3a44]"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="font-semibold">Send to:</span>
            {SHOP_CONFIG.displayPhones.map((phone, i) => {
              const full =
                i === 0
                  ? SHOP_CONFIG.primaryWhatsApp
                  : SHOP_CONFIG.secondaryWhatsApp;
              return (
                <label
                  key={phone}
                  className="inline-flex items-center gap-1 cursor-pointer font-medium"
                >
                  <input
                    type="radio"
                    name="waRecipient"
                    value={full}
                    checked={waNumber === full}
                    onChange={() => setWaNumber(full)}
                    className="accent-emerald-600"
                  />
                  <span>{phone}</span>
                </label>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.99]"
          >
            <MessageCircle className="w-4.5 h-4.5" />
            Send Order on WhatsApp
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Message
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2.5 rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition"
            >
              Clear
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}