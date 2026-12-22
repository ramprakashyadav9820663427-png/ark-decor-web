export const SHOP_CONFIG = {
  businessName: "ARK Decor Center",
  proprietor: "Ashok Jaiswal",
  primaryWhatsApp: "9779804244395",
  secondaryWhatsApp: "9779855040444",
  displayPhones: ["9804244395", "9855040444"],
  landline: "056-596904",
  email: "arkdecorcenter395@gmail.com",
  address: "Sangam Road, Belchowk, Narayangadh, Chitwan, Nepal",
  landmark: "Between Sahid Chowk & Belchowk, opposite Hamro Bakery / Masjid Galli",
  landmarkNe: "सहिद चोक र बेलचोकको बीच, हाम्रो बेकरी / मस्जिद गल्लीको ठीक अगाडि",
  openingHours: "8:00 AM – 7:00 PM",
  openingHoursNe: "बिहान ८:०० – बेलुका ७:००",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Sangam+Road+Belchowk+Narayangadh+Chitwan+Nepal",
  mapsEmbed: "https://www.google.com/maps?q=Sangam+Road,+Belchowk,+Narayangadh,+Chitwan,+Nepal&output=embed",
  websiteUrl: "https://www.arkdecorcenter.shop",
};

export interface Product {
  id: string;
  name: string;
  nameNe: string;
  category: "Boards" | "Ceilings & Tiles" | "Cornice & P.O.P." | "Wall Finishes";
  badge: string;
  badgeNe: string;
  price: string | null;
  image: string;
  shortDesc: string;
  shortDescNe: string;
  specs: string[];
  specsNe: string[];
  variants: string[];
  unitLabel: string;
}

