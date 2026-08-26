import type { ComponentProps } from "react";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { Pressable, Text } from "react-native";
import { activeSkin } from "../skins/activeSkin";

type ButtonVariant = keyof typeof activeSkin.components.button;

type ThemedButtonProps = {
  disabled?: boolean;
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  testID?: string;
  variant?: ButtonVariant;
} & Pick<ComponentProps<typeof Pressable>, "accessibilityLabel">;

export function ThemedButton({
  accessibilityLabel,
  disabled = false,
  label,
  labelStyle,
  onPress,
  style,
  testID,
  variant = "primary",
}: ThemedButtonProps) {
  const button = activeSkin.components.button[variant];

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={[button.container, disabled ? activeSkin.states.disabled.container : null, style]}
    >
      <Text style={[button.label, labelStyle]}>{label}</Text>
    </Pressable>
  );
}
