import { render, screen } from "@testing-library/react-native";

import { loadContent } from "../../content/loadContent";
import { useLoadedContent } from "../../content/contentStore";
import { DeckSelectScreen } from "../DeckSelectScreen";

jest.mock("../../content/contentStore", () => {
  const actual = jest.requireActual("../../content/contentStore");
  return {
    ...actual,
    useLoadedContent: jest.fn(),
  };
});

const mockUseLoadedContent = useLoadedContent as jest.Mock;

describe("DeckSelectScreen", () => {
  beforeEach(() => {
    mockUseLoadedContent.mockReturnValue({ status: "ready", content: loadContent() });
  });

  it("shows a non-crashing fallback when bundled content cannot load", () => {
    mockUseLoadedContent.mockReturnValueOnce({ status: "error" });

    render(<DeckSelectScreen />);

    expect(screen.getByTestId("DeckSelectScreenFallbackSafeArea")).toBeTruthy();
    expect(screen.getByText("Try again soon")).toBeTruthy();
    expect(screen.getByText("Content is not ready right now.")).toBeTruthy();
  });
});
