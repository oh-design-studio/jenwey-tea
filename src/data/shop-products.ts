export interface StorageInfoContent {
  usageLine: string;
  storageLine: string;
  freshnessLabel: string;
  freshnessDuration: string;
  freshnessNote: string;
}

export interface IngredientsContent {
  summaryLine: string;
  purityLine: string;
}

export interface NutritionValuesContent {
  note: string;
  items: string[];
  disclaimer: string;
}

export interface AllergensContent {
  primaryLine: string;
  facilityLine: string;
}

export interface IngredientLayer {
  name: string;
  ingredients: string;
}

export interface ShopProduct {
  id: string;
  slug: string;
  sku: string;
  title: string;
  category: string;
  weight: string;
  pricePaise: number;
  priceFormatted: string;
  images: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
  }[];
  description: string;
  bestBefore: string;
  storageInfo: StorageInfoContent;
  ingredientsContent: IngredientsContent;
  nutritionValues: NutritionValuesContent;
  allergens: AllergensContent;
  layers: IngredientLayer[];
  manufacturer: string;
  fssai: string;
}

export const SHOP_CATEGORIES = [
  "All Products",
  "Assorted Boxes",
  "Dark Chocolate",
  "Coffee Chocolate",
  "Milk Chocolate",
] as const;

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "zin-chocolate-box-of-16",
    slug: "zin-chocolate-box-of-16",
    sku: "ZIN-CHOC-16",
    title: "Zin chocolate (box of 16)",
    category: "Assorted Boxes",
    weight: "144 g",
    pricePaise: 79900,
    priceFormatted: "₹799.00",
    images: [
      {
        src: "/images/shop/product-1/img-1.webp",
        alt: "Zin chocolate (box of 16) gift box presentation",
      },
      {
        src: "/images/shop/product-1/img-2.webp",
        alt: "Zin chocolate (box of 16) inside tray and tasting card",
      },
      {
        src: "/images/shop/product-1/img-3.webp",
        alt: "Zin handcrafted chocolate pieces close-up",
      },
      {
        src: "/images/shop/product-1/img-4.webp",
        alt: "Zin chocolate ingredients, nutrition facts, storage and allergen information",
        fit: "contain",
      },
    ],
    description:
      "Each ZIN chocolate is crafted in micro-batches using aged cacao beans, pure ingredients, and patient hands. Free from preservatives or emulsifiers, every piece captures the true essence of cacao — rich, balanced, and deeply satisfying. Designed to be savoured slowly, ZIN is more than chocolate — it’s an experience of purity and craft.",
    bestBefore: "6 months from date of manufacture",
    storageInfo: {
      usageLine:
        "ZIN chocolates are best enjoyed at room temperature (around 20°C).",
      storageLine:
        "Store them in a cool, dry environment (18°C) away from direct sunlight and strong odours. If refrigerated, allow the chocolates to rest at room temperature for 30 minutes before serving to restore their natural texture and flavour.",
      freshnessLabel: "Optimal freshness:",
      freshnessDuration: "8 to 26 days",
      freshnessNote:
        "For best results, keep sealed in their original packaging or an airtight container.",
    },
    ingredientsContent: {
      summaryLine:
        "Cacao beans, cocoa butter, raw cane sugar, milk solids (for milk variants), and natural coffee extract (for coffee variants).",
      purityLine: "No preservatives. No emulsifiers. Pure indulgence.",
    },
    nutritionValues: {
      note: "(per 100g — you can adjust as per actual data later)",
      items: [
        "Energy: 550 kcal",
        "Fat: 40 g",
        "Saturated Fat: 24 g",
        "Carbohydrates: 38 g",
        "Sugars: 28 g",
        "Protein: 7 g",
        "Fibre: 6 g",
        "Sodium: <0.1 g",
      ],
      disclaimer:
        "(Values are approximate and may vary slightly with each micro-batch.)",
    },
    allergens: {
      primaryLine: "Contains milk (for milk and coffee variants).",
      facilityLine:
        "Produced in a facility that also handles nuts and dairy.",
    },
    layers: [
      {
        name: "Dark Chocolate (70% Dark)",
        ingredients: "Cocoa Solids, Cocoa Butter, Sugar",
      },
      {
        name: "Coffee Chocolate (65% Coffee)",
        ingredients: "Cocoa Solids, Cocoa Butter, Coffee, Milk Solids, Sugar",
      },
      {
        name: "Milk Chocolate (55% Milk)",
        ingredients: "Cocoa Solids, Cocoa Butter, Milk Solids, Sugar",
      },
    ],
    manufacturer: "ZOAZ: Sangam, B-102, Santacruz (W), Mumbai - 400054",
    fssai: "21524006001137",
  },
];

export function getProductBySlug(slug: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((product) => product.slug === slug);
}
