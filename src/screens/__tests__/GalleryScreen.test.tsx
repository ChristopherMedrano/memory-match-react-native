import { fireEvent, render, screen } from "@testing-library/react-native";

import { heroImages } from "../../content/assetManifest";
import { loadContent } from "../../content/loadContent";
import { useLoadedContent } from "../../content/contentStore";
import { GalleryScreen } from "../GalleryScreen";

jest.mock("../../content/contentStore", () => {
  const actual = jest.requireActual("../../content/contentStore");
  return {
    ...actual,
    useLoadedContent: jest.fn(),
  };
});

const mockUseLoadedContent = useLoadedContent as jest.Mock;
const loadedContent = loadContent();

describe("GalleryScreen", () => {
  beforeEach(() => {
    mockUseLoadedContent.mockReturnValue({ status: "ready", content: loadedContent });
  });

  it("renders character tiles and the first character preview", () => {
    render(<GalleryScreen />);

    expect(screen.getByTestId("Character_baby_box")).toBeTruthy();
    expect(screen.getByTestId("Character_pandy")).toBeTruthy();
    expect(screen.getByTestId("CharacterThumb_baby_box")).toHaveProp(
      "source",
      heroImages.hero_baby_box,
    );
    expect(screen.getByTestId("SelectedCharacterHero_baby_box")).toHaveProp(
      "source",
      heroImages.hero_baby_box,
    );
    expect(screen.getByTestId("SelectedCharacterPreview")).toHaveStyle({
      borderColor: "#41265E",
      borderWidth: 4,
      padding: 0,
    });
    expect(screen.getByTestId("SelectedCharacterPreviewGradient")).toBeTruthy();
    expect(screen.getByTestId("SelectedCharacterName")).toHaveTextContent("Baby Box");
    expect(screen.getByTestId("SelectedCharacterBio")).toHaveProp("numberOfLines", 3);
    expect(screen.getByTestId("SelectedCharacterBio")).toHaveProp("ellipsizeMode", "tail");
    expect(screen.getByTestId("SelectedCharacterBio")).toHaveTextContent(
      loadedContent.charactersById.baby_box.bio,
    );
  });

  it("updates the selected preview when a character is selected", () => {
    render(<GalleryScreen />);

    fireEvent.press(screen.getByTestId("Character_cakey"));

    expect(screen.getByTestId("SelectedCharacterHero_cakey")).toHaveProp(
      "source",
      heroImages.hero_cakey,
    );
    expect(screen.getByTestId("SelectedCharacterName")).toHaveTextContent(
      loadedContent.charactersById.cakey.displayName,
    );
    expect(screen.getByTestId("SelectedCharacterBio")).toHaveTextContent(
      loadedContent.charactersById.cakey.bio,
    );
  });

  it("opens the selected character details", () => {
    const onOpenCharacter = jest.fn();
    render(<GalleryScreen onOpenCharacter={onOpenCharacter} />);

    fireEvent.press(screen.getByTestId("Character_cakey"));
    fireEvent.press(screen.getByTestId("OpenCharacterDetailButton"));

    expect(onOpenCharacter).toHaveBeenCalledWith("cakey");
  });

  it("shows a non-crashing fallback when bundled content cannot load", () => {
    mockUseLoadedContent.mockReturnValueOnce({ status: "error" });

    render(<GalleryScreen />);

    expect(screen.getByTestId("GalleryScreenFallbackSafeArea")).toBeTruthy();
    expect(screen.getByText("Try again soon")).toBeTruthy();
    expect(screen.getByText("Content is not ready right now.")).toBeTruthy();
  });
});
