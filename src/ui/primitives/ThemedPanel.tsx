import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import { activeSkin } from "../skins/activeSkin";

type PanelVariant = keyof typeof activeSkin.components.panel;

type ThemedPanelProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  testID?: string;
  variant?: PanelVariant;
}>;

export function ThemedPanel({
  children,
  style,
  testID,
  variant = "default",
}: ThemedPanelProps) {
  return (
    <View testID={testID} style={[activeSkin.components.panel[variant].container, style]}>
      {children}
    </View>
  );
}
