# Memory Match Portfolio Demo

A landscape, offline-first memory-card game built with Expo, React Native, and
TypeScript. It showcases data-driven content, a UI-independent game-state
engine, reusable themed UI primitives, and automated verification.

**Live demo:** [cthecoder.io/memory-card-game](https://cthecoder.io/memory-card-game)

## Engineering Highlights

- Pure, deterministic memory-game rules with injectable shuffling for reliable
  tests.
- Schema-validated, data-driven decks and character profiles that can change
  without changing game rules.
- A React Native UI separated from game state and content loading boundaries.
- An Expo web export deployed as a static site through Amazon S3 and CloudFront.
- Jest, ESLint, TypeScript, and coverage checks in GitHub Actions on every push
  and pull request.

## Featured Screens

Desktop web is presented in a centered landscape tablet frame while tablet and
phone viewports retain the app's full-viewport layout.

![Home screen in the tablet frame](artifacts/screenshots/home-tablet-frame.png)

![Deck selection in the tablet frame](artifacts/screenshots/deck-select-tablet-frame.png)

![Memory game board with centered card rows](artifacts/screenshots/game-tablet-frame.png)

![Friends gallery in the tablet frame](artifacts/screenshots/gallery-tablet-frame.png)

![Friend detail in the tablet frame](artifacts/screenshots/character-detail-tablet-frame.png)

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

## Run Locally

Requires Node.js 20 or later.

```bash
npm install
npm start
```

To open the web build locally:

```bash
npm start -- --web
```

Run the quality checks with:

```bash
npm test
npm run lint
npm run typecheck
```

Use `npm run test:coverage` to generate a local coverage report.

## Quality

GitHub Actions uses Node.js 20 and runs Jest, ESLint, TypeScript typechecking,
and coverage on every push and pull request.

## Walkthrough

1. Open the landscape home screen and select **Play**.
2. Choose either deck; its round opens immediately.
3. Reveal two cards to make a move. Matching pairs stay visible; mismatches
   turn back over after 900 ms.
4. Continue until all pairs are matched, then use **Restart** to begin a freshly
   shuffled round.
5. From the home screen, select **Friends**, choose a friend, and open that
   character's profile for their facts, bio, and catchphrase.

## Architecture at a Glance

```text
Bundled JSON content + media
            ↓
Schema validation + content loader
            ↓
Pure memory engine ←→ React Native UI and screens
            ↓
Expo web export → Amazon S3 → CloudFront → cthecoder.io
```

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
