import type { ImageStyle, TextStyle, ViewStyle } from "react-native";

export type SkinId = "marshmallow_v2";

export type SkinBackgroundGradient = {
  center: {
    x: string;
    y: string;
  };
  radius: {
    x: string;
    y: string;
  };
  stops: {
    color: string;
    offset: string;
  }[];
  type: "radial";
};

export type SkinTokens = {
  backgroundGradient: SkinBackgroundGradient;
  color: {
    background: string;
    backgroundAccent: string;
    surface: string;
    surfaceStrong: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    primaryText: string;
    secondary: string;
    secondaryText: string;
    success: string;
    warning: string;
    blocked: string;
  };
  spacing: {
    xsmall: number;
    small: number;
    medium: number;
    large: number;
    screen: number;
    gap: number;
    panelWidth: number;
  };
  radii: {
    small: number;
    medium: number;
    card: number;
    panel: number;
    pill: number;
  };
  border: {
    thin: number;
    medium: number;
    strong: number;
  };
  typography: {
    title: TextStyle;
    heading: TextStyle;
    body: TextStyle;
    button: TextStyle;
    caption: TextStyle;
  };
  touch: {
    minimum: number;
    primary: number;
  };
};

export type SkinStateStyle = {
  container?: ViewStyle;
  label?: TextStyle;
  image?: ImageStyle;
};

export type SkinButtonVariant = {
  container: ViewStyle;
  label: TextStyle;
};

export type SkinPanelVariant = {
  container: ViewStyle;
};

export type SkinCardFrameVariant = {
  container: ViewStyle;
  image?: ImageStyle;
  labelOverlay?: ViewStyle;
  label?: TextStyle;
};

export type SkinFallbackVariant = {
  container: ViewStyle;
  title: TextStyle;
  message: TextStyle;
};

export type SkinComponents = {
  button: {
    primary: SkinButtonVariant;
    secondary: SkinButtonVariant;
    compact: SkinButtonVariant;
  };
  panel: {
    default: SkinPanelVariant;
    hero: SkinPanelVariant;
  };
  cardFrame: {
    faceDown: SkinCardFrameVariant;
    visible: SkinCardFrameVariant;
    selected: SkinCardFrameVariant;
    matched: SkinCardFrameVariant;
  };
  fallback: {
    loading: SkinFallbackVariant;
    blocked: SkinFallbackVariant;
    empty: SkinFallbackVariant;
    win: SkinFallbackVariant;
  };
};

export type SkinVisualAssets = {
  cardBack?: string;
  backgroundMotif?: string;
};

export type Skin = {
  id: SkinId;
  name: string;
  tokens: SkinTokens;
  components: SkinComponents;
  states: {
    selected: SkinStateStyle;
    disabled: SkinStateStyle;
    matched: SkinStateStyle;
    mismatched: SkinStateStyle;
    blocked: SkinStateStyle;
    loading: SkinStateStyle;
    win: SkinStateStyle;
  };
  assets: SkinVisualAssets;
};
