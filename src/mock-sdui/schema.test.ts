import { SDUIPagePayloadSchema } from './schema';

describe('SDUI Schema Validation', () => {
  it('accepts valid payload', () => {
    const valid = {
      metadata: {
        pageId: "home_01",
        version: "1.2.0",
        generatedAt: "2026-06-25T01:30:00.000Z"
      },
      theme: {
        primary: "#2563EB",
        secondary: "#10B981",
        background: "#F0FDF4",
        text: "#0F172A"
      },
      campaign: {
        id: "back_to_school",
        name: "Back To School"
      },
      components: [
        {
          id: "c1",
          type: "PRODUCT_GRID_2X2",
          title: "Grid",
          products: [
            {
              id: "p1",
              name: "Pencil",
              imageUrl: "http://example.com/p.jpg",
              price: 10
            }
          ]
        }
      ]
    };

    expect(SDUIPagePayloadSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects invalid payload', () => {
    expect(SDUIPagePayloadSchema.safeParse({}).success).toBe(false);
  });
});
