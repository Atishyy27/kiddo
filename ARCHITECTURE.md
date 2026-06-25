# System Architecture

## The SDUI Pipeline

This diagram illustrates the lifecycle of the Server-Driven UI payload from network request down to the actual pixel rendering, handling state mutations through the Universal Dispatcher.

```mermaid
flowchart TD
    %% Define Styles
    classDef network fill:#f9f,stroke:#333,stroke-width:2px;
    classDef validate fill:#bbf,stroke:#333,stroke-width:2px;
    classDef render fill:#dfd,stroke:#333,stroke-width:2px;
    classDef logic fill:#fdd,stroke:#333,stroke-width:2px;
    classDef state fill:#ffd,stroke:#333,stroke-width:2px;

    %% Nodes
    A[Remote Payload JSON]:::network
    B[Zod Validation Schema]:::validate
    C[App / Context Providers]:::logic
    D[SDUIRenderer]:::render
    E[FlashList]:::render
    F[SDUIFactory]:::render
    G[Component Registry]:::logic
    H[React Native Leaf Components]:::render
    I[Universal Dispatcher]:::logic
    J[Zustand Store / Providers]:::state
    K[Native UI]:::render

    %% Edges
    A -->|Fetch| B
    B -->|Clean Data| C
    C -->|Extract Theme| J
    C -->|Components Array| D
    D -->|Provide Layout Specs| E
    E -->|Render Item| F
    F -->|Lookup Type| G
    G -.->|Return Module| F
    F -->|Mount| H
    H -->|Draw| K
    
    %% Interaction
    K -.->|User Tap| I
    I -.->|Mutate| J
    J -.->|Re-render Listeners| K
```

---

## 1. Theme Flow
**Objective:** Decouple styling entirely from hardcoded CSS constants.
**Mechanism:** 
The backend payload defines an explicit `theme` object. Upon successful validation, `App.tsx` instantiates a `ThemeProvider`. Every child component (e.g., `ProductCard`, `BannerCarousel`) utilizes `useTheme()` instead of importing local constants. A simple JSON change instantaneously repaints the entire app context without rebuilding the bundle.

## 2. Campaign Flow
**Objective:** Contextualize the user experience dynamically.
**Mechanism:**
A `campaign` parameter lives at the root of the SDUI payload. This parameter is extracted and provided to a `CampaignProvider`. Global overlays, analytics tags, and micro-interactions (like throwing confetti for a specific "Mystery Carnival" campaign) depend on this global context, allowing marketing teams to completely reskin the user journey via the API.

## 3. Dispatcher Flow
**Objective:** Stateless View Architecture.
**Mechanism:**
Instead of hardcoding navigation loops or API calls into `ProductCard.tsx`, buttons simply emit an action definition attached to their payload: `{ type: "ADD_TO_CART", payload: { productId: "123" } }`. The `dispatchAction()` function acts as the universal router, matching the string to pure logical side-effects. This prevents tight coupling and circular dependencies.

## 4. Rendering Lifecycle
**Objective:** Prevent FlashList layout jumps and excessive component measurements.
**Mechanism:**
1. The `SDUIRenderer` mounts the `FlashList`.
2. `FlashList` runs `getItemType` to categorize virtual memory pools (e.g., `BANNER_HERO` vs `DYNAMIC_COLLECTION`).
3. `FlashList` runs `overrideItemLayout` to calculate the exact height pixel boundary of the component *before* it mounts.
4. The item is dispatched to `SDUIFactory`.
5. The `Factory` wraps the block in an `ErrorBoundary` and queries the `Registry` for the actual React module, returning the component.

## 5. State Update Flow
**Objective:** O(1) Re-renders.
**Mechanism:**
When a user adds an item to their cart, only the `FloatingCart` overlay re-renders. 
1. User taps "ADD".
2. `ProductCard` fires `dispatchAction`.
3. `Dispatcher` mutates the global `Zustand` store.
4. Because `SDUIRenderer` and `ProductCard` do *not* listen to the `useCartStore` hook, React completely ignores them during the diff cycle.
5. `FloatingCart`, which selectively listens via `useCartStore(state => state.totalItems)`, captures the update and triggers a localized `Animated.spring` render cycle.
