"use client";

import {
  CheckCircle2,
  ClipboardList,
  Hammer,
  Layers,
  MessageCircle,
  Paintbrush,
  PanelTop,
  Phone,
  Ruler,
  Truck,
} from "lucide-react";
import { PRIMARY_PHONE, WHATSAPP_NUMBER } from "@/data/catalog";

interface InstallationServiceProps {
  lang: "en" | "ne";
}

export default function InstallationService({
  lang,
}: InstallationServiceProps) {
  const isNe = lang === "ne";

  const services = [
    {
      icon: <Layers className="h-6 w-6" />,
      title: isNe ? "फल्स सिलिङ फिटिङ" : "False Ceiling Fitting",
      subtitle: isNe
        ? "Gypsum Board, Designer Tile र T-Grid"
        : "Gypsum Board, Ceiling Tiles & T-Grid",
      desc: isNe
        ? "घर, बेडरूम, लिभिङ रूम र अफिसको लागि मजबुत र आधुनिक फल्स सिलिङ पूरा फिटिङ सहित।"
        : "Clean, level false ceiling framing, boarding, LED cutouts, and finishing for homes and offices.",
      points: isNe
        ? ["Gypsum & PVC सिलिङ", "वाटरप्रुफ बाथरुम बोर्ड", "LED प्रोफाइल कटिङ"]
        : ["Gypsum & Tile Ceilings", "Waterproof Wet-Area Boards", "Clean Light Cutouts"],
      waText: isNe
        ? "नमस्ते ARK Decor Center, मलाई फल्स सिलिङ (सामान + फिटिङ) को जानकारी र अनुमानित रेट चाहियो।"
        : "Hello ARK Decor Center, I need details and an estimate for False Ceiling (Material + Fitting).",
    },
    {
      icon: <PanelTop className="h-6 w-6" />,
      title: isNe ? "भित्ता प्यानल र TV युनिट" : "Wall Panels & TV Unit",
      subtitle: isNe
        ? "PVC Panel, WPC Louver र Charcoal Sheet"
        : "PVC Panels, WPC Louvers & Charcoal Sheets",
      desc: isNe
        ? "ओसिलो भित्ता छोप्ने र कोठा वा शोरूमलाई तुरुन्त लक्जरी लुक दिने प्यानल फिटिङ सेवा।"
        : "Fast, low-mess wall cladding for living rooms, TV walls, showrooms, clinics, and damp walls.",
      points: isNe
        ? ["WPC र Charcoal लुभर", "PVC वाटरप्रुफ प्यानल", "छिटो र सफा फिटिङ"]
        : ["WPC & Charcoal Louvers", "Waterproof PVC Panels", "Fast, Clean Installation"],
      waText: isNe
        ? "नमस्ते ARK Decor Center, मलाई Wall Panel / TV Unit (सामान + फिटिङ) को जानकारी र रेट चाहियो।"
        : "Hello ARK Decor Center, I need details and an estimate for Wall Panels / TV Unit (Material + Fitting).",
    },
    {
      icon: <Paintbrush className="h-6 w-6" />,
      title: isNe ? "पुट्टी, POP, बुट्टा र पेन्ट" : "Putty, POP & Painting",
      subtitle: isNe
        ? "Cornice Butta, प्राइमर र Jasmine Paints"
        : "Cornice Butta, Primers & Jasmine Paints",
      desc: isNe
        ? "नयाँ वा पुरानो कोठाको भित्ता र छतमा चिल्लो फिनिसिङ, कोर्निस बुट्टा र टिकाउ पेन्टिङ।"
        : "Smooth wall putty finishing, decorative Cornice Butta moldings, primer, and durable paintwork.",
      points: isNe
        ? ["चिल्लो Wall Putty बेस", "Cornice Butta डिजाइन", "Interior / Exterior पेन्ट"]
        : ["Smooth Wall Putty Base", "Decorative Cornice Butta", "Interior & Exterior Paints"],
      waText: isNe
        ? "नमस्ते ARK Decor Center, मलाई Wall Putty, Cornice Butta र Painting (सामान + काम) को जानकारी चाहियो।"
        : "Hello ARK Decor Center, I need details for Putty, Cornice Butta & Painting (Material + Work).",
    },
  ];

  const steps = [
    {
      num: "01",
      icon: <Ruler className="h-5 w-5" />,
      title: isNe ? "कोठाको नाप वा फोटो" : "Share Room Size",
      desc: isNe
        ? "कोठाको लम्बाइ-चौडाइ वा फोटो WhatsApp गर्नुहोस्।"
        : "Send room measurements or a quick photo on WhatsApp.",
    },
    {
      num: "02",
      icon: <ClipboardList className="h-5 w-5" />,
      title: isNe ? "साइट भिजिट र रेट" : "Site Visit & Quote",
      desc: isNe
        ? "सामान मात्र वा फिटिङ सहितको स्पष्ट रेट तय गर्नुहोस्।"
        : "Choose material-only or full material + fitting quotation.",
    },
    {
      num: "03",
      icon: <Truck className="h-5 w-5" />,
      title: isNe ? "सामान डेलिभरी" : "Site Delivery",
      desc: isNe
        ? "चितवन र नारायणगढमा समयमै सबै सही सामग्री पठाइन्छ।"
        : "Complete boards, frames, hardware, and paint delivered on time.",
    },
    {
      num: "04",
      icon: <Hammer className="h-5 w-5" />,
      title: isNe ? "फिटिङ र ह्यान्डओभर" : "Fitting & Handover",
      desc: isNe
        ? "अनुभवी मिस्त्रीद्वारा सफा काम र समयमै ह्यान्डओभर।"
        : "Skilled team completes clean installation ready to use.",
    },
  ];

  const mainWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isNe
      ? "नमस्ते ARK Decor Center, मलाई सामान + फिटिङ सेवा (Site Visit / Estimate) को लागि कुरा गर्नु थियो।"
      : "Hello ARK Decor Center, I would like to ask about Material + Installation service and a site visit estimate."
  )}`;

  return (
    <section
      id="installation"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0E161A] text-white shadow-xl">
        <div className="bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_48%)] p-6 sm:p-10">
          {/* Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F3D98B] ring-1 ring-[#D4AF37]/40">
                {isNe
                  ? "सामान + फिटिङ सेवा"
                  : "Supply + Full Installation"}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {isNe
                  ? "सामान मात्र होइन — घर र अफिसमै फिटिङ पनि गर्छौं"
                  : "We Don't Just Supply — We Install It For You"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {isNe
                  ? "मिस्त्री अलग खोज्ने र सामान कम-बढी हुने झन्झट समाप्त। अशोक जयसवालजीको टिमले नारायणगढ र चितवनमा होलसेल सामान र दक्ष फिटिङ सेवा एउटै छानामुनि दिन्छ।"
                  : "Skip the hassle of coordinating separate workers and material runs. ARK Decor Center supplies genuine materials and arranges complete fitting across Narayangadh & Chitwan."}
              </p>
            </div>

            <a
              href={mainWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8C96B] px-5 py-3 text-sm font-bold text-[#0E161A] shadow-md transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {isNe ? "साइट भिजिट बुक गर्नुहोस्" : "Book Site Estimate"}
              </span>
            </a>
          </div>

          {/* 3 Service Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#D4AF37]/50 hover:bg-white/[0.07]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D98B] ring-1 ring-[#D4AF37]/35">
                  {service.icon}
                </div>

                <h3 className="mt-4 text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#F3D98B]">
                  {service.subtitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {service.desc}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-200">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F3D98B]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    service.waText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-bold text-[#F3D98B] transition-colors hover:bg-[#D4AF37] hover:text-[#0E161A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>
                    {isNe ? "WhatsApp मा सोध्नुहोस्" : "Ask Estimate on WhatsApp"}
                  </span>
                </a>
              </div>
            ))}
          </div>

          {/* 4-Step Process Bar */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1215]/70 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F3D98B]">
              {isNe ? "काम कसरी हुन्छ?" : "How It Works"}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0E161A]">
                    {step.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-[#F3D98B]">
                      STEP {step.num}
                    </p>
                    <h4 className="text-sm font-bold text-white">
                      {step.title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Direct Call Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-300 sm:text-sm">
            <p>
              {isNe
                ? "नयाँ घर, कोठा रेनोभेसन, अफिस, शोरूम वा क्याफे — चितवनभरि सेवा।"
                : "New homes, room renovations, offices, showrooms & cafes across Chitwan."}
            </p>
            <a
              href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-bold text-[#F3D98B] hover:underline"
            >
              <Phone className="h-4 w-4" />
              <span>{PRIMARY_PHONE}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}