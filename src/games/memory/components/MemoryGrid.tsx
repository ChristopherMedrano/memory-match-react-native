import { View } from "react-native";
import { spacing } from "../../../ui/theme";
import { usePresentationViewport } from "../../../ui/PresentationViewport";
import { MemoryCard } from "./MemoryCard";
import type { Character, MemoryCard as MemoryCardModel } from "../types";

const DESKTOP_GRID_MIN_WIDTH = 900;
const MAX_DESKTOP_COLUMNS = 7;

function getDesktopColumnCount(cardCount: number) {
  const maximum = Math.min(MAX_DESKTOP_COLUMNS, cardCount);

  for (let columns = maximum; columns >= 3; columns -= 1) {
    if (cardCount % columns === 0) {
      return columns;
    }
  }

  return maximum;
}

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
  const { width } = usePresentationViewport();
  const desktopColumns = getDesktopColumnCount(cards.length);
  const useBalancedDesktopRows = width >= DESKTOP_GRID_MIN_WIDTH && cards.length > 0;
  const rows = useBalancedDesktopRows
    ? Array.from({ length: Math.ceil(cards.length / desktopColumns) }, (_, rowIndex) =>
        cards.slice(rowIndex * desktopColumns, (rowIndex + 1) * desktopColumns),
      )
    : [cards];

  return (
    <View
      style={{
        alignContent: "center",
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.medium,
        justifyContent: "center",
      }}
    >
      {rows.map((row, rowIndex) => (
        <View
          key={`row-${rowIndex}`}
          style={useBalancedDesktopRows ? { flexDirection: "row", gap: spacing.medium, justifyContent: "center", width: "100%" } : undefined}
          testID={useBalancedDesktopRows ? `MemoryGridRow_${rowIndex}` : undefined}
        >
          {row.map((card) => (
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
      ))}
    </View>
  );
}
