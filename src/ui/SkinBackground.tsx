import type { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { colors, skin } from "./theme";

type SkinBackgroundProps = PropsWithChildren<{
  testID?: string;
}>;

export function SkinBackground({ children, testID = "AppSkinBackgroundGradient" }: SkinBackgroundProps) {
  const gradient = skin.tokens.backgroundGradient;

  return (
    <View style={styles.root}>
      <Svg
        height="100%"
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
        testID={testID}
        width="100%"
      >
        <Defs>
          <RadialGradient
            cx={gradient.center.x}
            cy={gradient.center.y}
            id="skinBackgroundGradient"
            rx={gradient.radius.x}
            ry={gradient.radius.y}
          >
            {gradient.stops.map((stop) => (
              <Stop key={`${stop.offset}-${stop.color}`} offset={stop.offset} stopColor={stop.color} />
            ))}
          </RadialGradient>
        </Defs>
        <Rect fill="url(#skinBackgroundGradient)" height="100%" width="100%" x="0" y="0" />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.background,
    flex: 1,
    overflow: "hidden",
  },
});
