import { useId } from "react";
import type { ImageSourcePropType } from "react-native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { Friend } from "./Friend";
import type { FriendEars, FriendTopper } from "./Friend";
import { radii, spacing, typography } from "./theme";

const INK = "#41265E";
const DESCRIPTION = "#9B6A4E";

export type DeckCardAccent = {
  /** Top → bottom colors for the artwork panel behind the friend. */
  imageTop: string;
  imageBottom: string;
  /** Fill for the pair dots, the badge, and the selected button. */
  accent: string;
  /** Soft tint used for the unselected button fill and card border. */
  tint: string;
};

export type DeckCardFriend = {
  c1: string;
  c2: string;
  ears?: FriendEars;
  topper?: FriendTopper;
};

type DeckCardProps = {
  title: string;
  badge: string;
  description: string;
  pairCount: number;
  accent: DeckCardAccent;
  /** Artwork shown in the panel; falls back to the gradient + `friend`. */
  image?: ImageSourcePropType;
  friend: DeckCardFriend;
  selected?: boolean;
  onSelect?: () => void;
  onPeek?: () => void;
  testID?: string;
};

/**
 * Level-selection card from the marshmallow reference: a gradient artwork panel
 * with a friend, a title + set badge, a pair count, and a "Peek inside" button.
 * Shared between every deck — pass different `accent`/`friend`/copy via props.
 */
export function DeckCard({
  title,
  badge,
  description,
  pairCount,
  accent,
  image,
  friend,
  selected = false,
  onSelect,
  onPeek,
  testID,
}: DeckCardProps) {
  const gradId = `deckCardGrad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <Pressable
      accessibilityLabel={`${title}, ${badge}`}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onSelect}
      style={[styles.card, { borderColor: selected ? "#F5C451" : accent.tint }, selected ? styles.cardSelected : null]}
      testID={testID}
    >
      <View style={styles.image}>
        <Svg height="100%" style={StyleSheet.absoluteFill} width="100%">
          <Defs>
            <LinearGradient id={gradId} x1="0.5" x2="0.5" y1="0" y2="1">
              <Stop offset="0%" stopColor={accent.imageTop} />
              <Stop offset="100%" stopColor={accent.imageBottom} />
            </LinearGradient>
          </Defs>
          <Rect fill={`url(#${gradId})`} height="100%" width="100%" />
        </Svg>
        {image ? (
          <Image resizeMode="contain" source={image} style={styles.artwork} />
        ) : (
          <Friend c1={friend.c1} c2={friend.c2} ears={friend.ears} size={96} topper={friend.topper} />
        )}
      </View>

      <View style={styles.titleRow}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        <View style={[styles.badge, { backgroundColor: accent.accent }]}>
          <Text numberOfLines={1} style={styles.badgeText}>
            {badge}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>{description}</Text>

      <View style={styles.pairsRow}>
        <Text style={styles.pairsLabel}>{pairCount} pairs</Text>
        <View style={styles.dots}>
          {Array.from({ length: pairCount }).map((_, index) => (
            <View key={index} style={[styles.dot, { backgroundColor: accent.accent }]} />
          ))}
        </View>
      </View>

      <Pressable
        accessibilityLabel={`Peek inside ${title}`}
        accessibilityRole="button"
        onPress={onPeek}
        style={({ pressed }) => [
          styles.button,
          selected
            ? { backgroundColor: accent.accent }
            : { backgroundColor: accent.tint, borderColor: accent.accent, borderWidth: 2 },
          pressed ? styles.buttonPressed : null,
        ]}
        testID={testID ? `${testID}_Peek` : undefined}
      >
        <Text style={[styles.buttonLabel, { color: selected ? "#FFFFFF" : INK }]}>
          ✦  Peek inside
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 3,
    flex: 1,
    gap: spacing.xsmall,
    overflow: "hidden",
    padding: spacing.medium,
  },
  cardSelected: {
    boxShadow: "0px 8px 18px rgba(245,196,81,0.35)",
  },
  image: {
    alignItems: "center",
    borderRadius: radii.medium,
    height: 104,
    justifyContent: "center",
    overflow: "hidden",
  },
  artwork: {
    height: 84,
    width: "100%",
  },
  titleRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.small,
  },
  title: {
    ...typography.title,
    color: INK,
    flexShrink: 1,
    fontSize: 19,
  },
  badge: {
    borderRadius: radii.pill,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.xsmall,
  },
  badgeText: {
    ...typography.caption,
    color: "#FFFFFF",
  },
  description: {
    ...typography.body,
    color: DESCRIPTION,
    fontSize: 14,
  },
  pairsRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.small,
  },
  pairsLabel: {
    ...typography.body,
    color: INK,
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 14,
  },
  dots: {
    flexDirection: "row",
    flexShrink: 1,
    flexWrap: "wrap",
    gap: spacing.xsmall,
  },
  dot: {
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  button: {
    alignItems: "center",
    borderRadius: radii.pill,
    justifyContent: "center",
    marginTop: spacing.xsmall,
    paddingVertical: spacing.small,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonLabel: {
    ...typography.button,
    fontSize: 15,
  },
});
