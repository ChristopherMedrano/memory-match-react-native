import { useMemo } from "react";
import { loadContent } from "./loadContent";
import type { LoadedContent } from "./loadContent";

export type ContentLoadState =
  | {
      status: "ready";
      content: LoadedContent;
    }
  | {
      status: "error";
      error: unknown;
    };

export const getLoadedContent = (): ContentLoadState => {
  try {
    return { status: "ready", content: loadContent() };
  } catch (error) {
    return { status: "error", error };
  }
};

export const useLoadedContent = () => useMemo(() => getLoadedContent(), []);
