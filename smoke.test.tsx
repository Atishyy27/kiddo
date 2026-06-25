import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import App from './App';

describe('App Integration Smoke Test', () => {
  it('renders app, switches campaign, and handles interactions', async () => {
    const { getByText, queryByText, findAllByText } = render(<App />);

    // Initial render should show Back To School campaign title (Lunchboxes)
    expect(getByText('Lunchboxes')).toBeTruthy();
    
    // Tap Add to Cart on the first item
    const addButtons = await findAllByText('ADD');
    expect(addButtons.length).toBeGreaterThan(0);
    
    // Fire click on first ADD button
    fireEvent.press(addButtons[0]);

    // Switch Campaign
    const summerButton = getByText('Summer Playhouse');
    fireEvent.press(summerButton);

    // Assert that new campaign is loaded (e.g. Summer Outfits or whatever)
    expect(queryByText('Lunchboxes')).toBeNull();
  });
});
