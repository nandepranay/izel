import { Product, ProductColor, ProductVariant } from "@/lib/shopify/types";

export const WOMEN_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
export const KIDS_SIZES = [
  "2–3Y",
  "3–4Y",
  "4–5Y",
  "5–6Y",
  "7–8Y",
  "9–10Y",
  "11–12Y",
];

function buildVariants(
  id: string,
  sizes: string[],
  colors: ProductColor[]
): ProductVariant[] {
  const variants: ProductVariant[] = [];
  for (const color of colors) {
    for (const size of sizes) {
      variants.push({
        id: `${id}-${color.name.toLowerCase().replace(/\s+/g, "-")}-${size.toLowerCase()}`,
        size,
        color: color.name,
        inStock: true,
        sku: `IZL-${id.toUpperCase()}-${size.replace(/[^A-Z0-9]/gi, "")}`,
      });
    }
  }
  return variants;
}

const STANDARD_DELIVERY =
  "Dispatched within 24 hours. Complimentary express delivery across India on orders over ₹1,999 (2–4 business days).";
const STANDARD_RETURNS =
  "Effortless 14-day complimentary return & size exchange. Garments must be unworn with original IZEL tags intact.";

/**
 * Editable IZEL Master Catalogue
 * Update product names, INR prices (`priceINR`), badges, colors, or images here.
 */
