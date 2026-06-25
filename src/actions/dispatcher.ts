import { SDUIAction, ActionType, ActionPayloadMap } from './types';
import { useCartStore } from '../store/cartStore';

import { useConfettiStore } from '../store/confettiStore';

type ActionHandlers = {
  [K in ActionType]: (payload?: ActionPayloadMap[K]) => void;
};

const actionHandlers: ActionHandlers = {
  ADD_TO_CART: (payload) => {
    if (payload?.productId) {
      useCartStore.getState().addItem(payload.productId);
    }
  },
  DEEP_LINK: (payload) => {
    if (__DEV__) {
      console.log(`[Dispatcher] Navigating to: ${payload?.url}`);
    }
  },
  APPLY_MYSTERY_GIFT_COUPON: (payload) => {
    if (__DEV__) {
      console.log(`[Dispatcher] Applying coupon: ${payload?.couponCode}`);
    }
    useConfettiStore.getState().triggerConfetti();
  }
};

export const dispatchAction = (action: SDUIAction) => {
  if (__DEV__) {
    console.log(`[Dispatcher] Dispatching action: ${action.type}`, action.payload);
  }

  const handler = actionHandlers[action.type] as (payload?: any) => void;
  if (handler) {
    try {
      handler(action.payload);
    } catch (error) {
      if (__DEV__) {
        console.error(`[Dispatcher] Error executing action ${action.type}:`, error);
      }
    }
  } else {
    if (__DEV__) {
      console.warn(`[Dispatcher] Unhandled action type: ${action.type}`);
    }
  }
};
