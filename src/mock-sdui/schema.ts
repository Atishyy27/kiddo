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

export const SDUIProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: z.string(),
  price: z.number(),
  originalPrice: z.number(),
  action: SDUIActionSchema.optional(),
});

export const SDUIProductGrid2x2Schema = z.object({
  id: z.string(),
  type: z.literal('PRODUCT_GRID_2X2'),
  title: z.string(),
  products: z.array(SDUIProductSchema),
});

export const SDUIDynamicCollectionItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: z.string(),
  price: z.number(),
  action: SDUIActionSchema.optional(),
});

export const SDUIDynamicCollectionSchema = z.object({
  id: z.string(),
  type: z.literal('DYNAMIC_COLLECTION'),
  title: z.string(),
  themeTag: z.string(),
  items: z.array(SDUIDynamicCollectionItemSchema),
});

export const SDUIFullScreenOverlaySchema = z.object({
  id: z.string(),
  type: z.literal('FULL_SCREEN_OVERLAY'),
  animation_url: z.string(),
});

export const SDUIComponentSchema = z.union([
  SDUIBannerHeroSchema,
  SDUIProductGrid2x2Schema,
  SDUIDynamicCollectionSchema,
  SDUIFullScreenOverlaySchema,
  z.object({ type: z.string() }).passthrough(), // Catch-all for unknown components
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
    overlay: z.string().nullable(),
    animation_url: z.string().nullable(),
  }),
  components: z.any().array().transform((components) => {
    // Graceful error handling for renderer resilience testing
    return components.filter((comp) => {
      const result = SDUIComponentSchema.safeParse(comp);
      if (!result.success) {
        console.warn(`Dropping unknown or invalid component: ${comp?.type}`);
        return false;
      }
      return true;
    });
  }),
});
