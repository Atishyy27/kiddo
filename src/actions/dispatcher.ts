import { SDUIAction } from './types';
import { useCartStore } from '../store/cartStore';

export const dispatchAction = (action: SDUIAction) => {
  console.log(`[Dispatcher] Dispatching action: ${action.type}`, action.payload);

  switch (action.type) {
    case 'ADD_TO_CART':
      if (action.payload?.productId) {
        useCartStore.getState().addItem(action.payload.productId);
      }
      break;
    case 'DEEP_LINK':
      console.log(`[Dispatcher] Navigating to: ${action.payload?.url}`);
      break;
    case 'APPLY_MYSTERY_GIFT_COUPON':
      console.log(`[Dispatcher] Applying coupon: ${action.payload?.couponCode}`);
      break;
    default:
      console.warn(`[Dispatcher] Unhandled action type: ${action.type}`);
  }
};
