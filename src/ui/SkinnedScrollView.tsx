import { useEffect, useRef, useState } from "react";
import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Animated, Easing, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors, radii, spacing } from "./theme";

const INK = "#41265E";
const TRACK_WIDTH = 12;
const TRACK_INSET = spacing.small;
const MIN_THUMB = 48;
const AT_BOTTOM_SLOP = 8;

type SkinnedScrollViewProps = PropsWithChildren<{
  contentContainerStyle?: StyleProp<ViewStyle>;
  /** Copy shown in the "scroll for more" hint pill. */
  hintLabel?: string;
  testID?: string;
}>;

/**
 * Vertical ScrollView with an oversized, skin-tinted scrollbar and a bouncing
 * "more below" hint pill so young players can tell at a glance that the board
 * keeps going — the native indicator is too thin/subtle to read as an
 * invitation to scroll.
 */
export function SkinnedScrollView({
  children,
  contentContainerStyle,
  hintLabel = "More",
  testID,
}: SkinnedScrollViewProps) {
  const [viewport, setViewport] = useState(0);
  const [content, setContent] = useState(0);
  const [offset, setOffset] = useState(0);
  const bounce = useRef(new Animated.Value(0)).current;

  const maxScroll = Math.max(content - viewport, 0);
  const overflow = maxScroll > 1;
  const atBottom = offset >= maxScroll - AT_BOTTOM_SLOP;
  const showHint = overflow && !atBottom;

  const trackHeight = Math.max(viewport - TRACK_INSET * 2, 0);
  const thumbHeight = content > 0 ? Math.max(MIN_THUMB, trackHeight * (viewport / content)) : 0;
  const thumbTravel = Math.max(trackHeight - thumbHeight, 0);
  const thumbTop = maxScroll > 0 ? (offset / maxScroll) * thumbTravel : 0;

  useEffect(() => {
    if (!showHint) {
      bounce.stopAnimation();
      bounce.setValue(0);
      return undefined;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, {
          toValue: 1,
          duration: 520,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounce, {
          toValue: 0,
          duration: 520,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [bounce, showHint]);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        onContentSizeChange={(_, height) => setContent(height)}
        onLayout={(event) => setViewport(event.nativeEvent.layout.height)}
        onScroll={(event) => setOffset(event.nativeEvent.contentOffset.y)}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        testID={testID}
      >
        {children}
      </ScrollView>

      {overflow ? (
        <View pointerEvents="none" style={[styles.track, { height: trackHeight, top: TRACK_INSET }]}>
          <View style={[styles.thumb, { height: thumbHeight, transform: [{ translateY: thumbTop }] }]} />
        </View>
      ) : null}

      {showHint ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.hint,
            { transform: [{ translateY: bounce.interpolate({ inputRange: [0, 1], outputRange: [0, 8] }) }] },
          ]}
        >
          <View style={styles.hintPill}>
            <Text style={styles.hintText}>{hintLabel}</Text>
            <Svg height={16} viewBox="0 0 24 24" width={16}>
              <Path
                d="M6 9 L12 15 L18 9"
                fill="none"
                stroke={INK}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
              />
            </Svg>
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  track: {
    backgroundColor: "rgba(65, 38, 94, 0.12)",
    borderRadius: radii.pill,
    position: "absolute",
    right: 2,
    width: TRACK_WIDTH,
  },
  thumb: {
    backgroundColor: colors.primary,
    borderColor: "#C9347C",
    borderRadius: radii.pill,
    borderWidth: 2,
    width: TRACK_WIDTH,
  },
  hint: {
    alignItems: "center",
    bottom: spacing.small,
    left: 0,
    position: "absolute",
    right: 0,
  },
  hintPill: {
    alignItems: "center",
    backgroundColor: colors.warning,
    borderColor: INK,
    borderRadius: radii.pill,
    borderWidth: 2.5,
    boxShadow: "0px 4px 0px rgba(65,38,94,0.25)",
    flexDirection: "row",
    gap: spacing.xsmall,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  hintText: {
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontSize: 15,
    fontWeight: "800",
  },
});