export const CATEGORIES = [
  "All",
  "Boards",
  "Ceilings & Tiles",
  "Cornice & P.O.P.",
  "Wall Finishes",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "cement-board",
    name: "Cement Board",
    nameNe: "सिमेन्ट बोर्ड",
    category: "Boards",
    badge: "Heavy Duty",
    badgeNe: "बलियो",
    price: null,
    image: "/images/cement-board.jpg",
    shortDesc:
      "High-density fiber cement sheets ideal for exterior cladding, partitions, and wet-area backing.",
    shortDescNe:
      "बाहिरी भित्ता, पार्टिसन र चिसो ठाउँको लागि बलियो फाइबर सिमेन्ट बोर्ड।",
    specs: [
      "Termite & fire resistant",
      "Smooth paint-ready surface",
      "Interior & exterior grade",
    ],
    specsNe: [
      "धमिरा र आगो प्रतिरोधी",
      "चिल्लो रङ लगाउन मिल्ने सतह",
      "भित्र र बाहिर दुबैको लागि उपयुक्त",
    ],
    variants: ["6mm (4×8 ft Sheet)", "8mm (4×8 ft Sheet)", "10mm (4×8 ft Sheet)"],
    unitLabel: "Sheets",
  },
  {
    id: "waterproof-board",
    name: "Waterproof Board",
    nameNe: "वाटर प्रुफ बोर्ड",
    category: "Boards",
    badge: "Best Seller",
    badgeNe: "लोकप्रिय",
    price: null,
    image: "/images/waterproof-board.jpg",
    shortDesc:
      "Moisture-resistant boards engineered for bathrooms, kitchens, balconies, and damp wall zones.",
    shortDescNe:
      "बाथरुम, किचन, बालकोनी र ओसिलो भित्ताको लागि पानी नछिर्ने वाटर प्रुफ बोर्ड।",
    specs: [
      "Zero swelling in humidity",
      "Anti-fungal core protection",
      "Durable screw-holding strength",
    ],
    specsNe: [
      "ओस र पानीले नफुल्ने",
      "ढुसी नलाग्ने गुणस्तर",
      "बलियो स्क्रु होल्डिङ क्षमता",
    ],
    variants: ["6mm Waterproof Sheet", "8mm Waterproof Sheet", "12mm Heavy Sheet"],
    unitLabel: "Sheets",
  },
  {
    id: "tiles-board",
    name: "Tiles Board",
    nameNe: "टायल्स बोर्ड",
    category: "Ceilings & Tiles",
    badge: "Modern Look",
    badgeNe: "आधुनिक डिजाइन",
    price: null,
    image: "/images/tiles-board.jpg",
    shortDesc:
      "Precision-cut modular ceiling tile boards for crisp offices, retail shops, showrooms, and homes.",
    shortDescNe:
      "अफिस, पसल, शोरुम र घरको सिलिङको लागि आकर्षक मोड्युलर टायल्स बोर्ड।",
    specs: [
      "Clean geometric grid fit",
      "Easy maintenance access",
      "Bright reflective white finish",
    ],
    specsNe: [
      "सफा र मिलेको ग्रिड फिटिङ",
      "मर्मत गर्न सजिलो",
      "उज्यालो सेतो फिनिसिङ",
    ],
    variants: ["2×2 ft Plain White", "2×2 ft Textured/Perforated", "Box Pack (Standard)"],
    unitLabel: "Boxes",
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    nameNe: "जिप्सम बोर्ड",
    category: "Ceilings & Tiles",
    badge: "Top Demand",
    badgeNe: "धेरै माग",
    price: null,
    image: "/images/gypsum-board.jpg",
    shortDesc:
      "Lightweight tapered-edge gypsum drywall boards for luxury false ceilings and smooth wall linings.",
    shortDescNe:
      "फल्स सिलिङ र चिल्लो भित्ताको लागि हलुका र गुणस्तरीय जिप्सम बोर्ड।",
    specs: [
      "Fast & clean installation",
      "Ideal for LED cove ceilings",
      "Superior acoustic comfort",
    ],
    specsNe: [
      "छिटो र सफा फिटिङ",
      "LED कोभ सिलिङको लागि उत्तम",
      "राम्रो साउन्ड कन्ट्रोल",
    ],
    variants: ["9.5mm (4×8 ft Sheet)", "12.5mm (4×8 ft Sheet)", "Moisture-Resistant Green"],
    unitLabel: "Sheets",
  },
  {
    id: "cornice-butta",
    name: "Cornice Butta",
    nameNe: "कर्निस बुट्टा",
    category: "Cornice & P.O.P.",
    badge: "Signature Art",
    badgeNe: "विशेष कला",
    price: null,
    image: "/images/carnis-butta.jpg",
    shortDesc:
      "Handcrafted decorative cornice moldings and floral ceiling rosette medallions (butta) for royal interiors.",
    shortDescNe:
      "सिलिङ र कोठाको कुनालाई आकर्षक बनाउने सजावटी कर्निस र फूल बुट्टा।",
    specs: [
      "Sharp sculptural detailing",
      "Lightweight easy mounting",
      "Classic & modern patterns",
    ],
    specsNe: [
      "स्पष्ट र सुन्दर बुट्टा",
      "लगाउन सजिलो हलुका तौल",
      "क्लासिक र आधुनिक डिजाइन",
    ],
    variants: ["Ceiling Center Butta", "Corner Cornice Strip", "Complete Room Combo"],
    unitLabel: "Pcs",
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    nameNe: "वाल पुट्टी",
    category: "Wall Finishes",
    badge: "Silky Finish",
    badgeNe: "चिल्लो फिनिस",
    price: null,
    image: "/images/wall-putty.jpg",
    shortDesc:
      "Water-resistant white cement-based wall putty giving interior & exterior walls a glass-smooth base.",
    shortDescNe:
      "भित्तालाई सिसा जस्तै चिल्लो र बलियो बनाउने सेतो सिमेन्ट आधारित वाल पुट्टी।",
    specs: [
      "Prevents paint flaking",
      "Strong adhesion on plaster",
      "Bright white primer base",
    ],
    specsNe: [
      "रङ उप्किन नदिने",
      "प्लास्टरमा बलियो पकड",
      "चम्किलो सेतो आधार",
    ],
    variants: ["20 kg Bag", "40 kg Bag", "5 kg Trial Pack"],
    unitLabel: "Bags",
  },
  {
    id: "pop",
    name: "P.O.P. (Plaster of Paris)",
    nameNe: "पि.ओ.पि. (प्लास्टर अफ पेरिस)",
    category: "Cornice & P.O.P.",
    badge: "Fine Grade",
    badgeNe: "उच्च गुणस्तर",
    price: null,
    image: "/images/pop.jpg",
    shortDesc:
      "Extra-fine quick-setting Plaster of Paris powder for seamless ceiling joints, moldings, and artwork.",
    shortDescNe:
      "सिलिङ जोइन्ट, मोल्डिङ र सजावटको कामको लागि मसिनो र शुद्ध पि.ओ.पि.।",
    specs: [
      "Super white purity",
      "Crack-free smooth finish",
      "Consistent setting time",
    ],
    specsNe: [
      "अत्यन्त सेतो र शुद्ध",
      "नचर्किने चिल्लो फिनिस",
      "छिटो र समान रूपमा सेट हुने",
    ],
    variants: ["25 kg Bag", "Wholesale Bulk (5+ Bags)"],
    unitLabel: "Bags",
  },
  {
    id: "white-cement",
    name: "White Cement",
    nameNe: "सेतो सिमेन्ट",
    category: "Wall Finishes",
    badge: "Pure White",
    badgeNe: "शुद्ध सेतो",
    price: null,
    image: "/images/white-cement.jpg",
    shortDesc:
      "High-strength decorative white cement for tile grouting, marble work, terrazzo, and architectural finishes.",
    shortDescNe:
      "टायल्स ग्राउटिङ, मार्बल र सजावटी कामको लागि बलियो सेतो सिमेन्ट।",
    specs: [
      "Superior whiteness index",
      "Weather & water durable",
      "Smooth workability",
    ],
    specsNe: [
      "उच्च सेतोपन",
      "मौसम र पानी प्रतिरोधी",
      "काम गर्न सजिलो",
    ],
    variants: ["5 kg Pack", "25 kg Bag", "40 kg Bag"],
    unitLabel: "Bags",
  },
];