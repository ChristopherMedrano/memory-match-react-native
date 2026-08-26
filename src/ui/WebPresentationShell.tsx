import type { PropsWithChildren } from "react";

/**
 * Native keeps the app's existing edge-to-edge presentation. The web-specific
 * implementation is selected only by react-native-web.
 */
export function WebPresentationShell({ children }: PropsWithChildren) {
  return children;
}
