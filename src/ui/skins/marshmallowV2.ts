import type { Skin } from "./types";

const color = {
  background: "#FFF4FA",
  backgroundAccent: "#E9F7FF",
  surface: "#FFFFFF",
  surfaceStrong: "#FFE3F2",
  text: "#34213A",
  textMuted: "#6B5572",
  border: "#F4A8D0",
  primary: "#E94D9B",
  primaryText: "#FFFFFF",
  secondary: "#D9F1FF",
  secondaryText: "#2B4F70",
  success: "#78C45B",
  warning: "#FFD166",
  blocked: "#E4D9EA",
};

const spacing = {
  xsmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  screen: 16,
  gap: 16,
  panelWidth: 178,
};

const radii = {
  small: 6,
  medium: 8,
  card: 8,
  panel: 8,
  pill: 999,
};

const border = {
  thin: 1,
  medium: 2,
  strong: 3,
};

const typography = {
  title: {
    color: color.text,
    fontFamily: "Fredoka_700Bold",
    fontSize: 28,
    fontWeight: "800" as const,
    letterSpacing: 0,
  },
  heading: {
    color: color.text,
    fontFamily: "Fredoka_700Bold",
    fontSize: 22,
    fontWeight: "800" as const,
    letterSpacing: 0,
  },
  body: {
    color: color.text,
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    fontWeight: "500" as const,
    letterSpacing: 0,
  },
  button: {
    fontFamily: "Fredoka_700Bold",
    fontSize: 18,
    fontWeight: "800" as const,
    letterSpacing: 0,
    textAlign: "center" as const,
  },
  caption: {
    color: color.textMuted,
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 12,
    fontWeight: "700" as const,
    letterSpacing: 0,
  },
};

const touch = {
  minimum: 48,
  primary: 56,
};

const backgroundGradient = {
  center: { x: "22%", y: "18%" },
  radius: { x: "120%", y: "110%" },
  stops: [
    { color: "#FFF4E0", offset: "0%" },
    { color: "#FFE3F1", offset: "42%" },
    { color: "#ECDBFF", offset: "78%" },
    { color: "#DCC9FF", offset: "100%" },
  ],
  type: "radial" as const,
};

