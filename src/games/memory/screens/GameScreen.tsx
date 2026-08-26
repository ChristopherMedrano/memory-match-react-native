import { useEffect, useState } from "react";
import { View } from "react-native";
import { cardBacks, cardFrontPacks } from "../../../content/assetManifest";
import { getDeckPresentation } from "../../../content/deckPresentation";
import { useLoadedContent } from "../../../content/contentStore";
import { ThemedFallback } from "../../../ui/primitives/ThemedFallback";
import { SafeScreen } from "../../../ui/SafeScreen";
import { ScreenHeader } from "../../../ui/ScreenHeader";
import { SkinnedScrollView } from "../../../ui/SkinnedScrollView";
import { createGame, flipCard, resolveMismatch, restartGame } from "../memoryEngine";
import type { GameRound } from "../types";
import { GameHeader } from "../components/GameHeader";
import { MemoryGrid } from "../components/MemoryGrid";

type GameScreenProps = {
  deckId?: string;
  levelId?: string;
  deckTitle?: string;
  onBack?: () => void;
  route?: {
    params?: {
      deckId?: string;
      levelId?: string;
      deckTitle?: string;
    };
  };
};

export function GameScreen({ deckId, deckTitle, levelId, onBack, route }: GameScreenProps) {
  const selectedDeckId = route?.params?.deckId ?? deckId ?? "starter_deck";
  const selectedLevelId = route?.params?.levelId ?? levelId ?? "easy_1";
  const passedDeckTitle = route?.params?.deckTitle ?? deckTitle;
  const contentState = useLoadedContent();
  const content = contentState.status === "ready" ? contentState.content : null;
  const deck = content?.decksById[selectedDeckId];
  const level = deck?.levels.find((candidate) => candidate.id === selectedLevelId);
  const cardBackAsset = deck ? cardBacks[deck.cardBackId] : undefined;
  const cardFronts = deck ? cardFrontPacks[deck.cardFrontPackId] : undefined;
  const [round, setRound] = useState<GameRound | null>(() =>
    deck && level ? createGame({ deckId: deck.id, level }) : null,
  );

  useEffect(() => {
    if (!round?.lockInput) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setRound((current) => (current ? resolveMismatch(current) : current));
    }, round.level.rules.revealDelayMs);

    return () => clearTimeout(timer);
    // Depend on the flipped pair too so tapping a third card restarts the
    // auto-flip-back countdown for the new pair instead of reusing the old one.
  }, [round?.lockInput, round?.flippedCardIds, round?.level.rules.revealDelayMs]);

  if (!content || !deck || !level || !round || !cardBackAsset || !cardFronts) {
    return (
      <SafeScreen
        header={<ScreenHeader onBack={onBack} />}
        testID="GameScreenBlockedSafeArea"
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <ThemedFallback
          message="Content is not ready for this level."
          state="blocked"
          title="Level needs content"
        />
      </SafeScreen>
    );
  }

  const handleCardPress = (cardId: string) => {
    setRound((current) => (current ? flipCard(current, cardId) : current));
  };

  const handleRestart = () => {
    setRound((current) => (current ? restartGame(current) : current));
  };

  const presentation = getDeckPresentation(deck.id, deck.name);
  const headerTitle = passedDeckTitle ?? presentation.title;

  return (
    <SafeScreen
      header={
        <GameHeader
          badge={presentation.badge}
          friend={presentation.friend}
          matchedCount={round.matchedPairCount}
          moves={round.moves}
          onBack={onBack}
          onRestart={handleRestart}
          pairCount={level.pairCount}
          title={headerTitle}
        />
      }
      testID="GameScreenSafeArea"
    >
      <SkinnedScrollView contentContainerStyle={{ flexGrow: 1 }} hintLabel="More cards">
        <MemoryGrid
          cardBackAsset={cardBackAsset}
          cardFronts={cardFronts}
          cards={round.cards}
          charactersById={content.charactersById}
          disabled={round.status === "won"}
          mismatchedCardIds={round.lockInput ? round.flippedCardIds : []}
          onCardPress={handleCardPress}
        />
      </SkinnedScrollView>
      {round.status === "won" ? (
        <View
          pointerEvents="none"
          style={{
            alignItems: "center",
            bottom: 0,
            justifyContent: "center",
            left: 0,
            position: "absolute",
            right: 0,
            top: 0,
          }}
        >
          <ThemedFallback
            message="You matched them all!"
            state="win"
            testID="WinState"
            title="Great match"
          />
        </View>
      ) : null}
    </SafeScreen>
  );
}
