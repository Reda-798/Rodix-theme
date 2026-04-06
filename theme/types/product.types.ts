/**
 * Represents a single product image
 */
export interface ProductImage {
  /** Unique identifier for the image */
  id: string;
  /** Actual image URL or path */
  src: string;
  /** Alternative text for accessibility */
  alt: string;
  /** Width in pixels */
  width: number;
  /** Height in pixels */
  height: number;
}

/**
 * Represents a specific variant of a product
 */
export interface ProductVariant {
  /** Unique identifier for the variant */
  id: string;
  /** Variant specific title (e.g. "Red / M") */
  title: string;
  /** Current price */
  price: number;
  /** Original price for comparison, if on sale */
  compare_at_price: number | null;
  /** Stock keeping unit string */
  sku: string;
  /** Stock availability status */
  available: boolean;
  /** Associated options resolving to this variant */
  options: Record<string, string>;
}

/**
 * Represents a full product in the catalog
 */
export interface Product {
  /** Unique database identifier */
  id: string;
  /** URL-friendly identifier string */
  handle: string;
  /** Name of the product */
  title: string;
  /** Full HTML or rich description */
  description: string;
  /** Brief summary or excerpt */
  short_description: string;
  /** Array of available product images */
  images: ProductImage[];
  /** Array of associated product variants */
  variants: ProductVariant[];
  /** Array of attached categorised tags */
  tags: string[];
  /** Manufacturer or brand name */
  vendor: string;
  /** ID of the parent collection */
  collection_id: string;
  /** Creation timestamp */
  created_at: string;
}

/**
 * Represents a collection of products
 */
export interface Collection {
  /** Unique database identifier */
  id: string;
  /** URL-friendly identifier string */
  handle: string;
  /** Name of the collection */
  title: string;
  /** Descriptive text for the collection */
  description: string;
  /** Prominent image for the collection, if available */
  image: ProductImage | null;
  /** Number of active products in the collection */
  products_count: number;
}
