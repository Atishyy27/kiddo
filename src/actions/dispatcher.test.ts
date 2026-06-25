import { dispatchAction } from './dispatcher';
import { useCartStore } from '../store/cartStore';
import { useConfettiStore } from '../store/confettiStore';

jest.mock('../store/cartStore');
jest.mock('../store/confettiStore');

describe('SDUI Dispatcher', () => {
  let consoleLogSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    
    // Setup mock implementations for Zustand stores
    (useCartStore.getState as jest.Mock) = jest.fn().mockReturnValue({
      addItem: jest.fn()
    });
    
    (useConfettiStore.getState as jest.Mock) = jest.fn().mockReturnValue({
      triggerConfetti: jest.fn()
    });
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  it('dispatches ADD_TO_CART', () => {
    dispatchAction({ type: 'ADD_TO_CART', payload: { productId: '123', quantity: 1 } });
    expect(useCartStore.getState().addItem).toHaveBeenCalledWith('123');
  });

  it('dispatches DEEP_LINK', () => {
    dispatchAction({ type: 'DEEP_LINK', payload: { url: 'app://test' } });
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Navigating to: app://test'));
  });

  it('dispatches APPLY_MYSTERY_GIFT_COUPON', () => {
    dispatchAction({ type: 'APPLY_MYSTERY_GIFT_COUPON', payload: { couponCode: 'FREE' } });
    expect(useConfettiStore.getState().triggerConfetti).toHaveBeenCalled();
  });
});
