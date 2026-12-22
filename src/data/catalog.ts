export const WHATSAPP_NUMBER = "9779804244395";
export const PRIMARY_PHONE = "+977 9804244395";
export const SECONDARY_PHONE = "+977 9855040444";
export const LANDLINE_NUMBER = "056-596904";

export type CategoryId =
  | "All"
  | "Boards & Ceilings"
  | "Wall Panels & ACP"
  | "Paints & Primers"
  | "Wall Finish & Decor"
  | "Hardware & Tools";

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  labelNe: string;
  shortDesc: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "All",
    label: "All Products",
    labelNe: "सबै प्रोडक्ट",
    shortDesc: "30 items",
  },
  {
    id: "Boards & Ceilings",
    label: "Boards & Ceilings",
    labelNe: "बोर्ड र सिलिङ",
    shortDesc: "9 items",
  },
  {
    id: "Wall Panels & ACP",
    label: "Wall Panels & ACP",
    labelNe: "वाल प्यानल र ACP",
    shortDesc: "5 items",
  },
  {
    id: "Paints & Primers",
    label: "Paints & Primers",
    labelNe: "पेन्ट्स र प्राइमर",
    shortDesc: "8 items",
  },
  {
    id: "Wall Finish & Decor",
    label: "Wall Finish & Decor",
    labelNe: "वाल फिनिस र डेकोर",
    shortDesc: "4 items",
  },
  {
    id: "Hardware & Tools",
    label: "Hardware & Tools",
    labelNe: "हार्डवेयर र सामग्री",
    shortDesc: "4 items",
  },
];

export interface CatalogProduct {
  id: string;
  name: string;
  nameNe: string;
  subtitle: string;
  subtitleNe: string;
  category: Exclude<CategoryId, "All">;
  categoryNe: string;
  image: string;
  description: string;
  descriptionNe: string;
  price: number | null;
  unit: string;
  unitNe: string;
  badge?: string;
  highlights: string[];
  highlightsNe: string[];
  bestFor: string;
  bestForNe: string;
  specs: { label: string; value: string }[];
}

