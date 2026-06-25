import { z } from 'zod';

export const SDUIActionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('ADD_TO_CART'),
    payload: z.object({
      productId: z.string(),
      quantity: z.number(),
    }),
  }),
  z.object({
    type: z.literal('DEEP_LINK'),
    payload: z.object({
      url: z.string(),
    }),
  }),
  z.object({
    type: z.literal('APPLY_MYSTERY_GIFT_COUPON'),
    payload: z.object({
      couponCode: z.string(),
    }),
  }),
]);

export const SDUIBannerHeroSchema = z.object({
  id: z.string(),
  type: z.literal('BANNER_HERO'),
  imageUrl: z.string(),
  title: z.string(),
  subtitle: z.string(),
  action: SDUIActionSchema.optional(),
});

export const SDUIBannerCarouselItemSchema = z.object({
  id: z.string(),
  imageUrl: z.string(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  ctaText: z.string().optional(),
  action: SDUIActionSchema.optional(),
});

export const SDUIBannerCarouselSchema = z.object({
  id: z.string(),
  type: z.literal('BANNER_CAROUSEL'),
  banners: z.array(SDUIBannerCarouselItemSchema),
});

export const SDUIProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: z.string(),
  price: z.number(),
  originalPrice: z.number().optional(),
  discountText: z.string().optional(),
  campaignTag: z.string().optional(),
  action: SDUIActionSchema.optional(),
});

export const SDUIProductGrid2x2Schema = z.object({
  id: z.string(),
  type: z.literal('PRODUCT_GRID_2X2'),
  title: z.string(),
  subtitle: z.string().optional(),
  viewAllAction: SDUIActionSchema.optional(),
  products: z.array(SDUIProductSchema),
});

export const SDUIDynamicCollectionItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: z.string(),
  price: z.number(),
  originalPrice: z.number().optional(),
  discountText: z.string().optional(),
  campaignTag: z.string().optional(),
  action: SDUIActionSchema.optional(),
});

export const SDUIDynamicCollectionSchema = z.object({
  id: z.string(),
  type: z.literal('DYNAMIC_COLLECTION'),
  title: z.string(),
  subtitle: z.string().optional(),
  viewAllAction: SDUIActionSchema.optional(),
  themeTag: z.string().optional(),
  items: z.array(SDUIDynamicCollectionItemSchema),
});

export const SDUIFullScreenOverlaySchema = z.object({
  id: z.string(),
  type: z.literal('FULL_SCREEN_OVERLAY'),
  animation_url: z.string(),
});

export const SDUIComponentSchema = z.discriminatedUnion('type', [
  SDUIBannerHeroSchema,
  SDUIBannerCarouselSchema,
  SDUIProductGrid2x2Schema,
  SDUIDynamicCollectionSchema,
  SDUIFullScreenOverlaySchema,
]);

export const SDUIPagePayloadSchema = z.object({
  metadata: z.object({
    pageId: z.string(),
    version: z.string(),
    generatedAt: z.string(),
  }),
  theme: z.object({
    primary: z.string(),
    secondary: z.string(),
    background: z.string(),
    text: z.string(),
  }),
  campaign: z.object({
    id: z.string(),
    name: z.string(),
    overlay: z.string().nullable().optional(),
    animation_url: z.string().nullable().optional(),
  }),
  components: z.any().array().transform((components) => {
    // Graceful error handling for renderer resilience testing
    return components.map((comp) => {
      const result = SDUIComponentSchema.safeParse(comp);
      if (!result.success) {
        if (__DEV__) {
          console.warn(`[SDUI] Gracefully handled unknown/invalid component: ${comp?.type}`);
        }
        return { id: comp?.id || Math.random().toString(), type: 'UNKNOWN_COMPONENT_FALLBACK' };
      }
      return result.data;
    });
  }),
});
