export type Audience = "women" | "kids";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  shopifyVariantId?: string;
  size: string;
  color: string;
  inStock: boolean;
  sku: string;
}

export interface Product {
  id: string;
  handle: string;
  shopifyProductId?: string;
  name: string;
  audience: Audience;
  category: string;
  subcategories: string[];
  priceINR: number;
  compareAtPriceINR?: number;
  badge?: "NEW" | "BEST SELLER" | "LIMITED";
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  collections: string[];
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  variants: ProductVariant[];
  description: string;
  fabricInfo: string;
  careInstructions: string[];
  deliveryInfo: string;
  returnInfo: string;
  fitNote: string;
}

export interface CartItem {
  lineId: string;
  productId: string;
  handle: string;
  name: string;
  audience: Audience;
  priceINR: number;
  image: string;
  size: string;
  color: ProductColor;
  quantity: number;
  variantId: string;
}

export interface CategoryTile {
  id: string;
  name: string;
  audience: Audience;
  slug: string;
  image: string;
  description: string;
}
