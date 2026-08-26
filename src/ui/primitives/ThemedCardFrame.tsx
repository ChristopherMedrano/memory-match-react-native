import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import { activeSkin } from "../skins/activeSkin";

type CardFrameState = keyof typeof activeSkin.components.cardFrame;

type ThemedCardFrameProps = PropsWithChildren<{
  state?: CardFrameState;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}>;

export function ThemedCardFrame({
  children,
  state = "visible",
  style,
  testID,
}: ThemedCardFrameProps) {
  const frame = activeSkin.components.cardFrame[state];

  return (
    <View testID={testID} style={[frame.container, style]}>
      {children}
    </View>
  );
}
