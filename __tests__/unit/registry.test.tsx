import React from 'react';
import { render } from '@testing-library/react-native';
import { SDUIRenderer } from '../../src/components/sdui/SDUIRenderer';
import { ThemeProvider } from '../../src/theme/ThemeProvider';

describe('SDUIRenderer Registry', () => {
  const theme = { primary: '#000', secondary: '#111', background: '#fff', text: '#222' };

  it('renders a known component (BANNER_CAROUSEL)', () => {
    const components = [
      {
        id: '1',
        type: 'BANNER_CAROUSEL',
        banners: []
      }
    ] as any;

    const { queryByTestId, toJSON } = render(
      <ThemeProvider theme={theme}>
        <SDUIRenderer components={components} />
      </ThemeProvider>
    );

    // It shouldn't crash.
    expect(toJSON()).toBeTruthy();
  });

  it('renders UnknownComponent fallback for unrecognized types safely', () => {
    const components = [
      {
        id: 'unknown_1',
        type: 'WEIRD_FUTURE_COMPONENT',
        someData: 'foo'
      }
    ] as any;

    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <SDUIRenderer components={components} />
      </ThemeProvider>
    );

    // Should display the unknown fallback
    expect(getByText('Unsupported component: WEIRD_FUTURE_COMPONENT')).toBeTruthy();
  });
});
