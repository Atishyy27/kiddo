export type ActionType = 'ADD_TO_CART' | 'DEEP_LINK' | 'APPLY_MYSTERY_GIFT_COUPON';

export interface AddToCartPayload {
  productId: string;
}

export interface DeepLinkPayload {
  url: string;
}

export interface ApplyMysteryGiftCouponPayload {
  couponCode: string;
}

export interface ActionPayloadMap {
  ADD_TO_CART: AddToCartPayload;
  DEEP_LINK: DeepLinkPayload;
  APPLY_MYSTERY_GIFT_COUPON: ApplyMysteryGiftCouponPayload;
}

export type SDUIAction = {
  [K in keyof ActionPayloadMap]: {
    type: K;
    payload?: ActionPayloadMap[K];
  };
}[keyof ActionPayloadMap];
