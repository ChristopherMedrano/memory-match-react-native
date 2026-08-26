import { DeckSchema, CharactersFileSchema } from "../schemas";

describe("content schemas", () => {
  it("accepts valid character content", () => {
    const parsed = CharactersFileSchema.parse({
        version: 1,
        characters: [
          {
            id: "cakey",
            displayName: "Cakey",
            heroImageId: "hero_cakey",
            catchphraseAudioId: "catch_cakey",
            facts: [{ label: "Favorite Room", value: "Kitchen" }],
          },
        ],
      });

    expect(parsed.characters[0].facts).toEqual([{ label: "Favorite Room", value: "Kitchen" }]);
  });

  it("rejects a deck level with too few unique characters for pairCount", () => {
    expect(() =>
      DeckSchema.parse({
        version: 1,
        id: "starter_deck",
        name: "Starter Friends",
        cardBackId: "cardback_default",
        cardFrontPackId: "cardfronts_v1",
        levels: [
          {
            id: "easy_1",
            label: "Easy 1",
            pairCount: 6,
            characterPool: ["cakey", "pandy"],
            rules: { revealDelayMs: 900, allowHints: false, scoreMode: "moves" },
          },
        ],
      }),
    ).toThrow();
  });
});