export const marshmallowV2Skin: Skin = {
  id: "marshmallow_v2",
  name: "Marshmallow v2",
  tokens: {
    backgroundGradient,
    color,
    spacing,
    radii,
    border,
    typography,
    touch,
  },
  components: {
    button: {
      primary: {
        container: {
          alignItems: "center",
          backgroundColor: color.primary,
          borderColor: "#C9347C",
          borderRadius: radii.pill,
          borderWidth: border.medium,
          boxShadow: "0px 8px 0px #C9347C, 0px 12px 20px rgba(201,65,138,0.35)",
          justifyContent: "center",
          minHeight: touch.primary,
          minWidth: 180,
          paddingHorizontal: spacing.large,
          paddingVertical: spacing.small,
        },
        label: {
          ...typography.button,
          color: color.primaryText,
          textShadowColor: "rgba(150,30,90,0.4)",
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 3,
        },
      },
      secondary: {
        container: {
          alignItems: "center",
          backgroundColor: color.surface,
          borderColor: color.text,
          borderRadius: radii.pill,
          borderWidth: border.strong,
          boxShadow: "0px 8px 0px #B79CFF",
          justifyContent: "center",
          minHeight: touch.primary,
          minWidth: 180,
          paddingHorizontal: spacing.large,
          paddingVertical: spacing.small,
        },
        label: {
          ...typography.button,
          color: color.text,
        },
      },
      compact: {
        container: {
          alignItems: "center",
          backgroundColor: color.surfaceStrong,
          borderColor: color.border,
          borderRadius: radii.pill,
          borderWidth: border.thin,
          justifyContent: "center",
          minHeight: touch.minimum,
          paddingHorizontal: spacing.medium,
          paddingVertical: spacing.xsmall,
        },
        label: {
          ...typography.button,
          color: color.text,
          fontSize: 16,
        },
      },
    },
    panel: {
      default: {
        container: {
          backgroundColor: color.surface,
          borderColor: color.border,
          borderRadius: radii.panel,
          borderWidth: border.medium,
          padding: spacing.medium,
        },
      },
      hero: {
        container: {
          backgroundColor: color.surfaceStrong,
          borderColor: color.border,
          borderRadius: radii.panel,
          borderWidth: border.strong,
          padding: spacing.large,
        },
      },
    },
    cardFrame: {
      faceDown: {
        container: {
          backgroundColor: color.secondary,
          borderColor: "#5EA6D5",
          borderRadius: radii.card,
          borderWidth: border.strong,
        },
        labelOverlay: {
          backgroundColor: "rgba(255, 255, 255, 0.88)",
        },
        label: {
          color: color.text,
          fontWeight: "800",
        },
      },
      visible: {
        container: {
          backgroundColor: "#FFF6BD",
          borderColor: color.warning,
          borderRadius: radii.card,
          borderWidth: border.strong,
        },
        labelOverlay: {
          backgroundColor: "rgba(255, 255, 255, 0.9)",
        },
        label: {
          color: color.text,
          fontWeight: "800",
        },
      },
      selected: {
        container: {
          backgroundColor: "#FFF9FD",
          borderColor: color.primary,
          borderRadius: radii.card,
          borderWidth: border.strong,
        },
      },
      matched: {
        container: {
          backgroundColor: "#E3F8D8",
          borderColor: color.success,
          borderRadius: radii.card,
          borderWidth: border.strong,
        },
        labelOverlay: {
          backgroundColor: "rgba(255, 255, 255, 0.92)",
        },
        label: {
          color: color.text,
          fontWeight: "800",
        },
      },
    },
    fallback: {
      loading: {
        container: {
          alignItems: "center",
          backgroundColor: color.surface,
          borderColor: color.border,
          borderRadius: radii.panel,
          borderWidth: border.medium,
          gap: spacing.small,
          padding: spacing.large,
        },
        title: typography.heading,
        message: typography.body,
      },
      blocked: {
        container: {
          alignItems: "center",
          backgroundColor: color.blocked,
          borderColor: "#BCA9C6",
          borderRadius: radii.panel,
          borderWidth: border.medium,
          gap: spacing.small,
          padding: spacing.large,
        },
        title: typography.heading,
        message: typography.body,
      },
      empty: {
        container: {
          alignItems: "center",
          backgroundColor: color.surface,
          borderColor: color.border,
          borderRadius: radii.panel,
          borderWidth: border.medium,
          gap: spacing.small,
          padding: spacing.large,
        },
        title: typography.heading,
        message: typography.body,
      },
      win: {
        container: {
          alignItems: "center",
          backgroundColor: "#E3F8D8",
          borderColor: color.success,
          borderRadius: radii.panel,
          borderWidth: border.strong,
          gap: spacing.small,
          padding: spacing.medium,
        },
        title: typography.heading,
        message: typography.body,
      },
    },
  },
  states: {
    selected: {
      container: {
        borderColor: color.primary,
        borderWidth: border.strong,
      },
    },
    disabled: {
      container: {
        opacity: 0.55,
      },
    },
    matched: {
      container: {
        backgroundColor: "#E3F8D8",
        borderColor: color.success,
      },
      label: {
        color: color.text,
        fontWeight: "800",
      },
    },
    mismatched: {
      container: {
        backgroundColor: "#FFE4D6",
        borderColor: "#F07B54",
      },
    },
    blocked: {
      container: {
        backgroundColor: color.blocked,
      },
    },
    loading: {
      container: {
        backgroundColor: color.surface,
      },
    },
    win: {
      container: {
        backgroundColor: "#E3F8D8",
        borderColor: color.success,
      },
      label: {
        color: color.text,
        fontWeight: "800",
      },
    },
  },
  assets: {},
};
