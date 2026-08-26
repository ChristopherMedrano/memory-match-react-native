import { useEffect, useRef, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Audio } from "expo-av";
import { catchphrases, heroImages } from "../content/assetManifest";
import { useLoadedContent } from "../content/contentStore";
import { Friend } from "../ui/Friend";
import { ThemedButton } from "../ui/primitives/ThemedButton";
import { ThemedFallback } from "../ui/primitives/ThemedFallback";
import { ThemedPanel } from "../ui/primitives/ThemedPanel";
import { SafeScreen } from "../ui/SafeScreen";
import { usePresentationViewport } from "../ui/PresentationViewport";
import { CircleBackButton, ScreenHeader } from "../ui/ScreenHeader";
import { colors, radii, spacing, typography } from "../ui/theme";

type LoadedSound = {
  playAsync: () => Promise<unknown>;
  unloadAsync: () => Promise<unknown>;
};

const UNKNOWN_ASSET_ID = "Unknown";
const INK = "#41265E";
const AQUA = "#39C2D0";

type CharacterDetailScreenProps = {
  characterId?: string;
  onBack?: () => void;
  route?: {
    params?: {
      characterId?: string;
    };
  };
};

export function CharacterDetailScreen({ characterId, onBack, route }: CharacterDetailScreenProps) {
  const selectedCharacterId = route?.params?.characterId ?? characterId;
  const contentState = useLoadedContent();
  const content = contentState.status === "ready" ? contentState.content : null;
  const character =
    content && selectedCharacterId ? content.charactersById[selectedCharacterId] : undefined;
  const soundRef = useRef<LoadedSound | null>(null);
  const [audioStatus, setAudioStatus] = useState<string | null>(null);
  const { width } = usePresentationViewport();
  const isCompact = width < 760;

  useEffect(() => {
    return () => {
      void soundRef.current?.unloadAsync();
    };
  }, []);

  if (!content) {
    return (
      <SafeScreen
        header={<ScreenHeader onBack={onBack} />}
        testID="CharacterDetailScreenContentFallbackSafeArea"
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

  if (!character) {
    return (
      <SafeScreen
        header={<ScreenHeader onBack={onBack} />}
        testID="CharacterDetailScreenFallbackSafeArea"
        style={{ alignItems: "center", justifyContent: "center", gap: 8 }}
      >
        <ThemedFallback
          message="Choose another character from the gallery."
          state="empty"
          title="Character not found"
        />
      </SafeScreen>
    );
  }

  const catchphraseAsset =
    character.catchphraseAudioId === UNKNOWN_ASSET_ID
      ? undefined
      : catchphrases[character.catchphraseAudioId];
  const hasCatchphrase = Boolean(catchphraseAsset);

  const handlePlayCatchphrase = async () => {
    if (!catchphraseAsset) {
      return;
    }

    try {
      setAudioStatus(null);
      await soundRef.current?.unloadAsync();
      const { sound } = await Audio.Sound.createAsync(catchphraseAsset as never);
      soundRef.current = sound as LoadedSound;
      await sound.playAsync();
    } catch {
      setAudioStatus("Audio is unavailable right now");
    }
  };

  return (
    <SafeScreen
      testID="CharacterDetailScreenSafeArea"
      style={styles.screen}
    >
      <ThemedPanel
        testID="CharacterDetailPanel"
        variant="hero"
        style={[styles.panel, isCompact ? styles.panelCompact : null]}
      >
        {onBack ? (
          <View style={styles.backButton}>
            <CircleBackButton onPress={onBack} />
          </View>
        ) : null}

        <View style={[styles.heroCluster, isCompact ? styles.heroClusterCompact : null]}>
          <View style={styles.heroShadow} />
          <View style={styles.heroAccent} />
          <View style={styles.heroFrame} testID="CharacterHeroFrame">
            <Image
              accessibilityIgnoresInvertColors
              resizeMode="contain"
              source={heroImages[character.heroImageId] as never}
              testID={`CharacterHero_${character.id}`}
              style={styles.heroImage}
            />
            <Friend
              c1="#67D7DE"
              c2="#31B9C7"
              ears="round"
              size={78}
              style={styles.friendHead}
              testID="CharacterDetailFriendHead"
              topper="bubble"
            />
          </View>
        </View>

        <View style={[styles.details, isCompact ? styles.detailsCompact : null]}>
          <Text style={[styles.name, isCompact ? styles.nameCompact : null]}>
            {character.displayName}
          </Text>
          {character.tags[0] ? (
            <View style={styles.tagPill}>
              <Text style={styles.tagPillText}>{character.tags[0]}</Text>
            </View>
          ) : null}

          {character.facts.length > 0 ? (
            <View style={styles.factGrid}>
              {character.facts.map((fact) => (
                <View
                  key={fact.label}
                  style={styles.factPill}
                  testID={`CharacterFactPill_${fact.label}`}
                >
                  <View style={styles.factDot} />
                  <View style={styles.factText}>
                    <Text style={styles.factLabel}>{fact.label}</Text>
                    <Text numberOfLines={2} style={styles.factValue}>
                      {fact.value}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : null}

          <Text style={styles.bio}>{character.bio}</Text>

          <ThemedButton
            disabled={!hasCatchphrase}
            label="Play Catchphrase"
            onPress={hasCatchphrase ? handlePlayCatchphrase : undefined}
            style={[
              styles.catchphraseButton,
              !hasCatchphrase ? styles.catchphraseButtonUnavailable : null,
            ]}
            testID="CatchphraseButton"
            variant="primary"
          />
          {audioStatus ? <Text style={styles.audioStatus}>{audioStatus}</Text> : null}
        </View>
      </ThemedPanel>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "center",
    justifyContent: "center",
  },
  panel: {
    alignItems: "center",
    backgroundColor: "rgba(255, 246, 252, 0.92)",
    borderColor: INK,
    borderRadius: 28,
    borderWidth: 5,
    boxShadow: "0px 12px 28px rgba(65, 38, 94, 0.18)",
    flexDirection: "row",
    gap: 30,
    maxWidth: 1060,
    minHeight: 360,
    overflow: "visible",
    paddingHorizontal: 76,
    paddingVertical: 48,
    width: "100%",
  },
  panelCompact: {
    flexDirection: "column",
    gap: 44,
    paddingHorizontal: 24,
    paddingTop: 76,
  },
  backButton: {
    left: 18,
    position: "absolute",
    top: 18,
    width: 52,
  },
  heroCluster: {
    height: 250,
    justifyContent: "center",
    maxWidth: 420,
    minWidth: 280,
    width: "45%",
  },
  heroClusterCompact: {
    maxWidth: 420,
    width: "100%",
  },
  heroShadow: {
    backgroundColor: "rgba(65, 38, 94, 0.12)",
    borderRadius: 26,
    bottom: 6,
    height: 32,
    left: 24,
    position: "absolute",
    right: 24,
  },
  heroAccent: {
    backgroundColor: AQUA,
    borderRadius: 26,
    bottom: 18,
    left: 20,
    position: "absolute",
    right: -12,
    top: 8,
    transform: [{ rotate: "-3deg" }],
  },
  heroFrame: {
    alignItems: "center",
    backgroundColor: "#62D4DA",
    borderColor: INK,
    borderRadius: 24,
    borderWidth: 4,
    height: 226,
    justifyContent: "center",
    overflow: "visible",
    padding: spacing.medium,
    width: "100%",
  },
  heroImage: {
    height: "100%",
    width: "100%",
  },
  friendHead: {
    alignSelf: "center",
    bottom: -43,
    position: "absolute",
  },
  details: {
    alignItems: "flex-start",
    flex: 1,
    gap: 10,
    minWidth: 280,
  },
  detailsCompact: {
    alignItems: "center",
    minWidth: 0,
    width: "100%",
  },
  name: {
    ...typography.title,
    color: INK,
    fontSize: 40,
    lineHeight: 44,
  },
  nameCompact: {
    fontSize: 34,
    lineHeight: 38,
    textAlign: "center",
  },
  tagPill: {
    backgroundColor: "#5FD5E2",
    borderColor: INK,
    borderRadius: radii.pill,
    borderWidth: 3,
    paddingHorizontal: 16,
    paddingVertical: 3,
  },
  tagPillText: {
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontSize: 15,
    fontWeight: "800",
  },
  factGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingTop: 6,
  },
  factPill: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: INK,
    borderRadius: 14,
    borderWidth: 3,
    boxShadow: "0px 4px 0px rgba(65, 38, 94, 0.25)",
    flexDirection: "row",
    gap: 8,
    minHeight: 58,
    minWidth: 146,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  factDot: {
    backgroundColor: "#47CFE0",
    borderColor: INK,
    borderRadius: 8,
    borderWidth: 2,
    height: 16,
    width: 16,
  },
  factText: {
    flex: 1,
    gap: 1,
  },
  factLabel: {
    color: "#9D6E55",
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  factValue: {
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 18,
  },
  bio: {
    ...typography.body,
    color: "#986247",
    fontSize: 18,
    lineHeight: 24,
    paddingTop: 4,
  },
  catchphraseButton: {
    backgroundColor: "#5CCFD4",
    borderColor: "#3CB4BA",
    boxShadow: "0px 8px 0px #2D9EA6, 0px 12px 18px rgba(45, 158, 166, 0.25)",
    marginTop: 6,
  },
  catchphraseButtonUnavailable: {
    backgroundColor: "#49B6BD",
    boxShadow: "0px 2px 0px #2D9EA6, inset 0px 4px 10px rgba(65, 38, 94, 0.18)",
    transform: [{ translateY: 6 }],
  },
  audioStatus: {
    ...typography.body,
    color: colors.textMuted,
    fontSize: 14,
  },
});
