import type { CreateGameOptions, GameRound, MemoryCard } from "./types";

const createCards = (characterIds: string[]): MemoryCard[] =>
  characterIds.flatMap((characterId, pairIndex) => {
    const pairId = `pair_${pairIndex + 1}_${characterId}`;
    return [0, 1].map((copyIndex) => ({
      cardId: `${pairId}_${copyIndex + 1}`,
      pairId,
      characterId,
      isFaceUp: false,
      isMatched: false,
    }));
  });

const shuffleCards = (cards: MemoryCard[]): MemoryCard[] => {
  const shuffled = [...cards];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
};

const applyShuffle = (
  cards: MemoryCard[],
  shuffle: CreateGameOptions["shuffle"],
): MemoryCard[] => {
  if (typeof shuffle === "function") {
    return shuffle(cards);
  }

  if (shuffle === false) {
    return cards;
  }

  return shuffleCards(cards);
};

export const createGame = ({ deckId, level, shuffle }: CreateGameOptions): GameRound => {
  const selectedCharacters = level.characterPool.slice(0, level.pairCount);
  const cards = applyShuffle(createCards(selectedCharacters), shuffle);

  return {
    roundId: `${deckId}_${level.id}_${Date.now()}`,
    deckId,
    levelId: level.id,
    level,
    cards,
    flippedCardIds: [],
    matchedPairCount: 0,
    moves: 0,
    lockInput: false,
    status: "playing",
  };
};

export const flipCard = (round: GameRound, cardId: string): GameRound => {
  if (round.status === "won") {
    return round;
  }

  const card = round.cards.find((candidate) => candidate.cardId === cardId);
  if (!card || card.isMatched || card.isFaceUp) {
    return round;
  }

  // When two unmatched cards are already showing (a mismatch awaiting its
  // flip-back), tapping a third doesn't get ignored: the oldest card flips back
  // early while the most recent stays up to pair with the freshly tapped card.
  // This keeps at most two unmatched faces on the board and shortens how long
  // the first card stays revealed without changing the flip animation itself.
  let keptFlippedIds = round.flippedCardIds;
  let evictedId: string | undefined;
  if (keptFlippedIds.length >= 2) {
    evictedId = keptFlippedIds[0];
    keptFlippedIds = keptFlippedIds.slice(1);
  }

  const cards = round.cards.map((candidate) => {
    if (candidate.cardId === cardId) {
      return { ...candidate, isFaceUp: true };
    }
    if (candidate.cardId === evictedId) {
      return { ...candidate, isFaceUp: false };
    }
    return candidate;
  });
  const flippedCardIds = [...keptFlippedIds, cardId];

  if (flippedCardIds.length < 2) {
    return { ...round, cards, flippedCardIds, lockInput: false, status: "playing" };
  }

  const [firstId, secondId] = flippedCardIds;
  const first = cards.find((candidate) => candidate.cardId === firstId)!;
  const second = cards.find((candidate) => candidate.cardId === secondId)!;
  const moves = round.moves + 1;

  if (first.characterId !== second.characterId) {
    return { ...round, cards, flippedCardIds, moves, lockInput: true, status: "playing" };
  }

  const matchedCards = cards.map((candidate) =>
    candidate.cardId === firstId || candidate.cardId === secondId
      ? { ...candidate, isMatched: true, isFaceUp: true }
      : candidate,
  );
  const matchedPairCount = round.matchedPairCount + 1;
  const status = matchedPairCount === round.level.pairCount ? "won" : "playing";

  return {
    ...round,
    cards: matchedCards,
    flippedCardIds: [],
    matchedPairCount,
    moves,
    lockInput: false,
    status,
  };
};

export const resolveMismatch = (round: GameRound): GameRound => {
  if (!round.lockInput) {
    return round;
  }

  const cards = round.cards.map((card) =>
    round.flippedCardIds.includes(card.cardId) && !card.isMatched
      ? { ...card, isFaceUp: false }
      : card,
  );

  return { ...round, cards, flippedCardIds: [], lockInput: false };
};

export const restartGame = (round: GameRound): GameRound =>
  createGame({ deckId: round.deckId, level: round.level });

export const isRoundWon = (round: GameRound): boolean => round.status === "won";
