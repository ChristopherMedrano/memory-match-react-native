import type { ReactNode } from "react";
import { useEffect, useId } from "react";
import type { ImageSourcePropType, StyleProp, ViewStyle } from "react-native";
import { Image, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import packageInfo from "../../package.json";
import { Friend } from "../ui/Friend";
import { usePresentationViewport } from "../ui/PresentationViewport";
import { ThemedButton } from "../ui/primitives/ThemedButton";
import { ThemedPanel } from "../ui/primitives/ThemedPanel";
import { colors, layout, radii, spacing, typography } from "../ui/theme";

const INK = "#41265E";
const cassieAvatar = require("../../assets/characters/cassie/avatar.webp") as ImageSourcePropType;
const benjiAvatar = require("../../assets/characters/benji/avatar.webp") as ImageSourcePropType;

type HomeScreenProps = {
  onPlay?: () => void;
  onGallery?: () => void;
};

type FloatingProps = {
  rotate: number;
  amplitude: number;
  duration: number;
  delay: number;
  position: StyleProp<ViewStyle>;
  children: ReactNode;
};

function Floating({ rotate, amplitude, duration, delay, position, children }: FloatingProps) {
  const offset = useSharedValue(0);

  useEffect(() => {
    offset.value = withDelay(
      delay,
      withRepeat(withTiming(amplitude, { duration, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
  }, [amplitude, delay, duration, offset]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }, { rotate: `${rotate}deg` }],
  }));

  return (
    <Animated.View pointerEvents="none" style={[styles.floating, position, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

function Avatar({ source, size }: { source: ImageSourcePropType; size: number }) {
  const gradId = `avatarGrad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <View style={[styles.avatar, { borderRadius: size / 2, height: size, width: size }]}>
      <Svg height="100%" style={StyleSheet.absoluteFill} width="100%">
        <Defs>
          <LinearGradient id={gradId} x1="0.2" x2="0.8" y1="0" y2="1">
            <Stop offset="0%" stopColor={colors.surfaceStrong} />
            <Stop offset="100%" stopColor={colors.secondary} />
          </LinearGradient>
        </Defs>
        <Rect fill={`url(#${gradId})`} height="100%" width="100%" />
      </Svg>
      <Image resizeMode="cover" source={source} style={styles.avatarImage} />
    </View>
  );
}

export function HomeScreen({ onPlay, onGallery }: HomeScreenProps) {
  const showVersionFooter = process.env.EXPO_PUBLIC_SHOW_VERSION_FOOTER === "true";
  const insets = useSafeAreaInsets();
  const { width, height } = usePresentationViewport();

  // Phones keep the hand-tuned mobile layout (scale 1). Tablets have far more
  // real estate, so the hero scales up to fill more of the screen instead of
  // floating tiny in the middle. Scale grows with the device's shortest side
  // and is clamped so it stays balanced from small tablets up to large iPads.
  const shortestSide = Math.min(width, height);
  const isTablet = shortestSide >= 600;
  const scale = isTablet ? Math.min(Math.max(shortestSide / 480, 1.35), 1.7) : 1;
  const s = (value: number) => Math.round(value * scale);

  // The Home header is hidden, so this screen owns its own safe-area handling.
  // Use symmetric vertical padding so the hero centers exactly on the physical
  // screen, while still keeping content clear of horizontal notches.
  const containerStyle = {
    paddingLeft: layout.screenPadding + insets.left,
    paddingRight: layout.screenPadding + insets.right,
  };

  // On tablets, cap and center the hero so the text and friends cluster stay
  // close together instead of stretching to opposite edges of a wide screen.
  const heroStyle = isTablet
    ? [styles.hero, { alignSelf: "center" as const, maxWidth: s(560), width: "100%" as const }]
    : styles.hero;

  const buttonStyle = {
    paddingHorizontal: s(spacing.large),
    paddingVertical: s(spacing.small),
  };
  const buttonLabelStyle = { fontSize: s(typography.button.fontSize ?? 18) };

  return (
    <View style={[styles.screen, containerStyle]} testID="HomeScreenSafeArea">
      <ThemedPanel testID="HomeHeroPanel" variant="hero" style={heroStyle}>
        <View style={[styles.heroRow, { gap: s(spacing.large) }]}>
          <View style={[styles.heroText, { gap: s(spacing.medium) }]}>
            <View
              style={[
                styles.eyebrowPill,
                { paddingHorizontal: s(spacing.medium), paddingVertical: s(spacing.xsmall) },
              ]}
              testID="HomeEyebrowPill"
            >
              <Text style={[styles.eyebrowSparkle, { fontSize: s(12) }]}>✦</Text>
              <Text style={[typography.caption, styles.eyebrowText, { fontSize: s(12) }]}>
                a cozy memory game
              </Text>
            </View>
            <Text style={[styles.title, { fontSize: s(36), lineHeight: s(34) }]}>
              {"Cassie & Benji's\nPlayhouse"}
            </Text>
            <Text style={[typography.body, styles.subtitle, { fontSize: s(typography.body.fontSize ?? 16) }]}>
              Welcome to our world of fun!
            </Text>
            <View style={[styles.buttonRow, { gap: s(spacing.medium) }]}>
              <ThemedButton
                label="Play"
                labelStyle={buttonLabelStyle}
                onPress={onPlay}
                style={buttonStyle}
                testID="PlayButton"
                variant="primary"
              />
              <ThemedButton
                label="Friends"
                labelStyle={buttonLabelStyle}
                onPress={onGallery}
                style={buttonStyle}
                testID="GalleryButton"
                variant="secondary"
              />
            </View>
          </View>

          <View
            pointerEvents="none"
            style={[styles.cluster, { height: s(216), width: s(200) }]}
            testID="HomeFloatingFriends"
          >
            <Floating
              amplitude={-13}
              delay={0}
              duration={2400}
              position={{ left: 0, top: 0 }}
              rotate={-4}
            >
              <Friend c1="#C3ABFF" c2="#9B7BFF" ears="round" size={s(74)} topper="cloud" />
            </Floating>
            <Floating
              amplitude={-9}
              delay={200}
              duration={3200}
              position={{ right: s(18), top: s(-4) }}
              rotate={3}
            >
              <Avatar size={s(86)} source={cassieAvatar} />
            </Floating>
            <Floating
              amplitude={-11}
              delay={400}
              duration={2900}
              position={{ right: s(12), top: s(92) }}
              rotate={6}
            >
              <Friend c1="#FF9ACD" c2="#FF5DA0" ears="cat" size={s(56)} topper="heart" />
            </Floating>
            <Floating
              amplitude={-9}
              delay={700}
              duration={3400}
              position={{ left: s(2), top: s(92) }}
              rotate={-3}
            >
              <Avatar size={s(86)} source={benjiAvatar} />
            </Floating>
            <Floating
              amplitude={-12}
              delay={900}
              duration={2600}
              position={{ bottom: 0, right: s(40) }}
              rotate={-8}
            >
              <Friend c1="#90ECB4" c2="#4FCF86" ears="cat" size={s(62)} topper="leaf" />
            </Floating>
          </View>
        </View>
        </ThemedPanel>
      {showVersionFooter ? (
        <Text
          style={[styles.footer, { bottom: layout.screenPadding + insets.bottom }]}
          testID="VersionFooter"
        >
          v{packageInfo.version}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "stretch",
    flex: 1,
    justifyContent: "center",
    paddingVertical: layout.screenPadding,
  },
  hero: {
    alignSelf: "stretch",
    backgroundColor: "transparent",
    borderWidth: 0,
  },
  heroRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.large,
  },
  heroText: {
    alignItems: "flex-start",
    flex: 1,
    gap: spacing.medium,
    justifyContent: "center",
  },
  eyebrowPill: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.surface,
    borderColor: colors.text,
    borderRadius: radii.pill,
    borderWidth: 2,
    flexDirection: "row",
    gap: spacing.xsmall,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.xsmall,
  },
  eyebrowSparkle: {
    color: "#FFB52E",
    fontSize: 12,
  },
  eyebrowText: {
    color: "#7B5FCB",
  },
  title: {
    ...typography.title,
    color: "#41265E",
    fontSize: 36,
    lineHeight: 34,
    marginVertical: spacing.small,
    textAlign: "left",
    textShadowColor: "rgba(255,127,182,0.5)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 1,
  },
  subtitle: {
    color: "#9B6A4E",
    fontFamily: "Nunito_800ExtraBold",
    marginBottom: spacing.small,
    textAlign: "left",
  },
  buttonRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.medium,
  },
  cluster: {
    flex: 0,
    height: 216,
    width: 200,
  },
  floating: {
    position: "absolute",
  },
  avatar: {
    borderColor: INK,
    borderWidth: 3,
    boxShadow: "0px 8px 12px rgba(65,38,94,0.22)",
    overflow: "hidden",
  },
  avatarImage: {
    height: "100%",
    width: "100%",
  },
  footer: {
    ...typography.caption,
    left: 0,
    position: "absolute",
    right: 0,
    textAlign: "center",
  },
});
