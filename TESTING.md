# Testing Infrastructure

We enforce strict test boundaries across the SDUI engine to ensure the platform remains stable when pushing dynamic payloads.

## Test Boundaries

### 1. Unit Tests (`__tests__/unit/`)
Unit tests are targeted directly at isolated business logic and engine parsers.
- **`schema.test.ts`**: Verifies that the Zod schemas correctly interpret valid JSON payloads and aggressively throw errors for missing required fields (preventing bad server configurations from breaking the client).
- **`dispatcher.test.ts`**: Validates the Action Dispatcher. Simulates `ADD_TO_CART` and verifies Zustand state mutations, and verifies `DEEP_LINK` mapping to the Native `Linking` module.
- **`registry.test.tsx`**: Proves that the Factory correctly maps string types (`BANNER_CAROUSEL`) to the correct React node, and rigorously tests that unsupported string types (e.g., `WEIRD_FUTURE_COMPONENT`) safely invoke the `UnknownComponent` fallback instead of crashing the tree.
- **`ThemeContext.test.tsx`**: Verifies the dynamic theme injectors pass down correctly.

### 2. Integration Tests (`__tests__/integration/`)
Integration tests use `@testing-library/react-native` to run smoke tests across the full React Native DOM structure.
- **`App.test.tsx`**: 
  - Mounts the full application tree with mocked SDUI JSON files.
  - Verifies that the component hierarchy successfully renders deeply nested children.
  - Interacts with the `[ADD]` buttons to simulate cart actions, verifying that the `FloatingCart` successfully picks up the atomic state changes.
  - Simulates the "DEV PANEL" campaign switching to verify that context destruction and remounting occurs without memory leaks.

## How to Run

Run the test suite using Jest natively via Expo:

```bash
npm run test
```
*Note: Due to the mocked environment of React Native and animations, warnings about `useNativeDriver` inside test environments are normal and safely ignored by Jest.*
