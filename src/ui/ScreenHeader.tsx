import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors, spacing, typography } from "./theme";

const INK = "#41265E";
const BUTTON_SIZE = 44;

type CircleBackButtonProps = {
  onPress?: () => void;
  testID?: string;
};

/**
 * Circular back button matching the in-game HUD: a white pill with an inked
 * border, a soft drop shadow, and a rounded chevron.
 */
export function CircleBackButton({ onPress, testID = "HeaderBackButton" }: CircleBackButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Go back"
      accessibilityRole="button"
      hitSlop={10}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed ? styles.pressed : null]}
      testID={testID}
    >
      <Svg height={22} viewBox="0 0 24 24" width={22}>
        <Path
          d="M15 5 L8 12 L15 19"
          fill="none"
          stroke={INK}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.75}
        />
      </Svg>
    </Pressable>
  );
}

type ScreenHeaderProps = {
  title?: string;
  onBack?: () => void;
  right?: ReactNode;
  testID?: string;
};

/**
 * Custom navigation bar rendered in normal layout flow (not the native stack
 * header) so it reserves its own space, shows the skin gradient behind it, and
 * never clips the back button's shadow. The back button only appears when an
 * `onBack` handler is provided.
 */
export function ScreenHeader({ title, onBack, right, testID = "ScreenHeader" }: ScreenHeaderProps) {
  return (
    <View style={styles.header} testID={testID}>
      <View style={styles.side}>
        {onBack ? <CircleBackButton onPress={onBack} /> : null}
      </View>
      {title ? (
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      ) : null}
      <View style={[styles.side, styles.sideRight]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    backgroundColor: "transparent",
    flexDirection: "row",
    gap: spacing.medium,
    marginBottom: spacing.large,
    minHeight: BUTTON_SIZE,
  },
  side: {
    alignItems: "flex-start",
    justifyContent: "center",
    minWidth: BUTTON_SIZE,
  },
  sideRight: {
    alignItems: "flex-end",
    flex: 1,
  },
  title: {
    ...typography.heading,
    color: INK,
    flexShrink: 1,
  },
  button: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: INK,
    borderRadius: BUTTON_SIZE / 2,
    borderWidth: 3,
    boxShadow: "0px 3px 6px rgba(65,38,94,0.20)",
    height: BUTTON_SIZE,
    justifyContent: "center",
    width: BUTTON_SIZE,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.94 }],
  },
});
