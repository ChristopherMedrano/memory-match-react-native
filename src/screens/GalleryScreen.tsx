import { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { CharacterCard } from "../components/CharacterCard";
import { heroImages } from "../content/assetManifest";
import { useLoadedContent } from "../content/contentStore";
import { GradientButton } from "../ui/primitives/GradientButton";
import { ThemedFallback } from "../ui/primitives/ThemedFallback";
import { ThemedPanel } from "../ui/primitives/ThemedPanel";
import { SafeScreen } from "../ui/SafeScreen";
import { ScreenHeader } from "../ui/ScreenHeader";
import { SkinnedScrollView } from "../ui/SkinnedScrollView";
import { layout, typography } from "../ui/theme";

const INK = "#41265E";

const toBadgeLabel = (tag?: string) =>
  tag ? tag.charAt(0).toUpperCase() + tag.slice(1) : null;

type GalleryScreenProps = {
  onBack?: () => void;
  onOpenCharacter?: (characterId: string) => void;
};

export function GalleryScreen({ onBack, onOpenCharacter }: GalleryScreenProps) {
  const contentState = useLoadedContent();
  const content = contentState.status === "ready" ? contentState.content : null;
  const [selectedCharacterId, setSelectedCharacterId] = useState(content?.allCharacters[0]?.id);

  if (!content) {
    return (
      <SafeScreen
        header={<ScreenHeader onBack={onBack} title="Friend Album" />}
        testID="GalleryScreenFallbackSafeArea"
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

  const selectedCharacter = selectedCharacterId
    ? content.charactersById[selectedCharacterId]
    : content.allCharacters[0];

  return (
    <SafeScreen
      header={<ScreenHeader onBack={onBack} title="Friend Album" />}
      testID="GalleryScreenSafeArea"
      style={{ flexDirection: "row", gap: layout.screenGap }}
    >
      <SkinnedScrollView
        contentContainerStyle={{
          alignContent: "flex-start",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 10,
        }}
        hintLabel="More friends"
      >
        {content.allCharacters.map((character) => (
          <CharacterCard
            character={character}
            heroAsset={heroImages[character.heroImageId]}
            isSelected={character.id === selectedCharacter?.id}
            key={character.id}
            onPress={setSelectedCharacterId}
          />
        ))}
      </SkinnedScrollView>

      <ThemedPanel testID="SelectedCharacterPreview" variant="hero" style={styles.detailPanel}>
        <Svg
          height="100%"
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          testID="SelectedCharacterPreviewGradient"
          width="100%"
        >
          <Defs>
            <LinearGradient id="selectedCharacterPreviewGradient" x1="0" x2="1" y1="0" y2="1">
              <Stop offset="0%" stopColor="#F6FDFF" />
              <Stop offset="58%" stopColor="#E8F8FF" />
              <Stop offset="100%" stopColor="#DDF2FF" />
            </LinearGradient>
          </Defs>
          <Rect
            fill="url(#selectedCharacterPreviewGradient)"
            height="100%"
            rx={22}
            ry={22}
            width="100%"
          />
        </Svg>
        <SkinnedScrollView contentContainerStyle={styles.detailContent} hintLabel="More">
        {selectedCharacter ? (
          <>
            <View style={styles.heroBox}>
              <Image
                accessibilityIgnoresInvertColors
                resizeMode="contain"
                source={heroImages[selectedCharacter.heroImageId] as never}
                testID={`SelectedCharacterHero_${selectedCharacter.id}`}
                style={styles.heroImage}
              />
            </View>
            <Text style={styles.detailName} testID="SelectedCharacterName">
              {selectedCharacter.displayName}
            </Text>
            {toBadgeLabel(selectedCharacter.tags[0]) ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{toBadgeLabel(selectedCharacter.tags[0])}</Text>
              </View>
            ) : null}
            <Text
              ellipsizeMode="tail"
              numberOfLines={3}
              style={typography.body}
              testID="SelectedCharacterBio"
            >
              {selectedCharacter.bio}
            </Text>
            <GradientButton
              accessibilityLabel="Open Details"
              label="Open Details  ›"
              onPress={() => onOpenCharacter?.(selectedCharacter.id)}
              testID="OpenCharacterDetailButton"
            />
          </>
        ) : (
          <Text style={typography.body}>No characters available</Text>
        )}
        </SkinnedScrollView>
      </ThemedPanel>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  detailPanel: {
    backgroundColor: "#FFFFFF",
    borderColor: INK,
    borderRadius: 22,
    borderWidth: 4,
    overflow: "hidden",
    padding: 0,
    width: 240,
  },
  detailContent: {
    flexGrow: 1,
    gap: 10,
    justifyContent: "center",
    padding: 16,
  },
  heroBox: {
    alignItems: "center",
    backgroundColor: "#E7F7F8",
    borderRadius: 16,
    height: 120,
    justifyContent: "center",
    overflow: "hidden",
    width: "100%",
  },
  heroImage: {
    height: "100%",
    width: "100%",
  },
  detailName: {
    ...typography.heading,
    color: INK,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#C6ECF1",
    borderColor: INK,
    borderRadius: 999,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontSize: 13,
    fontWeight: "800",
  },
});
