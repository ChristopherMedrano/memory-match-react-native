import type { PropsWithChildren } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import { colors } from "./theme";
import { PresentationViewportProvider } from "./PresentationViewport";

const DESKTOP_MIN_WIDTH = 1180;
const DESKTOP_MIN_HEIGHT = 700;
const FRAME_RATIO = 16 / 10;
const FRAME_MAX_WIDTH = 1120;
const FRAME_MAX_HEIGHT = 700;
const HORIZONTAL_BREATHING_ROOM = 144;
const VERTICAL_BREATHING_ROOM = 96;
const FRAME_INSET = 34;

function getFrameSize(viewportWidth: number, viewportHeight: number) {
  const availableWidth = Math.min(FRAME_MAX_WIDTH, viewportWidth - HORIZONTAL_BREATHING_ROOM);
  const availableHeight = Math.min(FRAME_MAX_HEIGHT, viewportHeight - VERTICAL_BREATHING_ROOM);
  const width = Math.min(availableWidth, availableHeight * FRAME_RATIO);

  return { height: Math.round(width / FRAME_RATIO), width: Math.round(width) };
}

/**
 * Gives desktop web a contained, landscape-tablet presentation without
 * changing the application's layout viewport. Smaller web viewports and
 * native platforms continue to render the normal full-viewport app.
 */
export function WebPresentationShell({ children }: PropsWithChildren) {
  const { height, width } = useWindowDimensions();
  const isDesktop = width >= DESKTOP_MIN_WIDTH && height >= DESKTOP_MIN_HEIGHT;

  if (!isDesktop) {
    return children;
  }

  const frameSize = getFrameSize(width, height);
  const viewport = {
    height: frameSize.height - FRAME_INSET,
    width: frameSize.width - FRAME_INSET,
  };

  return (
    <View style={styles.backdrop} testID="DesktopTabletPresentation">
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={[styles.orb, styles.orbOne]}
      />
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={[styles.orb, styles.orbTwo]}
      />
      <View style={[styles.frame, frameSize]} testID="DesktopTabletFrame">
        <View style={styles.screen}>
          <PresentationViewportProvider value={viewport}>{children}</PresentationViewportProvider>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: "center",
    backgroundColor: "#EEE8FF",
    flex: 1,
    justifyContent: "center",
    overflow: "hidden",
  },
  frame: {
    backgroundColor: "#FFF9FD",
    borderColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 38,
    borderWidth: 12,
    boxShadow: "0px 28px 70px rgba(80, 56, 121, 0.30), 0px 8px 18px rgba(80, 56, 121, 0.18)",
    overflow: "hidden",
    padding: 5,
  },
  orb: {
    backgroundColor: colors.surfaceStrong,
    borderRadius: 999,
    opacity: 0.72,
    position: "absolute",
  },
  orbOne: {
    height: 420,
    left: -130,
    top: -210,
    width: 420,
  },
  orbTwo: {
    backgroundColor: colors.secondary,
    bottom: -250,
    height: 520,
    right: -170,
    width: 520,
  },
  screen: {
    borderRadius: 20,
    flex: 1,
    overflow: "hidden",
  },
});
