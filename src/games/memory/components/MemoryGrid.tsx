import { View } from "react-native";
import { spacing } from "../../../ui/theme";
import { MemoryCard } from "./MemoryCard";
import type { Character, MemoryCard as MemoryCardModel } from "../types";

type MemoryGridProps = {
  cardBackAsset: unknown;
  cardFronts: Record<string, unknown>;
  cards: MemoryCardModel[];
  charactersById: Record<string, Character>;
  disabled?: boolean;
  /** Ids of the cards in the current wrong pair, so they can shake. */
  mismatchedCardIds?: string[];
  onCardPress: (cardId: string) => void;
};

export function MemoryGrid({
  cardBackAsset,
  cardFronts,
  cards,
  charactersById,
  disabled = false,
  mismatchedCardIds = [],
  onCardPress,
}: MemoryGridProps) {
  return (
    <View
      style={{
        alignContent: "flex-start",
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.medium,
        justifyContent: "center",
      }}
    >
      {cards.map((card) => (
        <View key={card.cardId} style={{ maxWidth: 132, width: "21%" }}>
          <MemoryCard
            backAsset={cardBackAsset}
            card={card}
            disabled={disabled || card.isMatched}
            frontAsset={cardFronts[card.characterId]}
            isMismatched={mismatchedCardIds.includes(card.cardId)}
            label={charactersById[card.characterId]?.displayName ?? card.characterId}
            onPress={onCardPress}
          />
        </View>
      ))}
    </View>
  );
}
