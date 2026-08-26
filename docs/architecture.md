# Architecture

This Expo/React Native app separates navigation, screens, reusable UI, content
loading, and memory-game logic.

- `src/application/`: app shell and typed navigation.
- `src/screens/`: screen-level composition and user flows.
- `src/ui/`: shared layout, primitives, tokens, and active skin definitions.
- `src/content/`: schemas, loading, validation, and asset-manifest boundaries.
- `src/games/memory/`: pure game rules plus memory-specific components.

Game state is kept separate from content data so the UI-independent game-state
engine can be tested and evolved without coupling it to the interface.

## Runtime Configuration

The app targets iOS and Android in landscape orientation. TypeScript runs in
strict mode with `@/*` mapped to `src/*`; Babel uses the Expo preset with the
Reanimated plugin. The application is designed for bundled, offline content.
