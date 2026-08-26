import { useState } from "react";
import { ScrollView, View } from "react-native";
import { getDeckPresentation } from "../content/deckPresentation";
import { useLoadedContent } from "../content/contentStore";
import { DeckCard } from "../ui/DeckCard";
import { ThemedFallback } from "../ui/primitives/ThemedFallback";
import { SafeScreen } from "../ui/SafeScreen";
import { ScreenHeader } from "../ui/ScreenHeader";
import { layout } from "../ui/theme";

type DeckSelectScreenProps = {
  onBack?: () => void;
  onSelectLevel?: (deckId: string, levelId: string, deckTitle: string) => void;
};

export function DeckSelectScreen({ onBack, onSelectLevel }: DeckSelectScreenProps) {
  const contentState = useLoadedContent();
  const decks = contentState.status === "ready" ? contentState.content.allDecks : [];
  const [selectedDeckId, setSelectedDeckId] = useState(decks[0]?.id);

  if (contentState.status === "error") {
    return (
      <SafeScreen
        header={<ScreenHeader onBack={onBack} title="Choose a Deck" />}
        testID="DeckSelectScreenFallbackSafeArea"
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <ThemedFallback
          message="Content is not ready right now."
          state="blocked"
          title="Try again soon"
        />
      </SafeScreen>
    );
  }

  return (
    <SafeScreen
      header={<ScreenHeader onBack={onBack} title="Choose a Deck" />}
      testID="DeckSelectScreenSafeArea"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingVertical: layout.screenGap }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", gap: layout.screenGap }}>
          {decks.map((deck) => {
            const level = deck.levels[0];
            if (!level) {
              return null;
            }

            const presentation = getDeckPresentation(deck.id, deck.name);
            const isSelected = deck.id === selectedDeckId;

            return (
              <DeckCard
                accent={presentation.accent}
                badge={presentation.badge}
                description={presentation.description}
                friend={presentation.friend}
                image={presentation.image}
                key={deck.id}
                onPeek={() => onSelectLevel?.(deck.id, level.id, presentation.title)}
                onSelect={() => setSelectedDeckId(deck.id)}
                pairCount={level.pairCount}
                selected={isSelected}
                testID={`Deck_${deck.id}`}
                title={presentation.title}
              />
            );
          })}
        </View>
      </ScrollView>
    </SafeScreen>
  );
}
