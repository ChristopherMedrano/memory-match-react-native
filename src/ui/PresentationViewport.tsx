import { createContext, useContext } from "react";
import { useWindowDimensions } from "react-native";

type PresentationViewport = {
  height: number;
  width: number;
};

const PresentationViewportContext = createContext<PresentationViewport | null>(null);

export const PresentationViewportProvider = PresentationViewportContext.Provider;

/**
 * The normal app uses the physical window. Desktop web supplies the tablet
 * viewport so screen-level responsive decisions match the visible canvas.
 */
export function usePresentationViewport() {
  const presentationViewport = useContext(PresentationViewportContext);
  const windowViewport = useWindowDimensions();

  return presentationViewport ?? windowViewport;
}
