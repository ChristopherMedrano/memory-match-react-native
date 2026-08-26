import {
  createGame,
  flipCard,
  resolveMismatch,
  restartGame,
} from "../memoryEngine";
import type { LevelConfig, MemoryCard } from "../types";

const easyLevel: LevelConfig = {
  id: "easy_1",
  label: "Easy 1",
  pairCount: 6,
  characterPool: ["cakey", "pandy", "gabby", "mercat", "carlita", "baby_box"],
  rules: {
    revealDelayMs: 900,
    allowHints: false,
    scoreMode: "moves",
  },
};

const countCardsByCharacter = (cards: { characterId: string }[]) =>
  cards.reduce<Record<string, number>>((counts, card) => {
    counts[card.characterId] = (counts[card.characterId] ?? 0) + 1;
    return counts;
  }, {});

const cardIds = (cards: MemoryCard[]) => cards.map((card) => card.cardId);

describe("memoryEngine", () => {
  it("creates exactly two cards per selected pair", () => {
    const game = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });

    expect(game.cards).toHaveLength(12);
    expect(game.matchedPairCount).toBe(0);
    expect(game.moves).toBe(0);
    expect(game.lockInput).toBe(false);
    expect(game.status).toBe("playing");

    for (const characterId of easyLevel.characterPool) {
      expect(game.cards.filter((card) => card.characterId === characterId)).toHaveLength(2);
    }
  });

  it("selects only the configured pair count from a larger character pool", () => {
    const largerPoolLevel: LevelConfig = {
      ...easyLevel,
      pairCount: 3,
      characterPool: ["cakey", "pandy", "gabby", "mercat", "carlita"],
    };

    const game = createGame({ deckId: "starter_deck", level: largerPoolLevel, shuffle: false });

    expect(game.cards).toHaveLength(6);
    expect(countCardsByCharacter(game.cards)).toEqual({
      cakey: 2,
      pandy: 2,
      gabby: 2,
    });
    expect(game.cards.some((card) => card.characterId === "mercat")).toBe(false);
    expect(game.cards.some((card) => card.characterId === "carlita")).toBe(false);
  });

  it("uses injected shuffle output deterministically", () => {
    const customShuffle = jest.fn((cards: MemoryCard[]) => [...cards].reverse());

    const game = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: customShuffle });

    expect(customShuffle).toHaveBeenCalledTimes(1);
    expect(customShuffle.mock.calls[0][0].map((card) => card.cardId)).toEqual([
      "pair_1_cakey_1",
      "pair_1_cakey_2",
      "pair_2_pandy_1",
      "pair_2_pandy_2",
      "pair_3_gabby_1",
      "pair_3_gabby_2",
      "pair_4_mercat_1",
      "pair_4_mercat_2",
      "pair_5_carlita_1",
      "pair_5_carlita_2",
      "pair_6_baby_box_1",
      "pair_6_baby_box_2",
    ]);
    expect(game.cards.map((card) => card.cardId)).toEqual([
      "pair_6_baby_box_2",
      "pair_6_baby_box_1",
      "pair_5_carlita_2",
      "pair_5_carlita_1",
      "pair_4_mercat_2",
      "pair_4_mercat_1",
      "pair_3_gabby_2",
      "pair_3_gabby_1",
      "pair_2_pandy_2",
      "pair_2_pandy_1",
      "pair_1_cakey_2",
      "pair_1_cakey_1",
    ]);
  });

  it("shuffles cards by default", () => {
    const randomSpy = jest.spyOn(Math, "random").mockReturnValue(0);
    const unshuffled = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });

    const game = createGame({ deckId: "starter_deck", level: easyLevel });

    expect(cardIds(game.cards)).not.toEqual(cardIds(unshuffled.cards));
    expect(randomSpy).toHaveBeenCalled();

    randomSpy.mockRestore();
  });

  it("keeps matching cards face up and increments progress", () => {
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });
    const [first, second] = initial.cards.filter((card) => card.characterId === "cakey");

    const oneUp = flipCard(initial, first.cardId);
    const matched = flipCard(oneUp, second.cardId);

    expect(matched.moves).toBe(1);
    expect(matched.matchedPairCount).toBe(1);
    expect(matched.lockInput).toBe(false);
    expect(matched.cards.find((card) => card.cardId === first.cardId)?.isMatched).toBe(true);
    expect(matched.cards.find((card) => card.cardId === second.cardId)?.isMatched).toBe(true);
  });

  it("locks input for mismatches and flips both back on resolve", () => {
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });
    const first = initial.cards.find((card) => card.characterId === "cakey")!;
    const second = initial.cards.find((card) => card.characterId === "pandy")!;

    const oneUp = flipCard(initial, first.cardId);
    const mismatched = flipCard(oneUp, second.cardId);
    const resolved = resolveMismatch(mismatched);

    expect(mismatched.moves).toBe(1);
    expect(mismatched.lockInput).toBe(true);
    expect(resolved.lockInput).toBe(false);
    expect(resolved.flippedCardIds).toEqual([]);
    expect(resolved.cards.find((card) => card.cardId === first.cardId)?.isFaceUp).toBe(false);
    expect(resolved.cards.find((card) => card.cardId === second.cardId)?.isFaceUp).toBe(false);
  });

  it("evicts the oldest card and re-pairs when a third is tapped mid-mismatch", () => {
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });
    const cakey = initial.cards.find((card) => card.characterId === "cakey")!;
    const pandy = initial.cards.find((card) => card.characterId === "pandy")!;
    const gabby = initial.cards.find((card) => card.characterId === "gabby")!;

    const mismatched = flipCard(flipCard(initial, cakey.cardId), pandy.cardId);
    const third = flipCard(mismatched, gabby.cardId);

    // The first card flips back early; the second stays up to pair with the new card.
    expect(third.cards.find((card) => card.cardId === cakey.cardId)?.isFaceUp).toBe(false);
    expect(third.cards.find((card) => card.cardId === pandy.cardId)?.isFaceUp).toBe(true);
    expect(third.cards.find((card) => card.cardId === gabby.cardId)?.isFaceUp).toBe(true);
    expect(third.flippedCardIds).toEqual([pandy.cardId, gabby.cardId]);
    expect(third.lockInput).toBe(true);
    expect(third.moves).toBe(2);
  });

  it("matches when the third tap pairs with the kept card", () => {
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });
    const cakey = initial.cards.find((card) => card.characterId === "cakey")!;
    const [pandyOne, pandyTwo] = initial.cards.filter((card) => card.characterId === "pandy");

    const mismatched = flipCard(flipCard(initial, cakey.cardId), pandyOne.cardId);
    const matched = flipCard(mismatched, pandyTwo.cardId);

    expect(matched.cards.find((card) => card.cardId === cakey.cardId)?.isFaceUp).toBe(false);
    expect(matched.cards.find((card) => card.cardId === pandyOne.cardId)?.isMatched).toBe(true);
    expect(matched.cards.find((card) => card.cardId === pandyTwo.cardId)?.isMatched).toBe(true);
    expect(matched.matchedPairCount).toBe(1);
    expect(matched.lockInput).toBe(false);
    expect(matched.flippedCardIds).toEqual([]);
  });

  it("ignores same-card taps and matched-card taps", () => {
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });
    const [first, second] = initial.cards.filter((card) => card.characterId === "cakey");

    const oneUp = flipCard(initial, first.cardId);
    expect(flipCard(oneUp, first.cardId)).toEqual(oneUp);

    const matched = flipCard(oneUp, second.cardId);
    expect(flipCard(matched, first.cardId)).toEqual(matched);
  });

  it("detects a won round and restarts from the same level", () => {
    let game = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });

    for (const characterId of easyLevel.characterPool) {
      const [first, second] = game.cards.filter((card) => card.characterId === characterId);
      game = flipCard(flipCard(game, first.cardId), second.cardId);
    }

    expect(game.status).toBe("won");
    expect(game.matchedPairCount).toBe(6);

    const restarted = restartGame(game);
    expect(restarted.status).toBe("playing");
    expect(restarted.moves).toBe(0);
    expect(restarted.matchedPairCount).toBe(0);
    expect(restarted.cards.every((card) => !card.isMatched && !card.isFaceUp)).toBe(true);
  });

  it("shuffles cards when restarting a round", () => {
    const randomSpy = jest.spyOn(Math, "random").mockReturnValue(0);
    const initial = createGame({ deckId: "starter_deck", level: easyLevel, shuffle: false });

    const restarted = restartGame(initial);

    expect(cardIds(restarted.cards)).not.toEqual(cardIds(initial.cards));
    expect(randomSpy).toHaveBeenCalled();

    randomSpy.mockRestore();
  });
});
