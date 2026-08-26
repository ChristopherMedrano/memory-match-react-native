import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { DeckCardFriend } from "../../../ui/DeckCard";
import { Friend } from "../../../ui/Friend";
import { CircleBackButton } from "../../../ui/ScreenHeader";
import { spacing, typography } from "../../../ui/theme";

const INK = "#41265E";
const STAR_GOLD = "#F5C451";
const STAR_GOLD_INK = "#D69A1E";
const STAR_EMPTY = "#CBB8DE";

type GameHeaderProps = {
  title: string;
  badge: string;
  friend: DeckCardFriend;
  pairCount: number;
  matchedCount: number;
  moves: number;
  onBack?: () => void;
  onRestart: () => void;
};

/**
 * In-game HUD bar matching the marshmallow reference: a back button + deck pill
 * on the left, the "Pairs" star progress in the middle, and the move counter +
 * restart button on the right.
 */
export function GameHeader({
  title,
  badge,
  friend,
  pairCount,
  matchedCount,
  moves,
  onBack,
  onRestart,
}: GameHeaderProps) {
  return (
    <View style={styles.header} testID="GameHeader">
      <View style={styles.side}>
        {onBack ? <CircleBackButton onPress={onBack} /> : null}
        <View style={styles.deckPill}>
          <View style={styles.avatar}>
            <Friend
              c1={friend.c1}
              c2={friend.c2}
              ears={friend.ears}
              size={30}
              topper={friend.topper}
            />
          </View>
          <View style={styles.deckText}>
            <Text style={styles.eyebrow}>{badge.toUpperCase()}</Text>
            <Text numberOfLines={1} style={styles.deckName}>
              {title}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.center}>
        <Text style={styles.pairsLabel}>Pairs</Text>
        <View style={styles.stars}>
          {Array.from({ length: pairCount }).map((_, index) => (
            <Star filled={index < matchedCount} key={index} />
          ))}
        </View>
      </View>

      <View style={[styles.side, styles.sideRight]}>
        <View style={styles.movesPill}>
          <Text style={styles.movesText}>{moves} moves</Text>
        </View>
        <Pressable
          accessibilityLabel="Restart"
          accessibilityRole="button"
          onPress={onRestart}
          style={({ pressed }) => [styles.restart, pressed ? styles.restartPressed : null]}
          testID="RestartButton"
        >
          <RestartIcon />
          <Text style={styles.restartLabel}>Restart</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <Svg
      height={22}
      testID={filled ? "PairStarFilled" : "PairStarEmpty"}
      viewBox="0 0 24 24"
      width={22}
    >
      <Path
        d="M12 2.6 L14.9 8.5 L21.4 9.45 L16.7 14.02 L17.81 20.5 L12 17.44 L6.19 20.5 L7.3 14.02 L2.6 9.45 L9.1 8.5 Z"
        fill={filled ? STAR_GOLD : "none"}
        stroke={filled ? STAR_GOLD_INK : STAR_EMPTY}
        strokeLinejoin="round"
        strokeWidth={1.8}
      />
    </Svg>
  );
}

function RestartIcon() {
  return (
    <Svg height={18} viewBox="0 0 24 24" width={18}>
      <Path
        d="M18.4 8 A7 7 0 1 0 19.4 12"
        fill="none"
        stroke={INK}
        strokeLinecap="round"
        strokeWidth={2.4}
      />
      <Path
        d="M18.4 3.4 L18.4 8.4 L13.4 8.4"
        fill="none"
        stroke={INK}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.4}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.medium,
    marginBottom: spacing.large,
  },
  side: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: spacing.small,
  },
  sideRight: {
    justifyContent: "flex-end",
  },
  deckPill: {
    alignItems: "center",
    backgroundColor: "#D8C7F7",
    borderColor: "#9B7BFF",
    borderRadius: 999,
    borderWidth: 2.5,
    flexDirection: "row",
    flexShrink: 1,
    gap: spacing.small,
    paddingHorizontal: spacing.small,
    paddingVertical: 6,
  },
  avatar: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: INK,
    borderRadius: 999,
    borderWidth: 2,
    height: 38,
    justifyContent: "center",
    overflow: "hidden",
    width: 38,
  },
  deckText: {
    flexShrink: 1,
    paddingRight: spacing.xsmall,
  },
  eyebrow: {
    ...typography.caption,
    color: "#7C5BBE",
    fontSize: 10,
    letterSpacing: 1,
  },
  deckName: {
    ...typography.heading,
    color: INK,
    fontSize: 18,
  },
  center: {
    alignItems: "center",
    gap: 2,
  },
  pairsLabel: {
    ...typography.caption,
    color: INK,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  stars: {
    flexDirection: "row",
    gap: 2,
  },
  movesPill: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: INK,
    borderRadius: 999,
    borderWidth: 2.5,
    justifyContent: "center",
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  movesText: {
    ...typography.body,
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontWeight: "800",
  },
  restart: {
    alignItems: "center",
    backgroundColor: STAR_GOLD,
    borderColor: STAR_GOLD_INK,
    borderRadius: 999,
    borderWidth: 2.5,
    boxShadow: "0px 4px 0px #D69A1E",
    flexDirection: "row",
    gap: spacing.xsmall,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  restartPressed: {
    opacity: 0.9,
    transform: [{ translateY: 2 }],
  },
  restartLabel: {
    ...typography.button,
    color: INK,
    fontSize: 17,
  },
});
