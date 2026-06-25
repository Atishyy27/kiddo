# Kiddo Quick Commerce: Server-Driven UI (SDUI) Implementation

## Project Overview
This repository contains a production-grade Server-Driven UI (SDUI) architecture implemented in React Native. The goal of this system is to dynamically render high-fidelity, highly optimized native views completely derived from a remote JSON payload without requiring App Store updates. The UI and feature logic emulate top-tier quick-commerce experiences (e.g., Blinkit, Zepto, Swiggy Instamart).

## Assignment Goals
1. **Architectural Purity**: Establish a rigid abstraction boundary between data parsing, component registry, and view rendering.
2. **Performance First**: Ensure 60fps scrolling and interaction, absorbing cascade re-renders using advanced memoization and layout engines.
3. **Resilience**: The app must elegantly handle malformed payloads, unknown component types, and missing fields without crashing.
4. **Developer Experience**: Provide strict TypeScript types, robust Zod schemas, and comprehensive logging.

---

## SDUI Architecture

### Component Registry (Factory Pattern)
The core of the architecture lies in the Factory Pattern (`SDUIFactory.tsx`). Instead of rigid switch-cases, the app utilizes a centralized `ComponentRegistry`. When a new SDUI JSON payload arrives, the `FlashList` iterates through the nodes, passing them to the Factory. The Factory simply looks up the node's `type` against the Registry and lazy-loads the corresponding React Native module. 

### JSON Schema
All inbound payloads are rigorously scrubbed through `schema.ts` using `zod`. The schema enforces `strict` types for known components. Instead of throwing fatal errors on unrecognized layouts, it intercepts malformed blocks and gracefully falls back to an `UNKNOWN_COMPONENT`, guaranteeing that an experimental backend deployment won't break legacy app versions.

### Theme Engine & Campaign Engine
The payloads dictate more than just UI nodes; they dictate the entire sensory experience of the app.
- **Runtime Theme Injection**: Colors are parsed from the payload (`payload.theme.primary`, etc.) and injected into a React Context (`ThemeContext.tsx`). This completely bypasses hardcoded style files, allowing the backend to instantly repaint the app (e.g., green for grocery, blue for school supplies).
- **Campaign Engine**: The root schema supports a dedicated `campaign` object, powering contextual overlays, specific Lottie animations, and customized typography depending on the user's cohort or active promotion.

### Universal Action Dispatcher
Components are entirely stateless regarding business logic. Taps and gestures trigger a payload-defined `action` object (e.g., `{ type: "ADD_TO_CART", payload: { productId: "123" } }`). The `dispatchAction` function routes these requests to their respective handlers (Zustand stores, navigation controllers), maintaining strict view-logic separation.

---

## Rendering Flow & Render Isolation Strategy

### Rendering Flow
1. **Fetch**: `App.tsx` receives the JSON payload.
2. **Validate**: Zod validates the structure.
3. **Theme**: The payload's theme definitions wrap the app in the `ThemeProvider`.
4. **Iterate**: `SDUIRenderer` feeds the components array to Shopify's `FlashList`.
5. **Instantiate**: `SDUIFactory` resolves `type` and renders the physical view.

### Render Isolation Strategy
By combining `React.memo` with custom `(prevProps, nextProps)` comparators in the leaf nodes, the tree absorbs prop-drilling updates. For example, when the Floating Cart count increments in Zustand, the main FlashList and all its children completely ignore the render cycle, preserving the JS thread budget.

---

## Performance Optimizations

### React.memo Strategy
Leaf components like `ProductCard` utilize explicit `React.memo` wrappers. Critical callbacks like `handlePress` are memoized using `useCallback` explicitly checking dependencies (like `scaleAnim`), ensuring that interaction physics do not trigger React VDOM diffs.

### FlashList Optimizations
The system ditches the standard `FlatList` in favor of `@shopify/flash-list` for the main vertical feed. 
- **Type Pooling**: We provide an explicit `getItemType` so FlashList can intelligently pool memory for `BANNER_HERO` separately from `PRODUCT_GRID_2X2`.
- **Layout Estimation**: An `overrideItemLayout` hook calculates hard heights ahead of time, preventing layout jitter and eliminating the need for dynamic measurement on mount.

---

## Error Handling & Unknown Component Resilience
The UI is built to survive chaos:
- **ErrorBoundary**: Every resolved component inside `SDUIFactory` is wrapped in an `SDUIErrorBoundary`. If a deeply nested dynamic collection throws an error, only that section collapses; the rest of the feed remains interactive.
- **Unknown Resilience**: If the backend pushes a `"type": "NEW_FEATURE"` that the client doesn't have in its Registry, the Factory intercepts the miss and renders a zero-height `null` block in production (or a yellow debug block in DEV), preventing a fatal crash.

---

## Testing Strategy
The architecture guarantees high testability through decoupling:
1. **Zod Validation**: `schema.test.ts` validates payloads purely as JSON data without mounting views.
2. **Renderer Fallbacks**: `renderer.test.tsx` mounts the SDUI tree using React Native Testing Library, deliberately injecting bad data to assert the Factory's fallback resilience.
3. **Dispatcher Spies**: `dispatcher.test.ts` mounts the unified router to verify actions trigger the appropriate Zustand store mutations.
4. **Smoke Integration**: `smoke.test.tsx` maps a full user journey spanning schema-parse to cart-increment.
5. **Load Testing**: A `k6` script (`load.js`) exists to test API throughput of the JSON payload delivery.

---

## Folder Structure

```text
src/
├── actions/
│   ├── dispatcher.ts     # Universal Action Router
│   ├── types.ts          # Action Types
├── components/
│   ├── sdui/             # Core SDUI Engine (Renderer, Factory, ErrorBoundary)
│   ├── DynamicCollection/# Reusable SDUI Components
│   ├── ProductCard/      # Leaf UI Nodes
│   └── FloatingCart/     # Global Overlays
├── mock-sdui/            
│   ├── schema.ts         # Zod Definitions
│   └── payloads/         # Raw JSON Responses
├── store/
│   ├── cartStore.ts      # Zustand State
│   └── confettiStore.ts  # Micro-interaction State
└── theme/
    └── ThemeContext.tsx  # Runtime Injection
```

---

## Tradeoffs

1. **Schema Rigidity vs Flexibility**: Hardcoding the components array into a strictly typed Zod Union creates a maintenance overhead every time a new feature is launched, but it guarantees absolute runtime safety.
2. **FlashList vs Nested ScrollViews**: Using `FlashList` for the vertical feed prevents us from safely placing sticky global overlays directly in the components array due to virtualization unmounting, requiring us to split overlays into siblings.
3. **Zustand vs Redux**: Zustand provides atomic, hook-based selectors preventing over-renders without the immense boilerplate of Redux, at the cost of less robust standardized middleware (e.g., Saga) for complex async SDUI side-effects.

## Future Improvements

1. **Pre-fetching and Caching**: Implementing `react-query` to cache and invalidate the SDUI JSON payloads on the fly.
2. **Component Versioning**: Adding a `version` field to individual SDUI components to handle graceful degradation when an app version falls behind the backend payload version.
3. **Analytics Middleware**: Piping the `dispatchAction` directly into a telemetry sink so every interaction is automatically tracked without polluting component files.
