import { ProductImage } from './product.types';

/**
 * Represents an individual line-item in the cart
 */
export interface CartItem {
  /** Unique identifier for the line item */
  id: string;
  /** The parent product identifier */
  product_id: string;
  /** The specific variant identifier */
  variant_id: string;
  /** Title of the product */
  title: string;
  /** Title of the chosen variant */
  variant_title: string;
  /** Base price for the item */
  price: number;
  /** Quantity of this item added */
  quantity: number;
  /** Item thumbnail image relative data */
  image: ProductImage;
}

/**
 * Represents the current state of a user's shopping cart
 */
export interface Cart {
  /** Unique session cart identifier */
  id: string;
  /** Collection of line-items presently in cart */
  items: CartItem[];
  /** Total sum before shipping or taxes */
  subtotal: number;
  /** Processing currency unit */
  currency: string;
  /** Overall number of distinct items */
  items_count: number;
}

/**
 * Payload sent when adding an item to the cart
 */
export interface AddToCartPayload {
  /** Product targeted */
  product_id: string;
  /** Variant specific ID */
  variant_id: string;
  /** Quantity to add */
  quantity: number;
}
