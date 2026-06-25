import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '../../src/theme/ThemeProvider';
import { useTheme } from '../../src/theme/ThemeContext';

const TestComponent = () => {
  const theme = useTheme();
  return <Text testID="theme-text">{theme.primary}</Text>;
};

describe('ThemeContext', () => {
  it('provides the correct theme values to consumers', () => {
    const customTheme = {
      primary: '#123456',
      secondary: '#654321',
      background: '#ffffff',
      text: '#000000'
    };

    const { getByTestId } = render(
      <ThemeProvider theme={customTheme}>
        <TestComponent />
      </ThemeProvider>
    );

    const textEl = getByTestId('theme-text');
    expect(textEl.props.children).toBe('#123456');
  });

  it('throws an error if useTheme is used outside ThemeProvider', () => {
    // Suppress console.error for this expected error test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => render(<TestComponent />)).toThrow('useTheme must be used within a ThemeProvider');
    
    consoleSpy.mockRestore();
  });
});
