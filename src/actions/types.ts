export type ActionType = 'ADD_TO_CART' | 'DEEP_LINK' | 'APPLY_MYSTERY_GIFT_COUPON';

export interface SDUIAction {
  type: ActionType;
  payload?: any;
}
