# Memory Match Portfolio Demo

A landscape, offline-first memory-card game built with Expo, React Native, and
TypeScript. This repository highlights a data-driven content model, a
UI-independent game-state engine, reusable themed UI primitives, and automated
test coverage.

## What It Demonstrates

- A complete memory-matching loop: select a level, reveal cards, match pairs,
  and restart after a win.
- Content-driven decks, character profiles, asset references, and level rules.
- A UI-independent, testable game-state engine with injectable shuffling for
  deterministic tests.
- A token-based visual skin with shared panels, buttons, fallbacks, and card
  states.
- Automated verification for gameplay, content validation, navigation, and UI
  behavior.

## Local Verification

Requires Node.js 20 or later.

This source snapshot demonstrates the architecture, UI, and test suite. Some
development media remains local and is intentionally excluded from this
portfolio repository, so a fresh checkout is not presented as a runnable build.

```bash
npm install
npm test
```

Run the quality checks with:

```bash
npm test
npm run lint
npm run typecheck
```

Use `npm run test:coverage` to generate a local coverage report. A local build
can be started with `npm start` when the development media is available.

## Quality

GitHub Actions runs Jest, ESLint, TypeScript typechecking, and coverage on every
push and pull request.

## Walkthrough

1. Open the landscape home screen and select **Play**.
2. Choose the **Family Fun** deck and its **Family Easy** five-pair level.
3. Reveal two cards to make a move. Matching pairs stay visible; mismatches
   turn back over after 900 ms.
4. Continue until all five pairs are matched, then use **Restart** to begin a
   freshly shuffled round.

## Project Structure

```text
assets/                 Bundled content data, artwork, audio, and card media
src/application/        App shell and typed navigation
src/content/            Schemas, loaders, validation, and asset manifest
src/games/memory/       Pure game engine and memory-specific UI
src/screens/            Screen-level flows and composition
src/ui/                 Shared primitives, layout, tokens, and active theme
__tests__/              App-level smoke tests
docs/                   Architecture, game design, content, themes, and testing
```

## Documentation

Start with the [documentation index](docs/README.md):

- [Architecture](docs/architecture.md)
- [Game Design](docs/game-design.md)
- [Content Model](docs/content.md)
- [Themes](docs/themes.md)
- [Testing](docs/testing.md)

The generic [sample deck](assets/templates/decks/sample_deck.json) and its
[usage notes](docs/content.md#using-the-sample-deck) show how content can be
modeled without changing game logic.

## Content and Portfolio Scope

The demo uses bundled runtime content under `assets/`. This independent
educational project is not affiliated with, endorsed by, or sponsored by
Gabby's Dollhouse or its rights holders.

Local archives, credentials, generated reports, and development-only working
material are excluded through `.gitignore` and are not part of this project.