export const PRODUCTS: Product[] = [
  // =========================================================
  // WOMEN'S COLLECTION
  // =========================================================
  {
    id: "w-01",
    handle: "premium-basic-t-shirt",
    name: "Premium Basic T-Shirt",
    audience: "women",
    category: "T-Shirts",
    subcategories: ["T-Shirts", "Tops & Shirts"],
    priceINR: 699,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Essentials", "Monochrome Capsule"],
    images: [
      "/images/women-basic-tee.jpg",
      "/images/studio-tees-rack.jpg",
      "/images/women-blazer-edit.jpg",
    ],
    colors: [
      { name: "Warm Ivory", hex: "#F5F0E8" },
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Warm Beige", hex: "#D7CBB9" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w01", WOMEN_SIZES, [
      { name: "Warm Ivory", hex: "#F5F0E8" },
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Warm Beige", hex: "#D7CBB9" },
    ]),
    description:
      "Cut from compact combed organic cotton with a silky mercerized handfeel, our Premium Basic T-Shirt holds a clean structured neckline designed to layer effortlessly beneath tailored blazers or stand alone with high-waisted trousers.",
    fabricInfo: "100% Combed Organic Cotton · 210 GSM · Breathable matte finish",
    careInstructions: [
      "Machine wash cold with like colors",
      "Dry flat in shade",
      "Warm iron inside out",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Tailored regular fit. Take your usual size.",
  },
  {
    id: "w-02",
    handle: "oversized-t-shirt",
    name: "Oversized T-Shirt",
    audience: "women",
    category: "T-Shirts",
    subcategories: ["T-Shirts"],
    priceINR: 899,
    badge: "NEW",
    isNewArrival: true,
    collections: ["New Season", "Monochrome Capsule"],
    images: [
      "/images/women-oversized-tee.jpg",
      "/images/studio-tees-rack.jpg",
      "/images/women-basic-tee.jpg",
    ],
    colors: [
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Off-White", hex: "#FAF8F5" },
      { name: "Soft Stone", hex: "#C8C1B6" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w02", WOMEN_SIZES, [
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Off-White", hex: "#FAF8F5" },
      { name: "Soft Stone", hex: "#C8C1B6" },
    ]),
    description:
      "An architectural boxy silhouette with dropped shoulders and a substantial ribbed collar. Engineered from heavyweight jersey that drapes cleanly away from the body for understated off-duty sophistication.",
    fabricInfo: "100% Heavyweight Supima Cotton · 260 GSM",
    careInstructions: [
      "Gentle cold wash",
      "Do not tumble dry",
      "Steam lightly to preserve drape",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Relaxed oversized silhouette. Size down for a closer fit.",
  },
  {
    id: "w-03",
    handle: "womens-casual-shirt",
    name: "Women's Casual Shirt",
    audience: "women",
    category: "Tops & Shirts",
    subcategories: ["Tops & Shirts"],
    priceINR: 1299,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["New Season", "Atelier Tailoring"],
    images: [
      "/images/women-casual-shirt.jpg",
      "/images/detail-linen-weave.jpg",
      "/images/women-blazer-edit.jpg",
    ],
    colors: [
      { name: "Ivory Cream", hex: "#F7F3EE" },
      { name: "Sand Beige", hex: "#DFD3C3" },
      { name: "Charcoal", hex: "#2A2927" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w03", WOMEN_SIZES, [
      { name: "Ivory Cream", hex: "#F7F3EE" },
      { name: "Sand Beige", hex: "#DFD3C3" },
      { name: "Charcoal", hex: "#2A2927" },
    ]),
    description:
      "Crisp cotton poplin tailored with a softly curved hem, tonal mother-of-pearl buttons, and generous cuffs meant to be worn loosely rolled from studio mornings to evening dinners.",
    fabricInfo: "100% Long-Staple Cotton Poplin · Smooth crisp weave",
    careInstructions: [
      "Cold gentle machine wash",
      "Hang dry on padded hanger",
      "Steam or medium iron",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Relaxed effortless drape.",
  },
  {
    id: "w-04",
    handle: "elegant-summer-dress",
    name: "Elegant Summer Dress",
    audience: "women",
    category: "Dresses",
    subcategories: ["Dresses"],
    priceINR: 1799,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["New Season", "Resort Edit"],
    images: [
      "/images/women-summer-dress.jpg",
      "/images/detail-editorial-trench.jpg",
      "/images/detail-linen-weave.jpg",
    ],
    colors: [
      { name: "Warm Sand", hex: "#D6C5AF" },
      { name: "Ivory", hex: "#F7F3EE" },
      { name: "Obsidian", hex: "#141414" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w04", WOMEN_SIZES, [
      { name: "Warm Sand", hex: "#D6C5AF" },
      { name: "Ivory", hex: "#F7F3EE" },
      { name: "Obsidian", hex: "#141414" },
    ]),
    description:
      "Sculpted through the bodice with subtle waist gathering that releases into an airy A-line midi skirt. Crafted in a luminous linen-viscose blend that catches every breeze with graceful movement.",
    fabricInfo: "55% European Linen, 45% Eco-Viscose · Breathable lined bodice",
    careInstructions: [
      "Hand wash cold or delicate cycle",
      "Line dry in shade",
      "Low steam",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Fluid midi length. Fits true to size.",
  },
  {
    id: "w-05",
    handle: "womens-straight-fit-jeans",
    name: "Women's Straight Fit Jeans",
    audience: "women",
    category: "Jeans & Trousers",
    subcategories: ["Jeans & Trousers"],
    priceINR: 1499,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Essentials", "Atelier Tailoring"],
    images: [
      "/images/women-straight-jeans.jpg",
      "/images/women-wide-trousers.jpg",
      "/images/women-basic-tee.jpg",
    ],
    colors: [
      { name: "Deep Indigo", hex: "#28303D" },
      { name: "Washed Charcoal", hex: "#3A3A3A" },
      { name: "Ecru", hex: "#EFEAE1" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w05", WOMEN_SIZES, [
      { name: "Deep Indigo", hex: "#28303D" },
      { name: "Washed Charcoal", hex: "#3A3A3A" },
      { name: "Ecru", hex: "#EFEAE1" },
    ]),
    description:
      "High-rise straight-leg denim refined with minimalist tonal stitching and concealed matte hardware. Designed to hold its clean vertical line all day with just a hint of comfort stretch.",
    fabricInfo: "99% Organic Cotton Denim, 1% Elastane · 12.5 oz",
    careInstructions: [
      "Wash inside out in cold water",
      "Avoid bleach",
      "Air dry away from direct heat",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "High rise, full-length straight cut.",
  },
  {
    id: "w-06",
    handle: "wide-leg-trousers",
    name: "Wide Leg Trousers",
    audience: "women",
    category: "Jeans & Trousers",
    subcategories: ["Jeans & Trousers"],
    priceINR: 1399,
    badge: "BEST SELLER",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["Atelier Tailoring", "Monochrome Capsule"],
    images: [
      "/images/women-wide-trousers.jpg",
      "/images/women-blazer-edit.jpg",
      "/images/women-coord-set.jpg",
    ],
    colors: [
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Warm Taupe", hex: "#9E9183" },
      { name: "Ivory", hex: "#F7F3EE" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w06", WOMEN_SIZES, [
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Warm Taupe", hex: "#9E9183" },
      { name: "Ivory", hex: "#F7F3EE" },
    ]),
    description:
      "Deep front pleats elongate the leg into an effortless wide drape. Finished with concealed hook-and-bar closure, slanted side pockets, and a crisp pressed crease.",
    fabricInfo: "68% Recycled Viscose, 28% Wool-Touch Polyester, 4% Elastane",
    careInstructions: [
      "Dry clean recommended or gentle cold wash",
      "Press with damp cloth",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "High-waisted tailored wide leg.",
  },
  {
    id: "w-07",
    handle: "premium-co-ord-set",
    name: "Premium Co-ord Set",
    audience: "women",
    category: "Co-ord Sets",
    subcategories: ["Co-ord Sets", "Tops & Shirts"],
    priceINR: 1999,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["New Season", "Resort Edit"],
    images: [
      "/images/women-coord-set.jpg",
      "/images/detail-linen-weave.jpg",
      "/images/women-casual-shirt.jpg",
    ],
    colors: [
      { name: "Sand Beige", hex: "#D7CBB9" },
      { name: "Ivory", hex: "#F7F3EE" },
      { name: "Obsidian Black", hex: "#141414" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w07", WOMEN_SIZES, [
      { name: "Sand Beige", hex: "#D7CBB9" },
      { name: "Ivory", hex: "#F7F3EE" },
      { name: "Obsidian Black", hex: "#141414" },
    ]),
    description:
      "A two-piece tailored waistcoat and pleated wide-leg trouser ensemble cut from breathable French-weave linen. Wear together for a tonal monochrome statement or style individually.",
    fabricInfo: "70% Linen, 30% Cotton Slub · Pre-washed for softness",
    careInstructions: [
      "Gentle cold machine wash",
      "Line dry",
      "Steam while slightly damp",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Sold as a coordinated 2-piece set.",
  },
  {
    id: "w-08",
    handle: "casual-top",
    name: "Casual Top",
    audience: "women",
    category: "Tops & Shirts",
    subcategories: ["Tops & Shirts", "Ethnic Wear"],
    priceINR: 899,
    isNewArrival: true,
    collections: ["Essentials", "Resort Edit"],
    images: [
      "/images/women-casual-top.jpg",
      "/images/women-casual-shirt.jpg",
      "/images/detail-linen-weave.jpg",
    ],
    colors: [
      { name: "Ivory Satin", hex: "#F6F1EA" },
      { name: "Muted Gold", hex: "#B89D70" },
      { name: "Black", hex: "#141414" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w08", WOMEN_SIZES, [
      { name: "Ivory Satin", hex: "#F6F1EA" },
      { name: "Muted Gold", hex: "#B89D70" },
      { name: "Black", hex: "#141414" },
    ]),
    description:
      "Fluid bias-cut sleeveless top with a softly draped neckline and matte-lustre finish. Designed for effortless day-to-evening versatility.",
    fabricInfo: "100% Matte Satin Eco-Viscose",
    careInstructions: [
      "Hand wash cold",
      "Do not wring",
      "Steam on low setting",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Relaxed fluid drape.",
  },
  {
    id: "w-09",
    handle: "winter-sweater",
    name: "Winter Sweater",
    audience: "women",
    category: "Winter Wear",
    subcategories: ["Winter Wear"],
    priceINR: 1699,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Winter Atelier", "Essentials"],
    images: [
      "/images/women-winter-sweater.jpg",
      "/images/detail-knit-texture.jpg",
      "/images/detail-editorial-trench.jpg",
    ],
    colors: [
      { name: "Oatmeal Melange", hex: "#D5C8B8" },
      { name: "Charcoal", hex: "#353330" },
      { name: "Ivory", hex: "#F7F3EE" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w09", WOMEN_SIZES, [
      { name: "Oatmeal Melange", hex: "#D5C8B8" },
      { name: "Charcoal", hex: "#353330" },
      { name: "Ivory", hex: "#F7F3EE" },
    ]),
    description:
      "Plush vertical-ribbed turtleneck knitted in a lofty merino-cashmere touch blend. Generous cuffs and subtle side slits create warmth without weight.",
    fabricInfo: "50% Fine Merino Wool, 35% Organic Cotton, 15% Cashmere-Touch Nylon",
    careInstructions: [
      "Cold hand wash with wool detergent",
      "Reshape and dry flat",
      "Store folded",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Cozy relaxed fit.",
  },
  {
    id: "w-10",
    handle: "party-wear-dress",
    name: "Party Wear Dress",
    audience: "women",
    category: "Dresses",
    subcategories: ["Dresses", "Ethnic Wear"],
    priceINR: 2499,
    badge: "LIMITED",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["Evening Capsule", "Monochrome Capsule"],
    images: [
      "/images/women-party-dress.jpg",
      "/images/women-blazer-edit.jpg",
      "/images/women-summer-dress.jpg",
    ],
    colors: [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Champagne Beige", hex: "#CBB89D" },
    ],
    sizes: WOMEN_SIZES,
    variants: buildVariants("w10", WOMEN_SIZES, [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Champagne Beige", hex: "#CBB89D" },
    ]),
    description:
      "Architectural asymmetric draping defines this sculptural evening midi dress. Crafted in double-georgette crepe with a subtle side slit and fluid bodice movement.",
    fabricInfo: "100% Double-Layered Crepe Georgette · Full satin lining",
    careInstructions: [
      "Dry clean only",
      "Steam from reverse side",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Contoured waist with fluid skirt. True to size.",
  },

  // =========================================================
  // KIDS' COLLECTION
  // =========================================================
  {
    id: "k-01",
    handle: "kids-basic-t-shirt",
    name: "Kids Basic T-Shirt",
    audience: "kids",
    category: "Kids T-Shirts",
    subcategories: ["Kids T-Shirts", "Boys Clothing", "Girls Clothing"],
    priceINR: 399,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Essentials", "Little Minimalists"],
    images: [
      "/images/studio-tees-rack.jpg",
      "/images/kids-boy-look.jpg",
      "/images/kids-girl-look.jpg",
    ],
    colors: [
      { name: "Soft Ivory", hex: "#F7F3EE" },
      { name: "Warm Sand", hex: "#D7CBB9" },
      { name: "Soft Charcoal", hex: "#2F2E2C" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k01", KIDS_SIZES, [
      { name: "Soft Ivory", hex: "#F7F3EE" },
      { name: "Warm Sand", hex: "#D7CBB9" },
      { name: "Soft Charcoal", hex: "#2F2E2C" },
    ]),
    description:
      "Ultra-soft breathable everyday crewneck crafted from 100% GOTS-certified organic cotton. Gentle against sensitive skin with reinforced collar ribbing for active days.",
    fabricInfo: "100% Organic Combed Cotton · 190 GSM · Hypoallergenic dyes",
    careInstructions: [
      "Machine wash warm or cold",
      "Line dry",
      "Warm iron if needed",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Comfortable everyday fit across ages 2–12Y.",
  },
  {
    id: "k-02",
    handle: "kids-printed-t-shirt",
    name: "Kids Printed T-Shirt",
    audience: "kids",
    category: "Kids T-Shirts",
    subcategories: ["Kids T-Shirts", "Boys Clothing", "Girls Clothing"],
    priceINR: 499,
    badge: "NEW",
    isNewArrival: true,
    collections: ["New Season", "Little Minimalists"],
    images: [
      "/images/kids-mono-boy.jpg",
      "/images/studio-tees-rack.jpg",
      "/images/banner-kids.jpg",
    ],
    colors: [
      { name: "Oatmeal", hex: "#E4DACB" },
      { name: "Off-White", hex: "#FAF8F5" },
      { name: "Obsidian", hex: "#141414" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k02", KIDS_SIZES, [
      { name: "Oatmeal", hex: "#E4DACB" },
      { name: "Off-White", hex: "#FAF8F5" },
      { name: "Obsidian", hex: "#141414" },
    ]),
    description:
      "Minimalist tonal chest artwork printed with water-based breathable inks on peached organic jersey. Soft, durable, and refined enough to pair with tailored chinos.",
    fabricInfo: "100% Peached Organic Cotton · Water-based soft print",
    careInstructions: [
      "Wash inside out cold",
      "Do not iron directly on print",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Relaxed play-ready cut.",
  },
  {
    id: "k-03",
    handle: "kids-casual-shirt",
    name: "Kids Casual Shirt",
    audience: "kids",
    category: "Boys Clothing",
    subcategories: ["Boys Clothing", "Kids Sets"],
    priceINR: 699,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["New Season", "Little Minimalists"],
    images: [
      "/images/kids-boy-shirt.jpg",
      "/images/kids-boy-look.jpg",
      "/images/banner-kids.jpg",
    ],
    colors: [
      { name: "Ivory Linen", hex: "#F5F0E6" },
      { name: "Warm Beige", hex: "#D7CBB9" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k03", KIDS_SIZES, [
      { name: "Ivory Linen", hex: "#F5F0E6" },
      { name: "Warm Beige", hex: "#D7CBB9" },
    ]),
    description:
      "Tailored in airy linen-cotton with natural shell-tone buttons and a relaxed collar. Keeps young wearers cool and polished from family brunches to school celebrations.",
    fabricInfo: "55% Linen, 45% Soft Organic Cotton · Pre-washed",
    careInstructions: [
      "Gentle cold machine wash",
      "Hang dry",
      "Light steam",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "True to age sizing.",
  },
  {
    id: "k-04",
    handle: "girls-summer-dress",
    name: "Girls Summer Dress",
    audience: "kids",
    category: "Dresses",
    subcategories: ["Dresses", "Girls Clothing"],
    priceINR: 899,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["Resort Edit", "Little Minimalists"],
    images: [
      "/images/kids-girl-look.jpg",
      "/images/kids-girl-knit.jpg",
      "/images/banner-kids.jpg",
    ],
    colors: [
      { name: "Warm Ivory", hex: "#F7F3EE" },
      { name: "Soft Sand", hex: "#DDD0BE" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k04", KIDS_SIZES, [
      { name: "Warm Ivory", hex: "#F7F3EE" },
      { name: "Soft Sand", hex: "#DDD0BE" },
    ]),
    description:
      "A timeless sunlit cotton silhouette with delicate shoulder gathers, breathable voile lining, and easy button-back fastening for effortless all-day comfort.",
    fabricInfo: "100% Featherlight Organic Cotton Cambric · Cotton lining",
    careInstructions: [
      "Cold gentle wash",
      "Dry in shade",
      "Low iron",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Easy A-line drape with room to move.",
  },
  {
    id: "k-05",
    handle: "boys-jeans",
    name: "Boys Jeans",
    audience: "kids",
    category: "Jeans & Bottomwear",
    subcategories: ["Jeans & Bottomwear", "Boys Clothing"],
    priceINR: 799,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Essentials", "Little Minimalists"],
    images: [
      "/images/kids-bottomwear-detail.jpg",
      "/images/kids-boy-look.jpg",
      "/images/banner-kids.jpg",
    ],
    colors: [
      { name: "Sand Khaki", hex: "#CBBCA8" },
      { name: "Slate Indigo", hex: "#38414E" },
      { name: "Charcoal", hex: "#2A2927" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k05", KIDS_SIZES, [
      { name: "Sand Khaki", hex: "#CBBCA8" },
      { name: "Slate Indigo", hex: "#38414E" },
      { name: "Charcoal", hex: "#2A2927" },
    ]),
    description:
      "Flexible straight-leg twill & denim built for active movement, featuring a hidden internal adjustable waistband and reinforced knee stitching.",
    fabricInfo: "98% Cotton, 2% Comfort Stretch Elastane",
    careInstructions: [
      "Machine wash cold inside out",
      "Tumble dry low or line dry",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Adjustable inner waist tabs for growing kids.",
  },
  {
    id: "k-06",
    handle: "girls-leggings",
    name: "Girls Leggings",
    audience: "kids",
    category: "Jeans & Bottomwear",
    subcategories: ["Jeans & Bottomwear", "Girls Clothing"],
    priceINR: 399,
    collections: ["Essentials", "Little Minimalists"],
    images: [
      "/images/kids-girl-look.jpg",
      "/images/kids-bottomwear-detail.jpg",
      "/images/kids-mono-girl.jpg",
    ],
    colors: [
      { name: "Warm Beige", hex: "#D7CBB9" },
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Soft Grey", hex: "#AEAAA3" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k06", KIDS_SIZES, [
      { name: "Warm Beige", hex: "#D7CBB9" },
      { name: "Obsidian Black", hex: "#141414" },
      { name: "Soft Grey", hex: "#AEAAA3" },
    ]),
    description:
      "Soft fine-rib cotton leggings with a plush non-roll elastic waistband. Pairs seamlessly beneath oversized tunics, knitwear, and everyday tees.",
    fabricInfo: "95% Organic Cotton Rib, 5% Elastane",
    careInstructions: [
      "Machine wash cold",
      "Dry flat or line dry",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Soft stretch ankle fit.",
  },
  {
    id: "k-07",
    handle: "kids-co-ord-set",
    name: "Kids Co-ord Set",
    audience: "kids",
    category: "Kids Sets",
    subcategories: ["Kids Sets", "Boys Clothing", "Girls Clothing"],
    priceINR: 999,
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["New Season", "Little Minimalists"],
    images: [
      "/images/banner-kids.jpg",
      "/images/kids-boy-look.jpg",
      "/images/kids-girl-look.jpg",
    ],
    colors: [
      { name: "Ivory & Beige", hex: "#E8DFD3" },
      { name: "Soft Stone", hex: "#B9B2A7" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k07", KIDS_SIZES, [
      { name: "Ivory & Beige", hex: "#E8DFD3" },
      { name: "Soft Stone", hex: "#B9B2A7" },
    ]),
    description:
      "A coordinated organic linen-cotton shirt and tailored relaxed-fit trouser set inspired by our adult Atelier silhouettes—crafted for effortless travel and celebrations.",
    fabricInfo: "60% Organic Cotton, 40% Linen · Breathable soft weave",
    careInstructions: [
      "Gentle cold wash",
      "Line dry in shade",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Includes matching top and bottom.",
  },
  {
    id: "k-08",
    handle: "kids-hoodie",
    name: "Kids Hoodie",
    audience: "kids",
    category: "Boys Clothing",
    subcategories: ["Boys Clothing", "Girls Clothing"],
    priceINR: 899,
    badge: "BEST SELLER",
    isBestSeller: true,
    collections: ["Winter Atelier", "Little Minimalists"],
    images: [
      "/images/kids-girl-knit.jpg",
      "/images/kids-mono-boy.jpg",
      "/images/detail-knit-texture.jpg",
    ],
    colors: [
      { name: "Oatmeal Heather", hex: "#D5CBBF" },
      { name: "Soft Grey", hex: "#A8A49E" },
      { name: "Obsidian", hex: "#141414" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k08", KIDS_SIZES, [
      { name: "Oatmeal Heather", hex: "#D5CBBF" },
      { name: "Soft Grey", hex: "#A8A49E" },
      { name: "Obsidian", hex: "#141414" },
    ]),
    description:
      "Cozy brushed-back French terry pullover with a double-lined hood, dropped shoulders, and clean kangaroo pocket for cool evenings.",
    fabricInfo: "100% Organic Cotton French Terry · 300 GSM",
    careInstructions: [
      "Cold machine wash",
      "Dry flat",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Relaxed layering fit.",
  },
  {
    id: "k-09",
    handle: "kids-ethnic-wear",
    name: "Kids Ethnic Wear",
    audience: "kids",
    category: "Ethnic Wear",
    subcategories: ["Ethnic Wear", "Kids Sets"],
    priceINR: 1299,
    badge: "NEW",
    isNewArrival: true,
    collections: ["Festive Edit", "Little Minimalists"],
    images: [
      "/images/kids-boy-shirt.jpg",
      "/images/banner-kids.jpg",
      "/images/detail-linen-weave.jpg",
    ],
    colors: [
      { name: "Ivory & Gold-Beige", hex: "#EFE7DA" },
      { name: "Sand", hex: "#D7CBB9" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k09", KIDS_SIZES, [
      { name: "Ivory & Gold-Beige", hex: "#EFE7DA" },
      { name: "Sand", hex: "#D7CBB9" },
    ]),
    description:
      "Understated contemporary festive kurta set tailored in luminous cotton-silk slub with a clean mandarin collar and tonal woven placket. Breathable comfort for long celebrations.",
    fabricInfo: "75% Mulmul Cotton, 25% Silk Viscose · Soft cotton lining",
    careInstructions: [
      "Gentle hand wash cold or dry clean",
      "Steam lightly",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Includes kurta and relaxed straight pyjama.",
  },
  {
    id: "k-10",
    handle: "kids-party-wear-dress",
    name: "Kids Party Wear Dress",
    audience: "kids",
    category: "Dresses",
    subcategories: ["Dresses", "Girls Clothing", "Ethnic Wear"],
    priceINR: 1499,
    badge: "LIMITED",
    isNewArrival: true,
    isBestSeller: true,
    collections: ["Evening Capsule", "Festive Edit"],
    images: [
      "/images/kids-mono-girl.jpg",
      "/images/kids-girl-look.jpg",
      "/images/kids-girl-knit.jpg",
    ],
    colors: [
      { name: "Champagne Ivory", hex: "#F3ECE2" },
      { name: "Warm Beige", hex: "#CEBEA8" },
    ],
    sizes: KIDS_SIZES,
    variants: buildVariants("k10", KIDS_SIZES, [
      { name: "Champagne Ivory", hex: "#F3ECE2" },
      { name: "Warm Beige", hex: "#CEBEA8" },
    ]),
    description:
      "Elevated celebration silhouette with soft pleated volume, concealed back zip, and ultra-soft breathable cotton voile lining so little ones stay comfortable all evening.",
    fabricInfo: "Organic Cotton Organza Overlay · 100% Cotton Mul Lining",
    careInstructions: [
      "Dry clean or delicate cold hand wash",
      "Hang dry",
    ],
    deliveryInfo: STANDARD_DELIVERY,
    returnInfo: STANDARD_RETURNS,
    fitNote: "Knee-to-midi celebration length.",
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && p.audience === product.audience
  ).slice(0, count);
}
