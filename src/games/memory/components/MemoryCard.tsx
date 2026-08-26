import { useEffect } from "react";
import { Image, Pressable, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { activeSkin } from "../../../ui/skins/activeSkin";
import type { MemoryCard as MemoryCardModel } from "../types";

const INK = "#41265E";
const FLIP_DURATION = 240;
// Brief pause before a card flips back down so an evicted card lingers a moment
// instead of turning at the same instant the newly tapped card flips up.
const FLIP_BACK_DELAY = 110;
// How far the card tilts left/right (degrees) when it's part of a wrong pair.
const SHAKE_ANGLE = 4;
// Overshoot scale for the celebratory pop when a pair matches.
const MATCH_POP_SCALE = 1.16;
// Warm gold glow + star that mark a pair as matched (see marshmallow v2 art).
const MATCHED_SHADOW = "0px 8px 20px rgba(245, 196, 81, 0.6)";

const matchedStarStyle = {
  alignItems: "center",
  backgroundColor: "#FFD166",
  borderColor: INK,
  borderRadius: 999,
  borderWidth: 2.5,
  boxShadow: "0px 3px 6px rgba(65, 38, 94, 0.28)",
  height: 30,
  justifyContent: "center",
  position: "absolute",
  right: -8,
  top: -8,
  width: 30,
} as const;

function MatchedStar() {
  return (
    <Animated.View
      entering={ZoomIn.springify().damping(11).stiffness(160)}
      pointerEvents="none"
      style={matchedStarStyle}
      testID="MatchedStar"
    >
      <Svg height={15} viewBox="0 0 24 24" width={15}>
        <Path
          d="M12 2.6 L14.9 8.5 L21.4 9.45 L16.7 14.02 L17.81 20.5 L12 17.44 L6.19 20.5 L7.3 14.02 L2.6 9.45 L9.1 8.5 Z"
          fill={INK}
        />
      </Svg>
    </Animated.View>
  );
}

type MemoryCardProps = {
  backAsset: unknown;
  card: MemoryCardModel;
  frontAsset: unknown;
  label: string;
  disabled?: boolean;
  /** True while this card is part of a wrong pair waiting to flip back. */
  isMismatched?: boolean;
  onPress: (cardId: string) => void;
};

export function MemoryCard({
  backAsset,
  card,
  disabled = false,
  frontAsset,
  isMismatched = false,
  label,
  onPress,
}: MemoryCardProps) {
  const isVisible = card.isFaceUp || card.isMatched;
  const shake = useSharedValue(0);
  const matchScale = useSharedValue(1);
  const wrapperStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${shake.value}deg` }, { scale: matchScale.value }],
  }));
  const flipProgress = useSharedValue(isVisible ? 1 : 0);
  const backFlipStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);

    return {
      transform: [{ perspective: 800 }, { rotateY: `${rotateY}deg` }],
    };
  });
  const frontFlipStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [-180, 0]);

    return {
      transform: [{ perspective: 800 }, { rotateY: `${rotateY}deg` }],
    };
  });
  const frameState = card.isMatched ? "matched" : isVisible ? "visible" : "faceDown";
  const frame = activeSkin.components.cardFrame[frameState];

  useEffect(() => {
    const flip = withTiming(isVisible ? 1 : 0, { duration: FLIP_DURATION });
    flipProgress.value = isVisible ? flip : withDelay(FLIP_BACK_DELAY, flip);
  }, [flipProgress, isVisible]);

  useEffect(() => {
    if (!isMismatched) {
      shake.value = 0;
      return;
    }

    // A soft left-right tilt to say "nope" before the pair flips back.
    shake.value = withSequence(
      withTiming(-SHAKE_ANGLE, { duration: 60 }),
      withRepeat(withTiming(SHAKE_ANGLE, { duration: 100 }), 4, true),
      withTiming(0, { duration: 60 }),
    );
  }, [isMismatched, shake]);

  useEffect(() => {
    if (!card.isMatched) {
      return;
    }

    // Celebratory pop: grow past full size, then spring back down to settle.
    matchScale.value = withSequence(
      withTiming(MATCH_POP_SCALE, { duration: 150 }),
      withSpring(1, { damping: 7, stiffness: 170 }),
    );
  }, [card.isMatched, matchScale]);

  const renderFace = ({
    imageAsset,
    imageTestID,
    text,
  }: {
    imageAsset: unknown;
    imageTestID?: string;
    text?: string;
  }) => (
    <>
      <Image
        accessibilityIgnoresInvertColors
        resizeMode="cover"
        source={imageAsset as never}
        style={{ height: "100%", width: "100%" }}
        testID={imageTestID}
      />
      {text ? (
        <View
          style={{
            alignItems: "center",
            backgroundColor: frame.labelOverlay?.backgroundColor ?? "rgba(255, 255, 255, 0.88)",
            bottom: 0,
            left: 0,
            paddingHorizontal: 4,
            paddingVertical: 2,
            position: "absolute",
            right: 0,
          }}
        >
          <Text style={[frame.label, { fontSize: 12, textAlign: "center" }]}>{text}</Text>
        </View>
      ) : null}
    </>
  );

  return (
    <Animated.View style={[{ position: "relative" }, wrapperStyle]}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => onPress(card.cardId)}
        testID={`Card_${card.cardId}`}
        style={{
          alignItems: "center",
          aspectRatio: 1,
          ...frame.container,
          ...(card.isMatched ? { boxShadow: MATCHED_SHADOW } : null),
          justifyContent: "center",
          minHeight: 72,
          minWidth: 72,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{ height: "100%", position: "relative", width: "100%" }}
          testID={`CardFlip_${card.cardId}`}
        >
          <Animated.View
            importantForAccessibility={isVisible ? "no-hide-descendants" : "auto"}
            style={[
              {
                backfaceVisibility: "hidden",
                height: "100%",
                position: "absolute",
                width: "100%",
              },
              backFlipStyle,
            ]}
          >
            {renderFace({
              imageAsset: backAsset,
              imageTestID: isVisible ? undefined : `CardImage_${card.cardId}`,
            })}
          </Animated.View>
          <Animated.View
            importantForAccessibility={isVisible ? "auto" : "no-hide-descendants"}
            style={[
              {
                backfaceVisibility: "hidden",
                height: "100%",
                position: "absolute",
                width: "100%",
              },
              frontFlipStyle,
            ]}
          >
            {renderFace({
              imageAsset: frontAsset,
              imageTestID: isVisible ? `CardImage_${card.cardId}` : undefined,
              text: label,
            })}
          </Animated.View>
        </Animated.View>
      </Pressable>
      {card.isMatched ? <MatchedStar /> : null}
    </Animated.View>
  );
}
