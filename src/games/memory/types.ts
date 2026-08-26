export type ScoreMode = "moves" | "time" | "none";

export type LevelRules = {
  revealDelayMs: number;
  allowHints: boolean;
  scoreMode: ScoreMode;
};

export type LevelConfig = {
  id: string;
  label: string;
  pairCount: number;
  characterPool: string[];
  rules: LevelRules;
};

export type DeckConfig = {
  version: number;
  id: string;
  name: string;
  setId?: string;
  cardBackId: string;
  cardFrontPackId: string;
  levels: LevelConfig[];
};

export type Character = {
  id: string;
  displayName: string;
  bio: string;
  heroImageId: string;
  catchphraseAudioId: string;
  facts: CharacterFact[];
  tags: string[];
  setId?: string;
};

export type CharacterFact = {
  label: string;
  value: string;
};

export type MemoryCard = {
  cardId: string;
  pairId: string;
  characterId: string;
  isFaceUp: boolean;
  isMatched: boolean;
};

export type GameRoundStatus = "ready" | "playing" | "won";

export type GameRound = {
  roundId: string;
  deckId: string;
  levelId: string;
  level: LevelConfig;
  cards: MemoryCard[];
  flippedCardIds: string[];
  matchedPairCount: number;
  moves: number;
  lockInput: boolean;
  status: GameRoundStatus;
};

export type CreateGameOptions = {
  deckId: string;
  level: LevelConfig;
  shuffle?: boolean | ((cards: MemoryCard[]) => MemoryCard[]);
};
