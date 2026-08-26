# Content

The game uses bundled JSON as its content source. Character records provide
profile data and asset references; deck records define card packs, available
levels, character pools, and rule values.

`src/content/schemas.ts` validates this data before the UI uses it, while
`src/content/assetManifest.ts` maps stable asset IDs to local React Native
assets. This keeps game rules, display data, and media references separate.

The repository includes bundled starter and family-example content, plus a
reusable character template under `assets/templates/character/`. The template
provides a neutral image placeholder and text/JSON starting points without
including audio.

## Using the Sample Deck

`assets/templates/decks/sample_deck.json` is a generic starting point for a
new deck. To use it:

1. Copy the file to `assets/games/memory/decks/` and give it a unique deck ID.
2. Replace the example character IDs with records from your character content.
3. Set `pairCount` no higher than the number of unique character IDs.
4. Add matching card-front and card-back IDs to the asset manifest.

The schema validates deck structure and rejects levels without enough unique
characters for their requested pair count.
