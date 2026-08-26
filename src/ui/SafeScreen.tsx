import type { PropsWithChildren, ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { layout } from "./theme";

type SafeScreenProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  header?: ReactNode;
  testID?: string;
}>;

export function SafeScreen({ children, header, style, testID }: SafeScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      style={{
        backgroundColor: "transparent",
        flex: 1,
        paddingTop: layout.screenPadding + insets.top,
        paddingRight: layout.screenPadding + insets.right,
        paddingBottom: layout.screenPadding + insets.bottom,
        paddingLeft: layout.screenPadding + insets.left,
      }}
    >
      {header}
      <View style={[{ flex: 1 }, style]}>{children}</View>
    </View>
  );
}
