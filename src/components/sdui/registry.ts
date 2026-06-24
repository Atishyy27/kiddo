import React from 'react';
import { BannerHero } from '../BannerHero';
import { ProductGrid2x2 } from '../ProductGrid2x2';
import { DynamicCollection } from '../DynamicCollection';
import { FullScreenOverlay } from '../FullScreenOverlay';

export const ComponentRegistry: Record<string, React.ComponentType<any>> = {
  BANNER_HERO: BannerHero,
  PRODUCT_GRID_2X2: ProductGrid2x2,
  DYNAMIC_COLLECTION: DynamicCollection,
  FULL_SCREEN_OVERLAY: FullScreenOverlay,
};
