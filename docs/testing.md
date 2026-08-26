# Testing

The project uses Jest and React Native Testing Library for fast automated
verification of game logic, content validation, navigation, and UI behavior.

Run the checks locally:

```bash
npm test
npm run lint
npm run typecheck
```

Generate a local coverage report with `npm run test:coverage`. Coverage output
is generated locally and intentionally excluded from version control.

## Test Configuration

Jest runs with the `jest-expo` preset and loads `jest.setup.ts` after the test
environment starts. The setup provides predictable mocks for Reanimated,
gesture handling, safe-area values (320 × 180 with zero insets), SVG rendering,
fonts, splash-screen behavior, and audio playback.

Tests cover the pure memory engine, content schemas and loaders, navigation,
screen fallbacks, themed primitives, card states, and the app smoke path.
