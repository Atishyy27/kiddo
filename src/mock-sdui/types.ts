export interface SDUIRootMetadata {
  pageId: string;
  version: string;
  generatedAt: string;
}

export interface SDUITheme {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface SDUICampaign {
  id: string;
  name: string;
  overlay: string | null;
  animation_url: string | null;
}

export type SDUIAction =
  | { type: 'ADD_TO_CART'; payload: { productId: string; quantity: number } }
  | { type: 'DEEP_LINK'; payload: { url: string } }
  | { type: 'APPLY_MYSTERY_GIFT_COUPON'; payload: { couponCode: string } };

export interface SDUIBannerHero {
  id: string;
  type: 'BANNER_HERO';
  imageUrl: string;
  title: string;
  subtitle: string;
  action?: SDUIAction;
}

export interface SDUIBannerCarouselItem {
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  action?: SDUIAction;
}

export interface SDUIBannerCarousel {
  id: string;
  type: 'BANNER_CAROUSEL';
  banners: SDUIBannerCarouselItem[];
}

export interface SDUIProduct {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  originalPrice: number;
  discountText?: string;
  campaignTag?: string;
  action?: SDUIAction;
}

export interface SDUIProductGrid2x2 {
  id: string;
  type: 'PRODUCT_GRID_2X2';
  title: string;
  subtitle?: string;
  viewAllAction?: SDUIAction;
  products: SDUIProduct[];
}

export interface SDUIDynamicCollectionItem {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  action?: SDUIAction;
}

export interface SDUIDynamicCollection {
  id: string;
  type: 'DYNAMIC_COLLECTION';
  title: string;
  subtitle?: string;
  viewAllAction?: SDUIAction;
  themeTag: string;
  items: SDUIDynamicCollectionItem[];
}

export interface SDUIFullScreenOverlay {
  id: string;
  type: 'FULL_SCREEN_OVERLAY';
  animation_url: string;
}

export type SDUIComponent =
  | SDUIBannerHero
  | SDUIBannerCarousel
  | SDUIProductGrid2x2
  | SDUIDynamicCollection
  | SDUIFullScreenOverlay;

export interface SDUIPagePayload {
  metadata: SDUIRootMetadata;
  theme: SDUITheme;
  campaign: SDUICampaign;
  components: SDUIComponent[];
}
