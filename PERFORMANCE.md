# Engineering Performance & Abstraction Justifications

As an engineering organization, every architectural boundary and library choice must be mathematically or practically justified. The SDUI architecture implemented here avoids "clever" over-engineering in favor of predictable, benchmarkable rendering.

Here is the reasoning behind the core pillars of the application.

### Why FlashList?
Standard React Native `FlatList` suffers from critical memory bloat and blanking when scrolling fast, as it rapidly mounts and unmounts views from the native thread. `@shopify/flash-list` solves this through **Recycling**. Instead of destroying a `ProductCard` that scrolls off-screen, it preserves the memory allocation and simply swaps the props (`imageUrl`, `name`, `price`) for the next item entering the screen. By defining distinct `getItemType` strings, we maintain separate recycle pools for Banners vs Product Grids, achieving persistent 60fps even with infinite scrolling.

### Why Memoization (`React.memo` & `useCallback`)
React naturally diffs the entire VDOM tree downwards whenever a parent re-renders. In an SDUI context, the payload array is enormous. Wrapping leaf nodes like `ProductCard` in `React.memo` stops the cascade at the component boundary. However, `React.memo` is defeated if we pass inline functions (which create new references every render). By utilizing `useCallback` coupled with strict custom equality comparators `(prevProps, nextProps) => boolean`, we achieve perfect render isolation.

### Why Context (For Themes)?
Prop-drilling a `theme` object 4 layers deep across highly decoupled SDUI components violates architectural separation and makes type definitions bloated. By injecting the JSON-parsed `theme` into a React `Context` at the absolute root (`App.tsx`), any nested view can subscribe to `useTheme()`. It guarantees atomic repaints across the entire app when the backend flips a campaign flag.

### Why Zustand?
Global state (like the Shopping Cart) requires instantaneous access without VDOM penalties. `Zustand` operates outside the React lifecycle. We can mutate the cart natively without triggering a React render phase. Furthermore, its atomic selector approach (`useCartStore(state => state.totalItems)`) ensures that *only* the specific text node listening to that exact primitive re-renders, avoiding the overhead of Redux reducers and immutable clones.

### Why the Factory Pattern?
Without a factory, the renderer would require a gigantic 200-line `switch(type)` statement. The Factory Pattern separates the *iteration* logic (`SDUIRenderer`) from the *instantiation* logic (`SDUIFactory`). This keeps the codebase SOLID. You can inject new components into the app without ever touching the list logic.

### Why Component Registry?
The registry acts as the dictionary for the Factory. By mapping string literal types (`"BANNER_HERO"`) directly to React functional components, we get O(1) lookup speeds. If a component doesn't exist in the dictionary, it returns undefined, allowing the Factory to elegantly fall back.

### Why `pointerEvents="none"`?
Overlay effects like the Confetti Cannon technically span the absolute dimensions of the screen, sitting *above* the UI. Without `pointerEvents="none"`, the transparent overlay would steal touch gestures from the scrollable FlashList beneath it, completely breaking interaction. 

### Why Action Dispatcher?
If a button click required an API call, embedding `fetch()` logic into the UI component ties the view to network layers, destroying testability. By enforcing that components can only emit simple action events (`{ type: "ADD_TO_CART" }`), the UI remains pure. The Dispatcher intercepts the generic event and routes it to the correct business logic silo.

### Why Payload Validation (Zod)?
Backend schemas inevitably change or suffer regressions. If the client assumes a `price` string exists, and the API accidentally sends `null`, React Native will fatally crash (Red Screen of Death) when trying to render `<Text>{null.toFixed(2)}</Text>`. Zod parses the incoming network buffer upfront. If it fails schema, we reject it safely at the boundary, rather than letting corrupted state poison the rendering engine.
