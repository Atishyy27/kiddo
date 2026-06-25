import React from 'react';
import { render } from '@testing-library/react-native';
import { SDUIRenderer } from './SDUIRenderer';

describe('SDUIRenderer', () => {
  it('renders BannerHero', () => {
    const components: any = [
      {
        id: "hero_1",
        type: "BANNER_HERO",
        imageUrl: "http://example.com/hero.jpg",
        title: "Test Hero",
        subtitle: "Hero Subtitle"
      }
    ];

    const { getByText } = render(<SDUIRenderer components={components} />);
    expect(getByText('Test Hero')).toBeTruthy();
  });

  it('renders DynamicCollection', () => {
    const components: any = [
      {
        id: "collection_1",
        type: "DYNAMIC_COLLECTION",
        title: "Test Collection",
        items: []
      }
    ];

    const { getByText } = render(<SDUIRenderer components={components} />);
    expect(getByText('Test Collection')).toBeTruthy();
  });

  it('renders UnknownComponentFallback', () => {
    const components: any = [
      {
        id: "unknown_1",
        type: "UNKNOWN_COMPONENT"
      }
    ];

    const { getByText } = render(<SDUIRenderer components={components} />);
    // Our fallback UI text
    expect(getByText('Ignored component:')).toBeTruthy();
    expect(getByText('UNKNOWN_COMPONENT')).toBeTruthy();
  });
});
