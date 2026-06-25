import { dispatchAction } from '../../src/actions/dispatcher';
import { useCartStore } from '../../src/store/cartStore';

// Mock linking
jest.mock('react-native', () => ({
  Linking: {
    openURL: jest.fn(),
  },
}));

describe('Dispatcher', () => {
  beforeEach(() => {
    useCartStore.setState({ items: {} });
    jest.clearAllMocks();
  });

  it('handles ADD_TO_CART action', () => {
    dispatchAction({ type: 'ADD_TO_CART', payload: { productId: 'p1', quantity: 2 } });
    const state = useCartStore.getState();
    expect(state.items['p1']).toBe(2);
  });

  it('handles DEEP_LINK action', () => {
    const { Linking } = require('react-native');
    dispatchAction({ type: 'DEEP_LINK', payload: { url: 'app://test' } });
    expect(Linking.openURL).toHaveBeenCalledWith('app://test');
  });

  it('handles APPLY_MYSTERY_GIFT_COUPON action', () => {
    // Should log but not crash
    expect(() => {
      dispatchAction({ type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { couponCode: '123' } });
    }).not.toThrow();
  });
});