export const CATALOG: CatalogProduct[] = [
  // --- 1. BOARDS & CEILINGS (9) ---
  {
    id: "cement-board",
    name: "Cement Board",
    nameNe: "सिमेन्ट बोर्ड",
    subtitle: "Heavy-Duty Fiber Cement Sheet",
    subtitleNe: "बलियो फाइबर सिमेन्ट सिट",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/cement-board.jpg",
    description:
      "Strong, weather-resistant fiber cement boards engineered for partitions, wall cladding, and exterior applications.",
    descriptionNe:
      "पार्टिसन, भित्ता क्ल्याडिङ र बाहिरी प्रयोगको लागि बलियो र मौसम प्रतिरोधी फाइबर सिमेन्ट बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Popular",
    highlights: [
      "Weather & moisture resistant build",
      "High strength for durable partitions",
      "Suitable for interior and exterior walls",
    ],
    highlightsNe: [
      "मौसम र नमी प्रतिरोधी",
      "बलियो र टिकाउ पार्टिसनको लागि",
      "भित्री र बाहिरी दुवै भित्तामा उपयुक्त",
    ],
    bestFor: "Partitions, Exterior Cladding, Wet Areas",
    bestForNe: "पार्टिसन, बाहिरी भित्ता, ओसिलो ठाउँ",
    specs: [
      { label: "Category", value: "Boards & Ceilings" },
      { label: "Material", value: "Fiber Cement" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "waterproof-board",
    name: "Waterproof Board",
    nameNe: "वाटरप्रुफ बोर्ड",
    subtitle: "Moisture-Safe Interior & Wet-Area Board",
    subtitleNe: "नमी र पानीबाट सुरक्षित बोर्ड",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/waterproof-board.jpg",
    description:
      "Moisture-resistant boards ideal for kitchens, bathrooms, basements, and damp walls where ordinary boards swell.",
    descriptionNe:
      "भान्सा, बाथरुम, बेसमेन्ट र ओसिलो भित्ताको लागि विशेष पानी-नमी प्रतिरोधी बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Moisture Safe",
    highlights: [
      "Built to resist dampness and swelling",
      "Long life in humid spaces",
      "Smooth surface ready for finishing",
    ],
    highlightsNe: [
      "ओसिलोपन र फुल्ने समस्याबाट सुरक्षित",
      "लामो समय टिकाउ",
      "फिनिसिङको लागि सफा सतह",
    ],
    bestFor: "Bathrooms, Kitchens, Damp Walls",
    bestForNe: "बाथरुम, भान्सा, ओसिलो भित्ता",
    specs: [
      { label: "Category", value: "Boards & Ceilings" },
      { label: "Feature", value: "Moisture Resistant" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    nameNe: "जिप्सम बोर्ड",
    subtitle: "Smooth False Ceiling & Partition Sheet",
    subtitleNe: "फल्स सिलिङ र पार्टिसन सिट",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/gypsum-board.jpg",
    description:
      "Lightweight, ultra-smooth gypsum boards for modern false ceilings, LED cove lighting, and neat interior partitions.",
    descriptionNe:
      "आधुनिक फल्स सिलिङ, LED कोभ लाइट र सफा पार्टिसनको लागि हलुका र चिल्लो जिप्सम बोर्ड।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    badge: "Best Seller",
    highlights: [
      "Smooth paint-ready surface",
      "Lightweight for fast ceiling framing",
      "Perfect for cove lights and modern rooms",
    ],
    highlightsNe: [
      "पेन्ट गर्न तयार चिल्लो सतह",
      "छिटो जडान गर्न सकिने हलुका सिट",
      "आधुनिक लाइट डिजाइनको लागि उत्कृष्ट",
    ],
    bestFor: "Living Rooms, Bedrooms, Offices",
    bestForNe: "बैठक कोठा, बेडरुम, अफिस",
    specs: [
      { label: "Category", value: "Boards & Ceilings" },
      { label: "Finish", value: "Smooth Paper-Faced" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "tiles-board",
    name: "Tiles Board (2×2 Ceiling Tile)",
    nameNe: "टाइल्स बोर्ड (२×२ सिलिङ टाइल)",
    subtitle: "Modular Grid False Ceiling Tile",
    subtitleNe: "मोड्युलर ग्रिड फल्स सिलिङ टाइल",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/tiles-board.jpg",
    description:
      "Neat 2×2 modular ceiling tile boards designed for offices, showrooms, shops, and clean commercial interiors.",
    descriptionNe:
      "अफिस, शोरुम, पसल र कमर्सियल ठाउँको लागि सफा २×२ मोड्युलर सिलिङ टाइल्स बोर्ड।",
    price: null,
    unit: "Box / Piece",
    unitNe: "बक्स / पिस",
    highlights: [
      "Clean uniform grid look",
      "Easy access for wiring & maintenance",
      "Quick installation on T-Grid channels",
    ],
    highlightsNe: [
      "सफा र आकर्षक ग्रिड लुक",
      "वायिरिङ र मर्मतको लागि सजिलो",
      "T-Grid मा छिटो फिट हुने",
    ],
    bestFor: "Offices, Showrooms, Clinics, Shops",
    bestForNe: "अफिस, शोरुम, क्लिनिक, पसल",
    specs: [
      { label: "Size Class", value: "2×2 Modular Grid" },
      { label: "Category", value: "Boards & Ceilings" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "smart-ceiling-tile",
    name: "Smart Ceiling Vinyl Laminated Tile",
    nameNe: "स्मार्ट सिलिङ विनाइल ल्यामिनेटेड टाइल",
    subtitle: "595×595×8mm • 10 Pcs/Box",
    subtitleNe: "५९५×५९५×८ मिमि • १० पिस/बक्स",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/smart-ceiling-tile.jpg",
    description:
      "Vinyl laminated gypsum ceiling tiles in 595×595×8mm specification, packed 10 pieces per box for easy grid ceiling setup.",
    descriptionNe:
      "५९५×५९५×८ मिमि साइजमा आउने विनाइल ल्यामिनेटेड जिप्सम सिलिङ टाइल — सफा गर्न र लगाउन सजिलो।",
    price: null,
    unit: "Box (10 Pcs)",
    unitNe: "बक्स (१० पिस)",
    badge: "In Stock",
    highlights: [
      "Specification: 595×595×8mm",
      "Quantity: 10 pieces per box",
      "Vinyl laminated easy-clean finish",
    ],
    highlightsNe: [
      "साइज: ५९५×५९५×८ मिमि",
      "१ बक्समा १० पिस",
      "विनाइल ल्यामिनेटेड सफा सतह",
    ],
    bestFor: "Commercial Ceilings, Showrooms, Homes",
    bestForNe: "कमर्सियल सिलिङ, शोरुम, घर",
    specs: [
      { label: "Brand", value: "Smart Ceiling" },
      { label: "Size", value: "595×595×8mm" },
      { label: "Packing", value: "10 Pcs / Box" },
    ],
  },
  {
    id: "axis-gyp-tile",
    name: "Axis Gyp Tiles (PVC Laminated)",
    nameNe: "एक्सिस जिप टाइल्स (PVC ल्यामिनेटेड)",
    subtitle: "Design No. 238 • PVC Laminated Ceiling Tile",
    subtitleNe: "डिजाइन नं. २३८ • PVC ल्यामिनेटेड टाइल",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/axis-gyp-tile.jpg",
    description:
      "PVC laminated gypsum ceiling tiles from Axis Gyp Tiles (Design No. 238) delivering clean looks and lasting performance.",
    descriptionNe:
      "एक्सिस जिप टाइल्सको डिजाइन नं. २३८ PVC ल्यामिनेटेड जिप्सम सिलिङ टाइल — सफा र आधुनिक लुकको लागि।",
    price: null,
    unit: "Box",
    unitNe: "बक्स",
    badge: "Popular Brand",
    highlights: [
      "Brand: Axis Gyp Tiles",
      "Design No. 238 pattern available",
      "PVC laminated surface resists dust",
    ],
    highlightsNe: [
      "ब्रान्ड: एक्सिस जिप टाइल्स",
      "डिजाइन नं. २३८ उपलब्ध",
      "धुलो र दागबाट सुरक्षित सतह",
    ],
    bestFor: "Offices, Banks, Halls, Showrooms",
    bestForNe: "अफिस, बैंक, हल, शोरुम",
    specs: [
      { label: "Brand", value: "Axis Gyp Tiles" },
      { label: "Design No.", value: "238" },
      { label: "Finish", value: "PVC Laminated" },
    ],
  },
  {
    id: "designer-ceiling-tiles",
    name: "Designer Printed Gypsum Ceiling Tiles",
    nameNe: "डिजाइनर प्रिन्टेड जिप्सम सिलिङ टाइल्स",
    subtitle: "Floral, Sky & Geometric Patterns",
    subtitleNe: "फ्लोरल, स्काई र जियोमेट्रिक डिजाइन",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/designer-ceiling-tiles.jpg",
    description:
      "Eye-catching printed ceiling tile designs including floral, sky cloud, pebble, and dotted modern patterns.",
    descriptionNe:
      "फूल, आकाश, बादल र आधुनिक डटेड प्याटर्नमा उपलब्ध आकर्षक प्रिन्टेड सिलिङ टाइल्स।",
    price: null,
    unit: "Box / Piece",
    unitNe: "बक्स / पिस",
    badge: "Decorative",
    highlights: [
      "Multiple decorative prints in stock",
      "Brightens living rooms & showrooms",
      "Fits standard 2×2 ceiling grids",
    ],
    highlightsNe: [
      "विभिन्न आकर्षक प्रिन्ट डिजाइनहरू",
      "कोठा र शोरुमलाई उज्यालो र सुन्दर बनाउने",
      "सामान्य २×२ ग्रिडमा सजिलै फिट हुने",
    ],
    bestFor: "Shops, Salons, Reception, Living Rooms",
    bestForNe: "पसल, सैलुन, रिसेप्सन, बैठक कोठा",
    specs: [
      { label: "Type", value: "Printed Decorative Tile" },
      { label: "Fit", value: "Standard 2×2 Grid" },
      { label: "Patterns", value: "Floral, Sky, Geometric" },
    ],
  },
  {
    id: "cement-fiber-tile",
    name: "Cement Fiber Ceiling Tiles",
    nameNe: "सिमेन्ट फाइबर सिलिङ टाइल्स",
    subtitle: "High-Strength 10 Pcs/Box Ceiling Tiles",
    subtitleNe: "हाई-स्ट्रेन्थ सिलिङ टाइल (१० पिस/बक्स)",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/cement-fiber-tile.jpg",
    description:
      "Durable cement fiber ceiling tiles packed 10 pcs per box for high-moisture and long-life commercial installations.",
    descriptionNe:
      "अधिक टिकाउपन र नमी भएको ठाउँको लागि बलियो सिमेन्ट फाइबर सिलिङ टाइल्स (१० पिस/बक्स)।",
    price: null,
    unit: "Box (10 Pcs)",
    unitNe: "बक्स (१० पिस)",
    highlights: [
      "Tough cement fiber construction",
      "Better durability in damp areas",
      "10 pieces per sealed box",
    ],
    highlightsNe: [
      "बलियो सिमेन्ट फाइबर निर्माण",
      "ओसिलो ठाउँमा लामो टिकाउपन",
      "१ बक्समा १० पिस",
    ],
    bestFor: "Kitchens, Semi-Outdoor, Commercial Areas",
    bestForNe: "भान्सा, सेमी-आउटडोर, कमर्सियल ठाउँ",
    specs: [
      { label: "Material", value: "Cement Fiber" },
      { label: "Packing", value: "10 Pcs / Box" },
      { label: "Category", value: "Boards & Ceilings" },
    ],
  },
  {
    id: "axis-t-grid",
    name: "Axis T-Grids & GI Ceiling Channel",
    nameNe: "एक्सिस टि-ग्रिड र GI सिलिङ च्यानल",
    subtitle: "Main Tee, Cross Tee & GI Framing",
    subtitleNe: "मेन टि, क्रस टि र GI फ्रेमिङ",
    category: "Boards & Ceilings",
    categoryNe: "बोर्ड र सिलिङ",
    image: "/images/axis-t-grid.jpg",
    description:
      "Complete metal framing system with Axis T-Grids and GI profiles for sturdy 2×2 tile and gypsum false ceilings.",
    descriptionNe:
      "२×२ टाइल र जिप्सम फल्स सिलिङलाई बलियोसँग अड्याउनको लागि एक्सिस टि-ग्रिड र GI प्रोफाइल सेट।",
    price: null,
    unit: "Length / Box",
    unitNe: "लेन्थ / बक्स",
    highlights: [
      "Rigid rust-resistant metal framing",
      "Precision locking for neat grid alignment",
      "Compatible with standard 2×2 tiles",
    ],
    highlightsNe: [
      "खिया नलाग्ने बलियो मेटल फ्रेमिङ",
      "सिधा र सफा सिलिङ अलाइनमेन्ट",
      "सबै २×२ टाइल्ससँग मिल्ने",
    ],
    bestFor: "False Ceiling Structure & Support",
    bestForNe: "फल्स सिलिङ संरचना र सपोर्ट",
    specs: [
      { label: "Brand", value: "Axis T-Grids" },
      { label: "Type", value: "GI Profile / T-Grid" },
      { label: "Application", value: "Ceiling Framing" },
    ],
  },

  // --- 2. WALL PANELS & ACP (5) ---
  {
    id: "pvc-wall-panel",
    name: "PVC Wall & Ceiling Panels",
    nameNe: "PVC वाल र सिलिङ प्यानल",
    subtitle: "Marble, Wood & Floral Waterproof Panels",
    subtitleNe: "मार्बल, वुड र फ्लोरल वाटरप्रुफ प्यानल",
    category: "Wall Panels & ACP",
    categoryNe: "वाल प्यानल र ACP",
    image: "/images/pvc-wall-panel.jpg",
    description:
      "Water-resistant decorative PVC panels in marble, wooden, and floral finishes for quick, clean wall & ceiling makeovers.",
    descriptionNe:
      "मार्बल, वुड र फ्लोरल डिजाइनमा आउने वाटरप्रुफ PVC प्यानल — भित्ता र सिलिङलाई छिटो आकर्षक बनाउने।",
    price: null,
    unit: "Piece / Panel",
    unitNe: "पिस / प्यानल",
    badge: "Trending",
    highlights: [
      "Quick clean installation over damp walls",
      "Easy to wipe & maintain",
      "Wide range of wood, marble & floral shades",
    ],
    highlightsNe: [
      "ओसिलो भित्तामा पनि छिटो जडान",
      "पुछेर सफा गर्न एकदम सजिलो",
      "मार्बल, वुड र फ्लोरल रङहरू उपलब्ध",
    ],
    bestFor: "Bedrooms, TV Walls, Damp Rooms",
    bestForNe: "बेडरुम, टिभी वाल, ओसिलो कोठा",
    specs: [
      { label: "Material", value: "PVC" },
      { label: "Styles", value: "Marble, Wood, Floral" },
      { label: "Feature", value: "Water Resistant" },
    ],
  },
  {
    id: "wpc-louver-panel",
    name: "WPC Louver Fluted Panels",
    nameNe: "WPC लुभर फ्लुटेड प्यानल",
    subtitle: "Luxury Fluted Wood-Finish Interior Panels",
    subtitleNe: "लक्जरी वुडन-फिनिस फ्लुटेड प्यानल",
    category: "Wall Panels & ACP",
    categoryNe: "वाल प्यानल र ACP",
    image: "/images/wpc-louver-panel.jpg",
    description:
      "Modern fluted WPC louver panels that instantly transform TV units, reception backdrops, and luxury ceilings.",
    descriptionNe:
      "टिभी युनिट, रिसेप्सन र लक्जरी सिलिङलाई आधुनिक लुक दिने फ्लुटेड WPC लुभर प्यानल।",
    price: null,
    unit: "Piece / Panel",
    unitNe: "पिस / प्यानल",
    badge: "Luxury Pick",
    highlights: [
      "Rich architectural fluted texture",
      "Moisture & termite resistant",
      "Seamless vertical or ceiling layout",
    ],
    highlightsNe: [
      "प्रिमियम आर्किटेक्चरल फ्लुटेड टेक्स्चर",
      "नमी र धमिराबाट सुरक्षित",
      "भित्ता र सिलिङ दुवैमा आकर्षक",
    ],
    bestFor: "TV Units, Feature Walls, Showrooms",
    bestForNe: "टिभी युनिट, फिचर वाल, शोरुम",
    specs: [
      { label: "Material", value: "WPC (Wood Plastic Composite)" },
      { label: "Finish", value: "Fluted Louver" },
      { label: "Use", value: "Walls & Ceilings" },
    ],
  },
  {
    id: "charcoal-louvers-panel",
    name: "Trinox Charcoal Louvers Panel",
    nameNe: "ट्रिनोक्स चारकोल लुभर्स प्यानल",
    subtitle: "Seamless Premium Charcoal Panel Series",
    subtitleNe: "सिमलेस प्रिमियम चारकोल प्यानल",
    category: "Wall Panels & ACP",
    categoryNe: "वाल प्यानल र ACP",
    image: "/images/charcoal-louvers-panel.jpg",
    description:
      "Trinox charcoal louver panels featuring seamless wood, marble, and dark luxury patterns for standout interiors.",
    descriptionNe:
      "वुड, मार्बल र डार्क लक्जरी प्याटर्नमा उपलब्ध ट्रिनोक्स चारकोल लुभर्स प्यानल।",
    price: null,
    unit: "Piece / Panel",
    unitNe: "पिस / प्यानल",
    badge: "New Arrival",
    highlights: [
      "Multiple Trinox sample shades in showroom",
      "Seamless modern joint look",
      "Ideal for executive offices & lounges",
    ],
    highlightsNe: [
      "शोरुममा ट्रिनोक्सका धेरै शेड उपलब्ध",
      "सिमलेस आधुनिक जोइन्ट लुक",
      "अफिस, होटल र लक्जरी घरको लागि उत्कृष्ट",
    ],
    bestFor: "Executive Offices, Lounges, Feature Walls",
    bestForNe: "अफिस, लाउन्ज, फिचर वाल",
    specs: [
      { label: "Brand", value: "Trinox" },
      { label: "Type", value: "Charcoal Louvers Panel" },
      { label: "Patterns", value: "Seamless Wood & Marble" },
    ],
  },
  {
    id: "acp-sheet",
    name: "ACP Sheet (Aluminium Composite Panel)",
    nameNe: "ACP सिट (आल्मुनियम कम्पोजिट प्यानल)",
    subtitle: "Weatherproof Exterior Cladding Sheet",
    subtitleNe: "मौसम प्रतिरोधी बाहिरी क्ल्याडिङ सिट",
    category: "Wall Panels & ACP",
    categoryNe: "वाल प्यानल र ACP",
    image: "/images/acp-sheet.jpg",
    description:
      "Sleek aluminium composite panels ideal for showroom fronts, building facades, signboards, and modern cladding.",
    descriptionNe:
      "शोरुम फ्रन्ट, बिल्डिङ बाहिरी भाग र साइनबोर्डको लागि टिकाउ आल्मुनियम कम्पोजिट प्यानल।",
    price: null,
    unit: "Sheet",
    unitNe: "सिट",
    highlights: [
      "Durable against sun and rain",
      "Flat, sleek architectural appearance",
      "Widely used for shop fronts & signage",
    ],
    highlightsNe: [
      "घाम र पानीबाट सुरक्षित",
      "चिल्लो र आधुनिक बाहिरी लुक",
      "पसल फ्रन्ट र साइनबोर्डमा लोकप्रिय",
    ],
    bestFor: "Showroom Fronts, Facades, Signboards",
    bestForNe: "शोरुम फ्रन्ट, बिल्डिङ फसाड, साइनबोर्ड",
    specs: [
      { label: "Material", value: "Aluminium Composite" },
      { label: "Use", value: "Exterior & Interior Cladding" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "aluminium-frame",
    name: "Aluminium Sliding Window & Frame",
    nameNe: "आल्मुनियम स्लाइडिङ झ्याल र फ्रेम",
    subtitle: "Durable Glass & Mesh Partition Frames",
    subtitleNe: "टिकाउ सिसा र जाली पार्टिसन फ्रेम",
    category: "Wall Panels & ACP",
    categoryNe: "वाल प्यानल र ACP",
    image: "/images/aluminium-frame.jpg",
    description:
      "Corrosion-resistant aluminium frames and sliding window setups with glass and mosquito mesh options.",
    descriptionNe:
      "खिया नलाग्ने आल्मुनियम फ्रेम र स्लाइडिङ झ्याल — सिसा र जाली दुवै विकल्पमा।",
    price: null,
    unit: "Sq. Ft. / Set",
    unitNe: "वर्ग फिट / सेट",
    highlights: [
      "Rust-free aluminium construction",
      "Low maintenance & smooth sliding",
      "Custom sizes available on order",
    ],
    highlightsNe: [
      "खिया नलाग्ने बलियो आल्मुनियम",
      "सजिलै स्लाइड हुने र कम मर्मत",
      "अर्डर अनुसार विभिन्न साइज उपलब्ध",
    ],
    bestFor: "Homes, Offices, Shop Partitions",
    bestForNe: "घर, अफिस, पसल पार्टिसन",
    specs: [
      { label: "Material", value: "Aluminium" },
      { label: "Type", value: "Sliding Window / Partition" },
      { label: "Options", value: "Glass & Mesh" },
    ],
  },

  // --- 3. PAINTS & PRIMERS (8) ---
  {
    id: "jasmine-exterior-primer",
    name: "Jasmine Paints Exterior Cement Primer",
    nameNe: "ज्यास्मिन एक्सटेरियर सिमेन्ट प्राइमर",
    subtitle: "ALWAYS Series • 20 Ltr Bucket",
    subtitleNe: "ALWAYS सिरिज • २० लिटर बाल्टी",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-exterior-primer.jpg",
    description:
      "Jasmine Paints ALWAYS Exterior Cement Primer (20 Ltr) provides strong grip and weather protection before exterior painting.",
    descriptionNe:
      "बाहिरी भित्तामा पेन्ट गर्नुअघि बलियो पकड र मौसम सुरक्षाको लागि ज्यास्मिन ALWAYS एक्सटेरियर सिमेन्ट प्राइमर (२० लिटर)।",
    price: null,
    unit: "Bucket (20 Ltr)",
    unitNe: "बाल्टी (२० लिटर)",
    badge: "20 Ltr",
    highlights: [
      "Brand: Jasmine Paints (ALWAYS)",
      "Designed for exterior masonry walls",
      "Improves topcoat durability & finish",
    ],
    highlightsNe: [
      "ब्रान्ड: ज्यास्मिन पेन्ट्स (ALWAYS)",
      "बाहिरी भित्ताको लागि विशेष",
      "पेन्टको टिकाउपन र चमक बढाउने",
    ],
    bestFor: "Exterior House Walls & Boundary Walls",
    bestForNe: "घरको बाहिरी भित्ता र पर्खाल",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Pack Size", value: "20 Liters" },
      { label: "Use", value: "Exterior Cement Primer" },
    ],
  },
  {
    id: "jasmine-interior-primer",
    name: "Jasmine Paints Interior Cement Primer",
    nameNe: "ज्यास्मिन इन्टेरियर सिमेन्ट प्राइमर",
    subtitle: "ALWAYS Series • 20 Ltr Bucket",
    subtitleNe: "ALWAYS सिरिज • २० लिटर बाल्टी",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-interior-primer.jpg",
    description:
      "Jasmine Paints ALWAYS Interior Cement Primer (20 Ltr) creates a smooth, uniform base coat to reduce paint consumption.",
    descriptionNe:
      "भित्री भित्तामा चिल्लो र समान बेस कोटको लागि ज्यास्मिन ALWAYS इन्टेरियर सिमेन्ट प्राइमर (२० लिटर)।",
    price: null,
    unit: "Bucket (20 Ltr)",
    unitNe: "बाल्टी (२० लिटर)",
    badge: "20 Ltr",
    highlights: [
      "Brand: Jasmine Paints (ALWAYS)",
      "Smooth sealing base for interior walls",
      "Helps final emulsion spread evenly",
    ],
    highlightsNe: [
      "ब्रान्ड: ज्यास्मिन पेन्ट्स (ALWAYS)",
      "भित्री भित्तामा चिल्लो बेस कोट",
      "पेन्टको खपत कम गर्न मद्दत गर्ने",
    ],
    bestFor: "Interior Plastered & Putty Walls",
    bestForNe: "भित्री प्लास्टर र पुट्टी भित्ता",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Pack Size", value: "20 Liters" },
      { label: "Use", value: "Interior Cement Primer" },
    ],
  },
  {
    id: "jasmine-synthetic-primer",
    name: "Jasmine Paints Synthetic Primer",
    nameNe: "ज्यास्मिन सिन्थेटिक प्राइमर",
    subtitle: "ALWAYS Series • 500 ml Metal/Wood Can",
    subtitleNe: "ALWAYS सिरिज • ५०० मि.लि. टिन",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-synthetic-primer.jpg",
    description:
      "Compact 500 ml synthetic primer from Jasmine Paints ALWAYS for protecting wood and metal surfaces before enamel painting.",
    descriptionNe:
      "इनामेल पेन्ट गर्नुअघि काठ र फलामलाई खिया र नमीबाट बचाउने ज्यास्मिन सिन्थेटिक प्राइमर (५०० मि.लि.)।",
    price: null,
    unit: "Can (500 ml)",
    unitNe: "टिन (५०० मि.लि.)",
    highlights: [
      "Ideal for doors, grills & metal frames",
      "Helps prevent rust and peeling",
      "Easy-to-handle 500 ml tin",
    ],
    highlightsNe: [
      "ढोका, ग्रिल र मेटल फ्रेमको लागि उपयुक्त",
      "खिया लाग्नबाट बचाउने",
      "प्रयोग गर्न सजिलो ५०० मि.लि. टिन",
    ],
    bestFor: "Wood Doors, Iron Grills, Metal Frames",
    bestForNe: "काठका ढोका, ग्रिल, फलामको फ्रेम",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Pack Size", value: "500 ml" },
      { label: "Type", value: "Synthetic Primer" },
    ],
  },
  {
    id: "jasmine-majolica",
    name: "Jasmine Paints Majolica Interior Emulsion",
    nameNe: "ज्यास्मिन मजोलिका इन्टेरियर इमल्सन",
    subtitle: "Smooth Interior Wall Emulsion",
    subtitleNe: "चिल्लो इन्टेरियर वाल इमल्सन",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-majolica.jpg",
    description:
      "Rich, smooth interior emulsion from Jasmine Paints Majolica designed to give living rooms and bedrooms a clean modern glow.",
    descriptionNe:
      "बैठक कोठा र बेडरुमलाई सफा र आधुनिक लुक दिने ज्यास्मिन मजोलिका इन्टेरियर इमल्सन पेन्ट।",
    price: null,
    unit: "Bucket",
    unitNe: "बाल्टी",
    highlights: [
      "Even, smooth interior finish",
      "Multiple shade codes available",
      "Trusted Jasmine Paints quality",
    ],
    highlightsNe: [
      "समान र चिल्लो भित्री फिनिस",
      "विभिन्न शेड कोडहरू उपलब्ध",
      "भरपर्दो ज्यास्मिन पेन्ट्स क्वालिटी",
    ],
    bestFor: "Living Rooms, Bedrooms, Hallways",
    bestForNe: "बैठक कोठा, बेडरुम, करिडोर",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Series", value: "Majolica" },
      { label: "Type", value: "Interior Emulsion" },
    ],
  },
  {
    id: "jasmine-home-trime",
    name: "Jasmine Paints Home & Trime Luxury Emulsion",
    nameNe: "ज्यास्मिन होम एन्ड ट्राइम लक्जरी इमल्सन",
    subtitle: "Premium Luxury Interior Emulsion",
    subtitleNe: "प्रिमियम लक्जरी इन्टेरियर इमल्सन",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-home-trime.jpg",
    description:
      "Premium luxury interior emulsion by Jasmine Paints offering a refined, rich sheen for standout modern walls.",
    descriptionNe:
      "आधुनिक भित्तालाई उच्चस्तरीय चमक र फिनिस दिने ज्यास्मिन होम एन्ड ट्राइम लक्जरी इन्टेरियर इमल्सन।",
    price: null,
    unit: "Bucket (4 Ltr+)",
    unitNe: "बाल्टी (४ लि.+)",
    badge: "Luxury",
    highlights: [
      "Premium luxury interior wall finish",
      "Rich color depth & smooth feel",
      "Available in curated showroom shades",
    ],
    highlightsNe: [
      "प्रिमियम लक्जरी इन्टेरियर फिनिस",
      "गाढा र सफा रङको चमक",
      "विभिन्न रङहरू शोरुममा उपलब्ध",
    ],
    bestFor: "Feature Rooms, Master Bedrooms, Offices",
    bestForNe: "मास्टर बेडरुम, बैठक कोठा, अफिस",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Series", value: "Home & Trime" },
      { label: "Type", value: "Luxury Interior Emulsion" },
    ],
  },
  {
    id: "jasmine-royal-glaze",
    name: "Jasmine Paints Royal Glaze Exterior Emulsion",
    nameNe: "ज्यास्मिन रोयल ग्लेज एक्सटेरियर इमल्सन",
    subtitle: "Weather-Shield Exterior Paint",
    subtitleNe: "मौसम प्रतिरोधी एक्सटेरियर पेन्ट",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/jasmine-royal-glaze.jpg",
    description:
      "Protective exterior emulsion from Jasmine Paints Royal Glaze built to resist harsh sunlight, rain, and dust.",
    descriptionNe:
      "घाम, पानी र धुलोबाट बाहिरी भित्ताको रक्षा गर्ने ज्यास्मिन रोयल ग्लेज एक्सटेरियर इमल्सन।",
    price: null,
    unit: "Bucket",
    unitNe: "बाल्टी",
    highlights: [
      "Strong outdoor weather protection",
      "Fresh bright finish on facades",
      "Long-lasting exterior color retention",
    ],
    highlightsNe: [
      "घाम र वर्षाबाट बलियो सुरक्षा",
      "बाहिरी भित्तामा उज्यालो फिनिस",
      "लामो समय रङ टिक्ने",
    ],
    bestFor: "Exterior House Facades & Compound Walls",
    bestForNe: "घरको बाहिरी भाग र कम्पाउन्ड वाल",
    specs: [
      { label: "Brand", value: "Jasmine Paints" },
      { label: "Series", value: "Royal Glaze" },
      { label: "Type", value: "Exterior Emulsion" },
    ],
  },
  {
    id: "american-interior-emulsion",
    name: "American Paints GLOBAL Interior Emulsion",
    nameNe: "अमेरिकन पेन्ट्स ग्लोबल इन्टेरियर इमल्सन",
    subtitle: "Reliable 20 Ltr Interior Paint Bucket",
    subtitleNe: "भरपर्दो २० लिटर इन्टेरियर पेन्ट बाल्टी",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/american-interior-emulsion.jpg",
    description:
      "American Paints GLOBAL Interior Emulsion (20 Ltr) for dependable coverage and clean everyday interior wall finishes.",
    descriptionNe:
      "सफा फिनिस र भरपर्दो कभरेजको लागि अमेरिकन पेन्ट्स ग्लोबल इन्टेरियर इमल्सन (२० लिटर)।",
    price: null,
    unit: "Bucket (20 Ltr)",
    unitNe: "बाल्टी (२० लिटर)",
    badge: "20 Ltr",
    highlights: [
      "Brand: American Paints (GLOBAL)",
      "Ideal for full-home & commercial painting",
      "Smooth application and neat coverage",
    ],
    highlightsNe: [
      "ब्रान्ड: अमेरिकन पेन्ट्स (GLOBAL)",
      "पूरा घर र अफिस पेन्टिङको लागि उपयुक्त",
      "चिल्लो र राम्रो कभरेज",
    ],
    bestFor: "Homes, Apartments, Commercial Rooms",
    bestForNe: "घर, फ्ल्याट, कमर्सियल कोठा",
    specs: [
      { label: "Brand", value: "American Paints" },
      { label: "Pack Size", value: "20 Liters" },
      { label: "Type", value: "Interior Emulsion" },
    ],
  },
  {
    id: "enamel-paint",
    name: "Synthetic Enamel Paint (1 Ltr / 4 Ltr)",
    nameNe: "सिन्थेटिक इनामेल पेन्ट (१ लि. / ४ लि.)",
    subtitle: "Glossy Wood & Metal Finish",
    subtitleNe: "काठ र फलामको लागि चमकदार पेन्ट",
    category: "Paints & Primers",
    categoryNe: "पेन्ट्स र प्राइमर",
    image: "/images/enamel-paint.jpg",
    description:
      "High-gloss synthetic enamel paint suitable for wooden doors, windows, railings, shutters, and metal grills.",
    descriptionNe:
      "काठका ढोका, झ्याल, रेलिङ, सटर र फलामको ग्रिलको लागि चमकदार सिन्थेटिक इनामेल पेन्ट।",
    price: null,
    unit: "Can (1L / 4L)",
    unitNe: "टिन (१ लि. / ४ लि.)",
    highlights: [
      "Tough glossy protective finish",
      "Washable & stain resistant surface",
      "Available in 1 Ltr & 4 Ltr packs",
    ],
    highlightsNe: [
      "बलियो र चमकदार फिनिस",
      "धुन मिल्ने र दाग नलाग्ने सतह",
      "१ लिटर र ४ लिटरमा उपलब्ध",
    ],
    bestFor: "Doors, Windows, Grills, Shutters",
    bestForNe: "ढोका, झ्याल, ग्रिल, सटर",
    specs: [
      { label: "Type", value: "Synthetic Enamel" },
      { label: "Pack Sizes", value: "1 Ltr / 4 Ltr" },
      { label: "Finish", value: "High Gloss" },
    ],
  },

  // --- 4. WALL FINISH & DECOR (4) ---
  {
    id: "cornice-butta",
    name: "Cornice Butta (Floral POP Molding)",
    nameNe: "कार्निस बुट्टा (फ्लोरल POP मोल्डिङ)",
    subtitle: "Hand-Crafted Decorative Ceiling Molding",
    subtitleNe: "आकर्षक बुट्टादार सिलिङ मोल्डिङ",
    category: "Wall Finish & Decor",
    categoryNe: "वाल फिनिस र डेकोर",
    image: "/images/carnis-butta.jpg",
    description:
      "Intricately molded floral ceiling cornice butta designed to give living rooms, halls, and showrooms a classic luxury edge.",
    descriptionNe:
      "बैठक कोठा, हल र शोरुमको सिलिङलाई शाही र आकर्षक लुक दिने नक्काशीदार फ्लोरल कार्निस बुट्टा।",
    price: null,
    unit: "Piece",
    unitNe: "पिस",
    badge: "Classic",
    highlights: [
      "Crisp carved floral detailing",
      "Ready for painting in any shade",
      "Enhances ceiling corners & edges",
    ],
    highlightsNe: [
      "सफा र आकर्षक फूलको बुट्टा",
      "मनपर्ने रङमा पेन्ट गर्न मिल्ने",
      "सिलिङको कुना र किनारा सुन्दर बनाउने",
    ],
    bestFor: "Living Rooms, Halls, Temples, Hotels",
    bestForNe: "बैठक कोठा, हल, होटल",
    specs: [
      { label: "Type", value: "Decorative POP Molding" },
      { label: "Finish", value: "White Paintable" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    nameNe: "वाल पुट्टी",
    subtitle: "Smooth Interior & Exterior Base Coat",
    subtitleNe: "भित्री र बाहिरी चिल्लो बेस कोट",
    category: "Wall Finish & Decor",
    categoryNe: "वाल फिनिस र डेकोर",
    image: "/images/wall-putty.jpg",
    description:
      "Fine white-cement-based wall putty formulated to level minor unevenness and create a silky paint-ready surface.",
    descriptionNe:
      "रंगरोगन अघि भित्ताको खस्रोपन हटाएर एकदम चिल्लो र समतल बनाउने गुणस्तरीय वाल पुट्टी।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
    badge: "Essential",
    highlights: [
      "Silky smooth finish before painting",
      "Strong bonding on plastered walls",
      "Helps reduce paint peeling & flaking",
    ],
    highlightsNe: [
      "पेन्ट अघि चिल्लो र समतल सतह",
      "प्लास्टर भित्तामा बलियो पकड",
      "पेन्ट उप्किने समस्या कम गर्ने",
    ],
    bestFor: "Interior & Exterior Plastered Walls",
    bestForNe: "भित्री र बाहिरी प्लास्टर भित्ता",
    specs: [
      { label: "Category", value: "Wall Finish & Decor" },
      { label: "Form", value: "Fine Powder Bag" },
      { label: "Use", value: "Base Leveling Coat" },
    ],
  },
  {
    id: "pop",
    name: "P.O.P. (Plaster of Paris)",
    nameNe: "पी.ओ.पी. (प्लास्टर अफ पेरिस)",
    subtitle: "Fine-Grade Ceiling & Molding Plaster",
    subtitleNe: "सिलिङ डिजाइन र मोल्डिङ प्लास्टर",
    category: "Wall Finish & Decor",
    categoryNe: "वाल फिनिस र डेकोर",
    image: "/images/pop.jpg",
    description:
      "Pure, fine-grade Plaster of Paris for crisp ceiling moldings, decorative punning, and smooth interior detailing.",
    descriptionNe:
      "सिलिङ मोल्डिङ, डेकोरेटिभ डिजाइन र चिल्लो भित्री फिनिसिङको लागि शुद्ध पी.ओ.पी.।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
    highlights: [
      "Smooth workability for artisans",
      "Sets cleanly with crisp detailing",
      "Ideal for cornices & repairs",
    ],
    highlightsNe: [
      "मिस्त्रीलाई काम गर्न एकदम सजिलो",
      "सफा र कसिलो डिजाइन सेट हुने",
      "कार्निस र मर्मतको लागि उपयुक्त",
    ],
    bestFor: "Ceiling Moldings, Cornices, Smooth Walls",
    bestForNe: "सिलिङ मोल्डिङ, कार्निस, चिल्लो भित्ता",
    specs: [
      { label: "Category", value: "Wall Finish & Decor" },
      { label: "Form", value: "Fine Powder Bag" },
      { label: "Grade", value: "Fine Finishing Grade" },
    ],
  },
  {
    id: "white-cement",
    name: "White Cement",
    nameNe: "ह्वाइट सिमेन्ट",
    subtitle: "Bright Decorative & Tile Joint Cement",
    subtitleNe: "टाइल जोइन्ट र डेकोरेटिभ सेतो सिमेन्ट",
    category: "Wall Finish & Decor",
    categoryNe: "वाल फिनिस र डेकोर",
    image: "/images/white-cement.jpg",
    description:
      "High-whiteness cement ideal for tile joint filling, decorative base coats, marble work, and smooth wall repairs.",
    descriptionNe:
      "टाइल जोइन्ट भर्न, मार्बलको काम, बेस कोट र चिल्लो फिनिसिङको लागि उज्यालो ह्वाइट सिमेन्ट।",
    price: null,
    unit: "Bag",
    unitNe: "बोरा",
    highlights: [
      "Bright uniform white shade",
      "Strong bonding for tile joints",
      "Versatile for interior & exterior use",
    ],
    highlightsNe: [
      "उज्यालो र समान सेतो रङ",
      "टाइल जोइन्टमा बलियो पकड",
      "भित्री र बाहिरी दुवै काममा उपयोगी",
    ],
    bestFor: "Tile Joints, Base Coats, Marble Finishing",
    bestForNe: "टाइल जोइन्ट, बेस कोट, मार्बल फिनिसिङ",
    specs: [
      { label: "Category", value: "Wall Finish & Decor" },
      { label: "Color", value: "Bright White" },
      { label: "Supply Type", value: "Wholesale & Retail" },
    ],
  },

  // --- 5. HARDWARE & TOOLS (4) ---
  {
    id: "drywall-screws",
    name: "Drywall Screws",
    nameNe: "ड्राईवाल स्क्रू",
    subtitle: "Smart / Rathi / Winwin / Xpatta Boxes",
    subtitleNe: "स्मार्ट / राठी / विनविन / एक्सपाटा बक्स",
    category: "Hardware & Tools",
    categoryNe: "हार्डवेयर र सामग्री",
    image: "/images/drywall-screws.jpg",
    description:
      "Sharp, rust-resistant drywall screws stocked across trusted brands (Smart, Rathi, Winwin, Xpatta) for gypsum & cement boards.",
    descriptionNe:
      "जिप्सम र सिमेन्ट बोर्डलाई GI च्यानलमा बलियोसँग कस्ने भरपर्दो ब्रान्डका ड्राईवाल स्क्रू।",
    price: null,
    unit: "Box",
    unitNe: "बक्स",
    badge: "Multi-Brand",
    highlights: [
      "Brands: Smart, Rathi, Winwin, Xpatta",
      "Fast self-drilling sharp threads",
      "Essential for gypsum & board framing",
    ],
    highlightsNe: [
      "ब्रान्ड: स्मार्ट, राठी, विनविन, एक्सपाटा",
      "सजिलै कसिने तीखो थ्रेड",
      "जिप्सम र बोर्ड जडानको लागि अनिवार्य",
    ],
    bestFor: "Gypsum Board, Cement Board, GI Channels",
    bestForNe: "जिप्सम बोर्ड, सिमेन्ट बोर्ड, GI च्यानल",
    specs: [
      { label: "Brands", value: "Smart, Rathi, Winwin, Xpatta" },
      { label: "Packing", value: "Box" },
      { label: "Category", value: "Hardware & Tools" },
    ],
  },
  {
    id: "joint-mesh-tape",
    name: "Fiberglass Jointing Mesh Tape",
    nameNe: "फाइबरग्लास जोइन्टिङ मेस टेप",
    subtitle: "Crack-Prevention Board Joint Tape",
    subtitleNe: "बोर्ड जोइन्टमा दरार रोक्ने टेप",
    category: "Hardware & Tools",
    categoryNe: "हार्डवेयर र सामग्री",
    image: "/images/joint-mesh-tape.jpg",
    description:
      "Strong woven fiberglass mesh tape rolls used to reinforce gypsum and cement board joints and prevent hairline cracks.",
    descriptionNe:
      "जिप्सम र सिमेन्ट बोर्डको जोइन्टमा दरार पर्न नदिने बलियो फाइबरग्लास मेस टेप रोल।",
    price: null,
    unit: "Roll",
    unitNe: "रोल",
    highlights: [
      "Prevents cracks at ceiling & wall joints",
      "Easy to embed with putty or compound",
      "Clean woven fiberglass strength",
    ],
    highlightsNe: [
      "सिलिङ र भित्ताको जोइन्टमा दरार रोक्ने",
      "पुट्टी र कम्पाउन्डसँग सजिलै मिल्ने",
      "बलियो फाइबरग्लास जाली",
    ],
    bestFor: "Gypsum & Cement Board Joints",
    bestForNe: "जिप्सम र सिमेन्ट बोर्ड जोइन्ट",
    specs: [
      { label: "Material", value: "Fiberglass Mesh" },
      { label: "Packing", value: "Roll" },
      { label: "Use", value: "Joint Reinforcement" },
    ],
  },
  {
    id: "silicone-sealant",
    name: "Silicone Sealant & Fasteners",
    nameNe: "सिलिकन सिलेन्ट र फास्टनर",
    subtitle: "Sausage Sealant & 63mm / 75mm Fasteners",
    subtitleNe: "ससेज सिलेन्ट र ६३ मिमि / ७५ मिमि फास्टनर",
    category: "Hardware & Tools",
    categoryNe: "हार्डवेयर र सामग्री",
    image: "/images/silicone-sealant.jpg",
    description:
      "Flexible silicone sealant sausage packs along with 63mm and 75mm wall fasteners for secure panel and frame installation.",
    descriptionNe:
      "प्यानल र झ्याल सिल गर्न सिलिकन सिलेन्ट र ६३ मिमि / ७५ मिमि मज़बूत फास्टनर।",
    price: null,
    unit: "Pack / Box",
    unitNe: "प्याक / बक्स",
    highlights: [
      "Clean gap sealing for panels & frames",
      "Fasteners available in 63mm & 75mm",
      "Strong hold on concrete & masonry",
    ],
    highlightsNe: [
      "प्यानल र फ्रेमको ग्याप सफासँग सिल गर्ने",
      "६३ मिमि र ७५ मिमि फास्टनर उपलब्ध",
      "सिमेन्ट र इँटाको भित्तामा बलियो पकड",
    ],
    bestFor: "PVC/WPC Panels, Aluminium Windows, Framing",
    bestForNe: "PVC/WPC प्यानल, आल्मुनियम झ्याल, फ्रेमिङ",
    specs: [
      { label: "Items", value: "Silicone Sealant & Fasteners" },
      { label: "Fastener Sizes", value: "63mm / 75mm" },
      { label: "Category", value: "Hardware & Tools" },
    ],
  },
  {
    id: "nylon-twine",
    name: "Nylon Twine & Cutting Disc",
    nameNe: "नायलन धागो र कटिङ डिस्क",
    subtitle: "Layout Line Dori & 107mm Discs",
    subtitleNe: "लाइन डोरी र १०७ मिमि कटिङ डिस्क",
    category: "Hardware & Tools",
    categoryNe: "हार्डवेयर र सामग्री",
    image: "/images/nylon-twine.jpg",
    description:
      "Strong nylon line twine rolls for accurate false ceiling leveling plus 107×1.2×16mm cutting discs for metal profiles.",
    descriptionNe:
      "फल्स सिलिङ लेभलिङको लागि बलियो नायलन धागो (लाइन डोरी) र मेटल काट्ने १०७×१.२×१६ मिमि कटिङ डिस्क।",
    price: null,
    unit: "Roll / Piece",
    unitNe: "रोल / पिस",
    highlights: [
      "High-visibility accurate leveling twine",
      "107×1.2×16mm cutting discs stocked",
      "Handy everyday site installation items",
    ],
    highlightsNe: [
      "सटीक लेभलिङको लागि बलियो धागो",
      "१०७×१.२×१६ मिमि कटिङ डिस्क उपलब्ध",
      "साइटको दैनिक कामको लागि उपयोगी",
    ],
    bestFor: "Ceiling Layout, Framing Cuts, Site Work",
    bestForNe: "सिलिङ लेआउट, फ्रेमिङ कटिङ, साइट काम",
    specs: [
      { label: "Disc Size", value: "107×1.2×16mm" },
      { label: "Twine", value: "Nylon Line Roll" },
      { label: "Category", value: "Hardware & Tools" },
    ],
  },
];