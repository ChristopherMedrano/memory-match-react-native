import type { StyleProp, ViewStyle } from "react-native";
import { Text, View } from "react-native";
import { activeSkin } from "../skins/activeSkin";

type FallbackState = keyof typeof activeSkin.components.fallback;

type ThemedFallbackProps = {
  message: string;
  state?: FallbackState;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  title: string;
};

export function ThemedFallback({
  message,
  state = "blocked",
  style,
  testID,
  title,
}: ThemedFallbackProps) {
  const fallback = activeSkin.components.fallback[state];

  return (
    <View testID={testID} style={[fallback.container, style]}>
      <Text style={fallback.title}>{title}</Text>
      <Text selectable style={fallback.message}>
        {message}
      </Text>
    </View>
  );
}
