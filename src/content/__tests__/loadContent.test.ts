import { loadContent } from "../loadContent";

type AssetManifestMock = {
  heroImages: Record<string, unknown>;
  catchphrases: Record<string, unknown>;
  cardBacks: Record<string, unknown>;
  cardFrontPacks: Record<string, Record<string, unknown>>;
};

const validAssetManifest: AssetManifestMock = {
  heroImages: { hero_cakey: 1, hero_pandy: 2 },
  catchphrases: {},
  cardBacks: { cardback_default: 3 },
  cardFrontPacks: { cardfronts_v1: { cakey: 4, pandy: 5 } },
};

const validCharacters = {
  version: 1,
  characters: [
    {
      id: "cakey",
      displayName: "Cakey",
      bio: "A sweet cupcake kitty.",
      heroImageId: "hero_cakey",
      catchphraseAudioId: "Unknown",
      tags: ["starter"],
    },
    {
      id: "pandy",
      displayName: "Pandy",
      bio: "A lovable panda pal.",
      heroImageId: "hero_pandy",
      catchphraseAudioId: "Unknown",
      tags: ["starter"],
    },
  ],
};

const validDeck = {
  version: 1,
  id: "test_deck",
  name: "Test Deck",
  cardBackId: "cardback_default",
  cardFrontPackId: "cardfronts_v1",
  levels: [
    {
      id: "easy_1",
      label: "Easy",
      pairCount: 2,
      characterPool: ["cakey", "pandy"],
      rules: {
        revealDelayMs: 900,
        allowHints: false,
        scoreMode: "moves",
      },
    },
  ],
};

const loadContentWithMocks = ({
  characters = validCharacters,
  starterDeck = validDeck,
  familyDeck = { ...validDeck, id: "family_test_deck" },
  assetManifest = validAssetManifest,
} = {}) => {
  jest.resetModules();
  jest.doMock("../../../assets/characters/characters.json", () => characters);
  jest.doMock("../../../assets/games/memory/decks/starter_deck.json", () => starterDeck);
  jest.doMock("../../../assets/games/memory/decks/family_example_deck.json", () => familyDeck);
  jest.doMock("../assetManifest", () => assetManifest);

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("../loadContent").loadContent as typeof loadContent;
};

afterEach(() => {
  jest.dontMock("../../../assets/characters/characters.json");
  jest.dontMock("../../../assets/games/memory/decks/starter_deck.json");
  jest.dontMock("../../../assets/games/memory/decks/family_example_deck.json");
  jest.dontMock("../assetManifest");
  jest.resetModules();
});

describe("loadContent", () => {
  it("loads bundled starter content into lookup maps", () => {
    const content = loadContent();

    expect(content.allCharacters.length).toBeGreaterThanOrEqual(6);
    expect(content.decksById.starter_deck.levels[0].pairCount).toBe(6);
    expect(content.charactersById.cakey.displayName).toBe("Cakey Cat");
  });

  it("loads every destination-backed character with consistent facts and audio ids", () => {
    const content = loadContent();
    const expectedIds = [
      "baby_box",
      "benji",
      "cakey",
      "carlita",
      "cassie",
      "catrat",
      "dad",
      "dj_catnip",
      "gabby",
      "grandma",
      "kitty_fairy",
      "marty_the_party_cat",
      "mercat",
      "mom",
      "pandy",
      "pillow_cat",
    ];

    expect(content.allCharacters.map((character) => character.id).sort()).toEqual(expectedIds);
    for (const character of content.allCharacters) {
      expect(character.catchphraseAudioId).toBeDefined();
      expect(character.facts).toEqual([
        expect.objectContaining({ label: "Birthday" }),
        expect.objectContaining({ label: "Favorite Room" }),
        expect.objectContaining({ label: "Hobby" }),
        expect.objectContaining({ label: "Favorite Song" }),
      ]);
    }
    expect(content.charactersById.catrat.catchphraseAudioId).toBe("catch_catrat");
    expect(content.charactersById.marty_the_party_cat.catchphraseAudioId).toBe("Unknown");
    expect(content.charactersById.mom.catchphraseAudioId).toBe("Unknown");
  });

  it("loads a bundled custom/family example deck", () => {
    const content = loadContent();

    expect(content.decksById.family_example_deck).toBeDefined();
  });

  it("loads bundled deck contracts with a starter 6-pair easy level", () => {
    const content = loadContent();
    const familyLevel = content.decksById.family_example_deck.levels[0];

    expect(content.decksById.starter_deck.levels).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: "easy_1", pairCount: 6 })]),
    );
    expect(new Set(familyLevel.characterPool).size).toBeGreaterThanOrEqual(familyLevel.pairCount);
  });

  it("loads unique character ids", () => {
    const content = loadContent();
    const ids = content.allCharacters.map((character) => character.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves required manifest assets for every bundled level character", () => {
    const content = loadContent();

    for (const deck of content.allDecks) {
      for (const level of deck.levels) {
        for (const characterId of level.characterPool) {
          expect(content.charactersById[characterId]).toBeDefined();
        }
      }
    }
  });

  it("rejects duplicate character ids", () => {
    const mockedLoadContent = loadContentWithMocks({
      characters: {
        version: 1,
        characters: [...validCharacters.characters, { ...validCharacters.characters[0] }],
      },
    });

    expect(() => mockedLoadContent()).toThrow("Duplicate character id: cakey");
  });

  it("rejects duplicate deck ids", () => {
    const mockedLoadContent = loadContentWithMocks({
      starterDeck: validDeck,
      familyDeck: { ...validDeck },
    });

    expect(() => mockedLoadContent()).toThrow("Duplicate deck id: test_deck");
  });

  it("rejects levels with too few unique character ids for pair count", () => {
    const mockedLoadContent = loadContentWithMocks({
      starterDeck: {
        ...validDeck,
        levels: [{ ...validDeck.levels[0], pairCount: 3, characterPool: ["cakey", "pandy"] }],
      },
    });

    expect(() => mockedLoadContent()).toThrow(
      "characterPool must contain at least pairCount unique character IDs",
    );
  });

  it("rejects decks that reference missing characters", () => {
    const mockedLoadContent = loadContentWithMocks({
      starterDeck: {
        ...validDeck,
        levels: [{ ...validDeck.levels[0], characterPool: ["cakey", "missing"] }],
      },
    });

    expect(() => mockedLoadContent()).toThrow("Missing character: missing");
  });

  it("rejects decks with missing card backs", () => {
    const mockedLoadContent = loadContentWithMocks({
      assetManifest: {
        heroImages: { hero_cakey: 1, hero_pandy: 2 },
        catchphrases: {},
        cardBacks: {},
        cardFrontPacks: { cardfronts_v1: { cakey: 4, pandy: 5 } },
      },
    });

    expect(() => mockedLoadContent()).toThrow("Missing card back asset: cardback_default");
  });

  it("rejects decks with missing card fronts", () => {
    const mockedLoadContent = loadContentWithMocks({
      assetManifest: {
        heroImages: { hero_cakey: 1, hero_pandy: 2 },
        catchphrases: {},
        cardBacks: { cardback_default: 3 },
        cardFrontPacks: { cardfronts_v1: { cakey: 4 } },
      },
    });

    expect(() => mockedLoadContent()).toThrow("Missing card front for pandy");
  });
});
