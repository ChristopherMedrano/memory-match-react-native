import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import type { Character } from "../games/memory/types";
import { colors, spacing } from "../ui/theme";

const INK = "#41265E";

type CharacterCardProps = {
  character: Character;
  heroAsset: unknown;
  isSelected?: boolean;
  onPress?: (characterId: string) => void;
};

/**
 * Friend Album entry: a white rectangular card with the character art in a
 * rounded tile on the left and the name + a short subtitle on the right. The
 * art is contained (never cropped) inside its tile.
 */
export function CharacterCard({
  character,
  heroAsset,
  isSelected = false,
  onPress,
}: CharacterCardProps) {
  const tag = character.tags[0];
  const subtitle = tag ? tag.charAt(0).toUpperCase() + tag.slice(1) : null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={() => onPress?.(character.id)}
      testID={`Character_${character.id}`}
      style={({ pressed }) => [
        styles.card,
        isSelected ? styles.cardSelected : null,
        pressed ? styles.cardPressed : null,
      ]}
    >
      <Svg
        height="100%"
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
        testID={`CharacterCardGradient_${character.id}`}
        width="100%"
      >
        <Defs>
          <LinearGradient id={`characterCardGradient-${character.id}`} x1="0" x2="1" y1="0" y2="1">
            <Stop offset="0%" stopColor="#F6FDFF" />
            <Stop offset="58%" stopColor="#E8F8FF" />
            <Stop offset="100%" stopColor="#DDF2FF" />
          </LinearGradient>
        </Defs>
        <Rect
          fill={`url(#characterCardGradient-${character.id})`}
          height="100%"
          rx={18}
          ry={18}
          width="100%"
        />
      </Svg>
      <View style={styles.cardContent} testID={`CharacterCardContent_${character.id}`}>
        <View style={styles.thumb}>
          <Image
            accessibilityIgnoresInvertColors
            resizeMode="contain"
            source={heroAsset as never}
            testID={`CharacterThumb_${character.id}`}
            style={styles.thumbImage}
          />
        </View>
        <View style={styles.text}>
          <Text numberOfLines={1} style={styles.name}>
            {character.displayName}
          </Text>
          {subtitle ? (
            <Text numberOfLines={1} style={styles.subtitle}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: INK,
    borderRadius: 18,
    borderWidth: 3,
    boxShadow: "0px 6px 14px rgba(65, 38, 94, 0.12)",
    flexBasis: "31%",
    flexGrow: 1,
    minWidth: 180,
    overflow: "hidden",
    padding: 0,
  },
  cardContent: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.small,
    padding: spacing.small,
  },
  cardSelected: {
    backgroundColor: "#D7EFF3",
    borderColor: "#2D1D49",
    boxShadow: "0px 8px 18px rgba(57, 194, 208, 0.40)",
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  thumb: {
    alignItems: "center",
    backgroundColor: "#F6F1FB",
    borderRadius: 14,
    height: 60,
    justifyContent: "center",
    overflow: "hidden",
    width: 60,
  },
  thumbImage: {
    height: "100%",
    width: "100%",
  },
  text: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: INK,
    fontFamily: "Fredoka_700Bold",
    fontSize: 17,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.textMuted,
    fontFamily: "Nunito_700Bold",
    fontSize: 13,
  },
});
