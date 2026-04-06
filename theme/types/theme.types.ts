/**
 * Configuration for the RODIX Theme.
 */
export interface ThemeConfig {
  /**
   * Theme meta information
   */
  meta: {
    /** The display name of the theme */
    name: string;
    /** The version of the theme */
    version: string;
    /** The style variant identifier */
    style: string;
  };
  /**
   * Color system tokens
   */
  colors: {
    /** Primary brand color */
    primary: string;
    /** Hover variation for primary elements */
    primary_hover: string;
    /** Secondary brand color */
    secondary: string;
    /** Base background color */
    background: string;
    /** Surface color for cards, sections, etc. */
    surface: string;
    /** Subtle border color */
    border: string;
    /** Main text color */
    text_primary: string;
    /** Less prominent text color */
    text_secondary: string;
    /** Faded or muted text color */
    text_muted: string;
    /** Accent color */
    accent: string;
    /** Color for errors or destructive actions */
    error: string;
    /** Color for successes or positive feedback */
    success: string;
  };
  /**
   * Typography parameters
   */
  typography: {
    /** Font family for headings */
    font_heading: string;
    /** Font family for body text */
    font_body: string;
    /** The scaling scheme for fonts */
    scale: 'compact' | 'comfortable' | 'spacious';
  };
  /**
   * Layout settings
   */
  layout: {
    /** Maximum width for content containers */
    container_max_width: string;
    /** Standard border radius */
    border_radius: string;
    /** Small border radius */
    border_radius_sm: string;
    /** Large border radius */
    border_radius_lg: string;
  };
  /**
   * Header settings
   */
  header: {
    /** Whether the header remains sticky on scroll */
    sticky: boolean;
    /** Whether the header should be transparent when over the hero section */
    transparent_on_hero: boolean;
    /** Whether to show an announcement bar */
    show_announcement: boolean;
    /** Current announcement text */
    announcement_text: string;
    /** Background color for announcement bar */
    announcement_bg: string;
  };
  /**
   * Hero section properties
   */
  hero: {
    /** Base height of the hero block */
    height: string;
    /** Opacity level for hero image overlays */
    overlay_opacity: number;
    /** Text alignment/position within the hero */
    text_position: 'left' | 'center' | 'right';
  };
  /**
   * Characteristics of product cards
   */
  product_card: {
    /** Show add to cart button quickly */
    show_quick_add: boolean;
    /** Show add to wishlist button */
    show_wishlist: boolean;
    /** Show sale/new badges */
    show_badges: boolean;
    /** Standardized image aspect ratio */
    image_ratio: string;
    /** The visual effect when hovering */
    hover_effect: 'zoom' | 'fade' | 'slide';
  };
  /**
   * Cart behavior and settings
   */
  cart: {
    /** Component type representing the cart */
    type: 'drawer' | 'page';
    /** Whether to show cart-level recommendations */
    show_recommendations: boolean;
    /** The threshold to reach for free shipping */
    free_shipping_threshold: number;
  };
  /**
   * Footer layout settings
   */
  footer: {
    /** How many grid columns the footer occupies (on desktop) */
    columns: 1 | 2 | 3 | 4;
    /** Show supported payment methods */
    show_payment_icons: boolean;
    /** Show links to social platforms */
    show_social: boolean;
  };
}
