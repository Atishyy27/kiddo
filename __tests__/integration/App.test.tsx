import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import App from '../../App';
import { useCartStore } from '../../src/store/cartStore';

jest.mock('../../src/mock-sdui/payloads/back_to_school.json', () => ({
  metadata: { pageId: 'h1', version: '1.0', generatedAt: '2023' },
  theme: { primary: '#000', secondary: '#111', background: '#fff', text: '#222' },
  campaign: { id: 'c1', name: 'BTS' },
  components: [
    {
      id: 'collection_1',
      type: 'DYNAMIC_COLLECTION',
      title: 'School Supplies Test',
      items: [
        { id: 'p1', name: 'Test Pencil', imageUrl: 'http://img.com', price: 10, action: { type: 'ADD_TO_CART', payload: { productId: 'p1', quantity: 1 } } }
      ]
    }
  ]
}));

describe('App Integration', () => {
  beforeEach(() => {
    useCartStore.setState({ items: {} });
    jest.clearAllMocks();
  });

  it('renders the initial campaign payload correctly', () => {
    const { getByText } = render(<App />);
    expect(getByText('School Supplies Test')).toBeTruthy();
    expect(getByText('Test Pencil')).toBeTruthy();
  });

  it('increments cart correctly when ADD button is pressed', () => {
    const { getByText, getAllByText } = render(<App />);
    
    // The FloatingCart is in the DOM. Initial state is 0.
    const addButtons = getAllByText('ADD');
    fireEvent.press(addButtons[0]);

    // The cart state updates synchronously. The FloatingCart badge should show '1'
    expect(getByText('1')).toBeTruthy();
    expect(getByText('Item')).toBeTruthy(); 
  });

  it('switches campaign when DEV panel button is pressed', () => {
    const { getByText, queryByText } = render(<App />);
    
    expect(getByText('School Supplies Test')).toBeTruthy();

    const summerButton = getByText('Summer Playhouse');
    fireEvent.press(summerButton);

    // After switching, the summer payload takes over.
    // The "School Supplies Test" string should no longer be in the tree.
    expect(queryByText('School Supplies Test')).toBeFalsy();
  });
});
