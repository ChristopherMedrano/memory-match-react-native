import { useId } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from "react-native-svg";

/**
 * Marshmallow v2 "Friend" character — the cozy creatures from the skin design
 * packet (`game-design/reference-assets/skins/marshmellow/Friend.dc.html`).
 * Rendered as SVG so the gradients, arcs, and rounded ears survive on native.
 */

const INK = "#41265E";

export type FriendEars = "cat" | "round" | "fox";
export type FriendTopper = "heart" | "bubble" | "cloud" | "note" | "leaf" | "star";

export type FriendProps = {
  c1: string;
  c2: string;
  ears?: FriendEars;
  topper?: FriendTopper;
  size?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function Friend({
  c1,
  c2,
  ears = "cat",
  topper = "heart",
  size = 96,
  style,
  testID,
}: FriendProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `friendGrad-${rawId}`;
  const shadeId = `friendShade-${rawId}`;
  const grad = `url(#${gradId})`;

  return (
    <View style={[{ width: size, height: size }, style]} testID={testID}>
      <Svg height="100%" viewBox="0 0 100 100" width="100%">
        <Defs>
          <LinearGradient id={gradId} x1="0.7" x2="0.3" y1="0" y2="1">
            <Stop offset="0%" stopColor={c1} />
            <Stop offset="100%" stopColor={c2} />
          </LinearGradient>
          <RadialGradient cx="50%" cy="50%" id={shadeId} r="50%">
            <Stop offset="0%" stopColor={INK} stopOpacity="0.2" />
            <Stop offset="70%" stopColor={INK} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* soft drop shadow beneath the body */}
        <Ellipse cx="50" cy="67" fill={INK} opacity="0.16" rx="34.5" ry="33" />

        <Ears type={ears} grad={grad} />

        {/* head */}
        <Ellipse cx="50" cy="63" fill={grad} rx="35" ry="33" stroke={INK} strokeWidth="3" />
        <Ellipse cx="33" cy="46" fill="#FFFFFF" opacity="0.35" rx="15" ry="11" />
        {/* inner chin shading for volume */}
        <Ellipse cx="50" cy="84" fill={`url(#${shadeId})`} rx="22" ry="10" />

        {/* eyes */}
        <Ellipse cx="37" cy="57" fill={INK} rx="5.5" ry="8" />
        <Circle cx="35.4" cy="53.6" fill="#FFFFFF" r="2.2" />
        <Ellipse cx="63" cy="57" fill={INK} rx="5.5" ry="8" />
        <Circle cx="61.4" cy="53.6" fill="#FFFFFF" r="2.2" />

        {/* cheeks */}
        <Ellipse cx="29.7" cy="67" fill="#FF7FB6" opacity="0.55" rx="6.3" ry="3.6" />
        <Ellipse cx="70.3" cy="67" fill="#FF7FB6" opacity="0.55" rx="6.3" ry="3.6" />

        {/* smile */}
        <Path
          d="M 43 67 Q 50 75 57 67"
          fill="none"
          stroke={INK}
          strokeLinecap="round"
          strokeWidth="3"
        />

        <Topper type={topper} grad={grad} />
      </Svg>
    </View>
  );
}

function Ears({ type, grad }: { type: FriendEars; grad: string }) {
  if (type === "round") {
    return (
      <G>
        <Circle cx="29" cy="35" fill={grad} r="13" stroke={INK} strokeWidth="3" />
        <Circle cx="71" cy="35" fill={grad} r="13" stroke={INK} strokeWidth="3" />
      </G>
    );
  }

  if (type === "fox") {
    return (
      <G>
        <Path
          d="M 20 48 Q 24 18 31 16 Q 36 22 40 44 Q 30 42 20 48 Z"
          fill={grad}
          stroke={INK}
          strokeLinejoin="round"
          strokeWidth="3"
        />
        <Path
          d="M 80 48 Q 76 18 69 16 Q 64 22 60 44 Q 70 42 80 48 Z"
          fill={grad}
          stroke={INK}
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </G>
    );
  }

  return (
    <G>
      <Path
        d="M 18 47 Q 22 23 28 20 Q 35 24 41 43 Q 30 39 18 47 Z"
        fill={grad}
        stroke={INK}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <Path
        d="M 82 47 Q 78 23 72 20 Q 65 24 59 43 Q 70 39 82 47 Z"
        fill={grad}
        stroke={INK}
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </G>
  );
}

function Topper({ type, grad }: { type: FriendTopper; grad: string }) {
  switch (type) {
    case "heart":
      return (
        <Path
          d="M 50 24 C 41 16 36 10 41 6 C 45 3 49 6 50 9 C 51 6 55 3 59 6 C 64 10 59 16 50 24 Z"
          fill="#FF5DA0"
          stroke={INK}
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      );
    case "cloud":
      return (
        <Path
          d="M 38 23 C 31 23 30 14 37 13 C 38 7 48 6 51 11 C 55 7 64 9 63 16 C 69 17 68 23 62 23 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      );
    case "leaf":
      return (
        <G>
          <Path
            d="M 44 24 C 40 16 42 6 52 4 C 56 12 54 22 44 24 Z"
            fill="#4FCF86"
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <Path d="M 50 8 L 46 21" fill="none" stroke="#2E8E5C" strokeWidth="2" />
        </G>
      );
    case "bubble":
      return (
        <G>
          <Circle cx="50" cy="13" fill="#EAFCFB" r="8" stroke={INK} strokeWidth="2.5" />
          <Circle cx="46" cy="10" fill="#FFFFFF" r="2" />
        </G>
      );
    case "note":
      return (
        <G>
          <Ellipse cx="44" cy="22" fill={INK} rx="5" ry="4.2" />
          <Path d="M 49 22 L 49 7" fill="none" stroke={INK} strokeLinecap="round" strokeWidth="3.5" />
          <Path d="M 49 7 Q 58 8 57 14" fill="none" stroke={INK} strokeLinecap="round" strokeWidth="3.5" />
        </G>
      );
    case "star":
      return (
        <Path
          d="M 50 4 L 53 12 L 62 12 L 55 17 L 57 25 L 50 20 L 43 25 L 45 17 L 38 12 L 47 12 Z"
          fill="#FFD86B"
          stroke={INK}
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      );
    default:
      return null;
  }
}
