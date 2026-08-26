/* eslint-disable @typescript-eslint/no-require-imports */
import "@testing-library/jest-native/extend-expect";
import "react-native-gesture-handler/jestSetup";

jest.mock("react-native-reanimated", () => require("react-native-reanimated/mock"));

jest.mock("react-native-safe-area-context", () => {
  const React = require("react");
  const { View } = require("react-native");
  let insets = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 320, height: 180 };

  return {
    __setSafeAreaInsets: (nextInsets: typeof insets) => {
      insets = nextInsets;
    },
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
      React.createElement(View, null, children),
    SafeAreaView: ({ children }: { children: React.ReactNode }) =>
      React.createElement(View, null, children),
    SafeAreaInsetsContext: React.createContext(insets),
    SafeAreaFrameContext: React.createContext(frame),
    initialWindowMetrics: { frame, insets },
    useSafeAreaInsets: () => insets,
    useSafeAreaFrame: () => frame,
  };
});

jest.mock("react-native-svg", () => {
  const React = require("react");
  const { View } = require("react-native");
  const Svg = ({ children, ...props }: { children?: React.ReactNode }) =>
    React.createElement(View, props, children);
  const SvgElement = ({ children, ...props }: { children?: React.ReactNode }) =>
    React.createElement(View, props, children);

  return {
    __esModule: true,
    default: Svg,
    Circle: SvgElement,
    Defs: SvgElement,
    Ellipse: SvgElement,
    G: SvgElement,
    LinearGradient: SvgElement,
    Path: SvgElement,
    RadialGradient: SvgElement,
    Rect: SvgElement,
    Stop: SvgElement,
  };
});

jest.mock("expo-font", () => {
  let loaded = true;

  return {
    __setFontsLoaded: (nextLoaded: boolean) => {
      loaded = nextLoaded;
    },
    useFonts: jest.fn(() => [loaded, null]),
  };
});

jest.mock("expo-splash-screen", () => ({
  hideAsync: jest.fn(async () => undefined),
  preventAutoHideAsync: jest.fn(async () => undefined),
}));

jest.mock("expo-av", () => ({
  Audio: {
    Sound: {
      createAsync: jest.fn(async () => ({
        sound: {
          playAsync: jest.fn(async () => undefined),
          unloadAsync: jest.fn(async () => undefined),
        },
      })),
    },
  },
}));
