import type { ImageSourcePropType } from "react-native";
import type { DeckCardAccent, DeckCardFriend } from "../ui/DeckCard";
import { cardFrontPacks } from "./assetManifest";

export type DeckPresentation = {
  /** Display name shown on the deck card and carried into the game header. */
  title: string;
  /** Small eyebrow label (e.g. the set name) shown above the title. */
  badge: string;
  description: string;
  accent: DeckCardAccent;
  friend: DeckCardFriend;
  image?: ImageSourcePropType;
};

const FALLBACK_ACCENT: DeckCardAccent = {
  imageTop: "#FF9CCB",
  imageBottom: "#E94D9B",
  accent: "#E94D9B",
  tint: "#FFE3F2",
};

const FALLBACK_FRIEND: DeckCardFriend = { c1: "#FF9ACD", c2: "#FF5DA0", ears: "round", topper: "heart" };

// Display copy + palette per deck, keyed by deck id. The single source of truth
// for how a deck presents itself, shared by the deck picker and the game header
// so the deck name never drifts between the two screens.
const DECK_PRESENTATION: Record<string, DeckPresentation> = {
  starter_deck: {
    title: "Gabby & Friends",
    badge: "Character Set",
    description: "Open little doors to find cozy friends.",
    accent: { imageTop: "#FF9CCB", imageBottom: "#E94D9B", accent: "#E94D9B", tint: "#FFE3F2" },
    friend: { c1: "#FF9ACD", c2: "#FF5DA0", ears: "round", topper: "heart" },
    image: cardFrontPacks.cardfronts_v1?.gabby as ImageSourcePropType,
  },
  family_example_deck: {
    title: "Family Fun",
    badge: "Family Set",
    description: "A warm set of family helper friends.",
    accent: { imageTop: "#B79CF6", imageBottom: "#8B5CF6", accent: "#7C3AED", tint: "#EFE7FB" },
    friend: { c1: "#C3ABFF", c2: "#9B7BFF", ears: "round", topper: "star" },
    image: cardFrontPacks.cardfronts_v1?.mom as ImageSourcePropType,
  },
};

/**
 * Resolve the presentation for a deck, falling back to the deck's own name and a
 * neutral palette for any deck without a bespoke entry.
 */
export function getDeckPresentation(deckId: string, deckName: string): DeckPresentation {
  return (
    DECK_PRESENTATION[deckId] ?? {
      title: deckName,
      badge: "Character Set",
      description: deckName,
      accent: FALLBACK_ACCENT,
      friend: FALLBACK_FRIEND,
    }
  );
}
