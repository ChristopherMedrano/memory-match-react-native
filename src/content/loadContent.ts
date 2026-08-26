import charactersFile from "../../assets/characters/characters.json";
import familyExampleDeck from "../../assets/games/memory/decks/family_example_deck.json";
import starterDeck from "../../assets/games/memory/decks/starter_deck.json";
import { cardBacks, cardFrontPacks, catchphrases, heroImages } from "./assetManifest";
import { CharactersFileSchema, DeckSchema } from "./schemas";
import type { Character, DeckConfig } from "../games/memory/types";

const UNKNOWN_ASSET_ID = "Unknown";

export type LoadedContent = {
  charactersById: Record<string, Character>;
  allCharacters: Character[];
  decksById: Record<string, DeckConfig>;
  allDecks: DeckConfig[];
};

const validateUniqueIds = <Item extends { id: string }>(items: Item[], label: string) => {
  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) {
      throw new Error(`Duplicate ${label} id: ${item.id}`);
    }
    ids.add(item.id);
  }
};

const validateAssets = (characters: Character[], decks: DeckConfig[]) => {
  for (const character of characters) {
    if (!heroImages[character.heroImageId]) {
      throw new Error(`Missing hero asset: ${character.heroImageId}`);
    }
    if (
      character.catchphraseAudioId &&
      character.catchphraseAudioId !== UNKNOWN_ASSET_ID &&
      !catchphrases[character.catchphraseAudioId]
    ) {
      throw new Error(`Missing catchphrase asset: ${character.catchphraseAudioId}`);
    }
  }

  for (const deck of decks) {
    if (!cardBacks[deck.cardBackId]) {
      throw new Error(`Missing card back asset: ${deck.cardBackId}`);
    }
    const frontPack = cardFrontPacks[deck.cardFrontPackId];
    if (!frontPack) {
      throw new Error(`Missing card front pack: ${deck.cardFrontPackId}`);
    }

    for (const level of deck.levels) {
      for (const characterId of level.characterPool) {
        if (!frontPack[characterId]) {
          throw new Error(`Missing card front for ${characterId}`);
        }
      }
    }
  }
};

export const loadContent = (): LoadedContent => {
  const parsedCharacters = CharactersFileSchema.parse(charactersFile).characters;
  const decks = [DeckSchema.parse(starterDeck), DeckSchema.parse(familyExampleDeck)];
  const allCharacters = parsedCharacters as Character[];
  const allDecks = decks as DeckConfig[];

  validateUniqueIds(allCharacters, "character");
  validateUniqueIds(allDecks, "deck");

  const charactersById = Object.fromEntries(
    allCharacters.map((character) => [character.id, character]),
  ) as Record<string, Character>;

  for (const deck of decks) {
    for (const level of deck.levels) {
      for (const characterId of level.characterPool) {
        if (!charactersById[characterId]) {
          throw new Error(`Missing character: ${characterId}`);
        }
      }
    }
  }

  validateAssets(allCharacters, allDecks);

  const decksById = Object.fromEntries(allDecks.map((deck) => [deck.id, deck])) as Record<
    string,
    DeckConfig
  >;

  return {
    charactersById,
    allCharacters,
    decksById,
    allDecks,
  };
};
