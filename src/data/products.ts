export const SHOP_CONFIG = {
  businessName: "ARK Decor Center",
  proprietor: "Ashok Jaiswal",
  primaryWhatsApp: "9779820663427",
  secondaryWhatsApp: "9779855040444",
  displayPhones: ["9820663427", "9855040444"],
  landline: "056-596904",
  email: "arkdecorcenter395@gmail.com",
  address: "Sangam Road, Belchowk, Narayangadh, Chitwan, Nepal",
  websiteUrl: "https://www.arkdecorcenter.shop",
};

export interface Product {
  id: string;
  name: string;
  category: "Boards" | "Ceilings & Tiles" | "Cornice & P.O.P." | "Wall Finishes";
  badge: string;
  price: string | null; // Asli rate aane par "Rs. 850" daal dena
  image: string;
  shortDesc: string;
  specs: string[];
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
    category: "Boards",
    badge: "Heavy Duty",
    price: null,
    image: "/images/cement-board.jpg",
    shortDesc:
      "High-density fiber cement sheets ideal for exterior cladding, partitions, and wet-area backing.",
    specs: [
      "Termite & fire resistant",
      "Smooth paint-ready surface",
      "Interior & exterior grade",
    ],
    variants: ["6mm (4×8 ft Sheet)", "8mm (4×8 ft Sheet)", "10mm (4×8 ft Sheet)"],
    unitLabel: "Sheets",
  },
  {
    id: "waterproof-board",
    name: "Water Proof Board",
    category: "Boards",
    badge: "Best Seller",
    price: null,
    image: "/images/waterproof-board.jpg",
    shortDesc:
      "Moisture-resistant boards engineered for bathrooms, kitchens, balconies, and damp wall zones.",
    specs: [
      "Zero swelling in humidity",
      "Anti-fungal core protection",
      "Durable screw-holding strength",
    ],
    variants: ["6mm Waterproof Sheet", "8mm Waterproof Sheet", "12mm Heavy Sheet"],
    unitLabel: "Sheets",
  },
  {
    id: "tiles-board",
    name: "Tiles Board",
    category: "Ceilings & Tiles",
    badge: "Modern Look",
    price: null,
    image: "/images/tiles-board.jpg",
    shortDesc:
      "Precision-cut modular ceiling tile boards for crisp offices, retail shops, showrooms, and homes.",
    specs: [
      "Clean geometric grid fit",
      "Easy maintenance access",
      "Bright reflective white finish",
    ],
    variants: ["2×2 ft Plain White", "2×2 ft Textured/Perforated", "Box Pack (Standard)"],
    unitLabel: "Boxes",
  },
  {
    id: "gypsum-board",
    name: "Gypsum Board",
    category: "Ceilings & Tiles",
    badge: "Top Demand",
    price: null,
    image: "/images/gypsum-board.jpg",
    shortDesc:
      "Lightweight tapered-edge gypsum drywall boards for luxury false ceilings and smooth wall linings.",
    specs: [
      "Fast & clean installation",
      "Ideal for LED cove ceilings",
      "Superior acoustic comfort",
    ],
    variants: ["9.5mm (4×8 ft Sheet)", "12.5mm (4×8 ft Sheet)", "Moisture-Resistant Green"],
    unitLabel: "Sheets",
  },
  {
    id: "carnis-butta",
    name: "Carnis Butta",
    category: "Cornice & P.O.P.",
    badge: "Signature Art",
    price: null,
    image: "/images/carnis-butta.jpg",
    shortDesc:
      "Handcrafted decorative cornice moldings and floral ceiling rosette medallions (butta) for royal interiors.",
    specs: [
      "Sharp sculptural detailing",
      "Lightweight easy mounting",
      "Classic & modern patterns",
    ],
    variants: ["Ceiling Center Butta", "Corner Cornice Strip", "Complete Room Combo"],
    unitLabel: "Pcs",
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    category: "Wall Finishes",
    badge: "Silky Finish",
    price: null,
    image: "/images/wall-putty.jpg",
    shortDesc:
      "Water-resistant white cement-based wall putty giving interior & exterior walls a glass-smooth base.",
    specs: [
      "Prevents paint flaking",
      "Strong adhesion on plaster",
      "Bright white primer base",
    ],
    variants: ["20 kg Bag", "40 kg Bag", "5 kg Trial Pack"],
    unitLabel: "Bags",
  },
  {
    id: "pop",
    name: "P.O.P. (Plaster of Paris)",
    category: "Cornice & P.O.P.",
    badge: "Fine Grade",
    price: null,
    image: "/images/pop.jpg",
    shortDesc:
      "Extra-fine quick-setting Plaster of Paris powder for seamless ceiling joints, moldings, and artwork.",
    specs: [
      "Super white purity",
      "Crack-free smooth finish",
      "Consistent setting time",
    ],
    variants: ["25 kg Bag", "Wholesale Bulk (5+ Bags)"],
    unitLabel: "Bags",
  },
  {
    id: "white-cement",
    name: "White Cement",
    category: "Wall Finishes",
    badge: "Pure White",
    price: null,
    image: "/images/white-cement.jpg",
    shortDesc:
      "High-strength decorative white cement for tile grouting, marble work, terrazzo, and architectural finishes.",
    specs: [
      "Superior whiteness index",
      "Weather & water durable",
      "Smooth workability",
    ],
    variants: ["5 kg Pack", "25 kg Bag", "40 kg Bag"],
    unitLabel: "Bags",
  },
];