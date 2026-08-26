import { useId } from "react";
import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { radii, spacing, touchTarget, typography } from "../theme";

type GradientButtonProps = {
  label: string;
  onPress?: () => void;
  testID?: string;
  accessibilityLabel?: string;
  /** Optional element rendered to the left of the label (e.g. an icon). */
  icon?: ReactNode;
  /** Top → bottom gradient colors for the button face. */
  topColor?: string;
  bottomColor?: string;
  /** Darker color used for the 3D bottom edge. */
  shadowColor?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Chunky 3D button with a vertical gradient face (the marshmallow look). The
 * gradient is drawn with an SVG fill behind the label since React Native can't
 * paint gradient backgrounds directly.
 */
export function GradientButton({
  label,
  onPress,
  testID,
  accessibilityLabel,
  icon,
  topColor = "#C9B8FF",
  bottomColor = "#9B7AF0",
  shadowColor = "#7E63D8",
  style,
}: GradientButtonProps) {
  const gradId = `gradBtn-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bottomColor,
          borderColor: shadowColor,
          boxShadow: `0px 6px 0px ${shadowColor}`,
        },
        pressed ? styles.pressed : null,
        style,
      ]}
    >
      <Svg height="100%" style={StyleSheet.absoluteFill} width="100%">
        <Defs>
          <LinearGradient id={gradId} x1="0.5" x2="0.5" y1="0" y2="1">
            <Stop offset="0%" stopColor={topColor} />
            <Stop offset="100%" stopColor={bottomColor} />
          </LinearGradient>
        </Defs>
        <Rect
          fill={`url(#${gradId})`}
          height="100%"
          rx={radii.pill}
          ry={radii.pill}
          testID={testID ? `${testID}GradientFill` : undefined}
          width="100%"
        />
      </Svg>
      {icon}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: radii.pill,
    borderWidth: 3,
    flexDirection: "row",
    gap: spacing.small,
    justifyContent: "center",
    minHeight: touchTarget.primary,
    overflow: "hidden",
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.small,
  },
  pressed: {
    opacity: 0.95,
    transform: [{ translateY: 2 }],
  },
  label: {
    ...typography.button,
    color: "#FFFFFF",
    textShadowColor: "rgba(80, 40, 130, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
});
