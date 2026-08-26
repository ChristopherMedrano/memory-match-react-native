import { z } from "zod";

const CharacterFactSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const CharacterSchema = z.object({
  id: z.string().min(1),
  displayName: z.string().min(1),
  bio: z.string().default(""),
  heroImageId: z.string().min(1),
  catchphraseAudioId: z.string().min(1),
  facts: z.array(CharacterFactSchema).default([]),
  tags: z.array(z.string()).default([]),
  setId: z.string().min(1).optional(),
});

export const CharactersFileSchema = z.object({
  version: z.number().int(),
  characters: z.array(CharacterSchema).min(1),
});

export const DeckLevelSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().min(1),
    pairCount: z.number().int().min(2),
    characterPool: z.array(z.string().min(1)).min(2),
    rules: z.object({
      revealDelayMs: z.number().int().min(0).default(900),
      allowHints: z.boolean().default(false),
      scoreMode: z.enum(["moves", "time", "none"]).default("moves"),
    }),
  })
  .refine((level) => new Set(level.characterPool).size >= level.pairCount, {
    message: "characterPool must contain at least pairCount unique character IDs",
    path: ["characterPool"],
  });

export const DeckSchema = z.object({
  version: z.number().int(),
  id: z.string().min(1),
  name: z.string().min(1),
  setId: z.string().min(1).optional(),
  cardBackId: z.string().min(1),
  cardFrontPackId: z.string().min(1),
  levels: z.array(DeckLevelSchema).min(1),
});

export type ParsedCharacter = z.infer<typeof CharacterSchema>;
export type ParsedDeck = z.infer<typeof DeckSchema>;
