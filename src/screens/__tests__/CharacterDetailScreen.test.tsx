import { Audio } from "expo-av";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";

import { catchphrases, heroImages } from "../../content/assetManifest";
import { loadContent } from "../../content/loadContent";
import { useLoadedContent } from "../../content/contentStore";
import { CharacterDetailScreen } from "../CharacterDetailScreen";

const BABY_BOX_BIO =
  "Baby Box is inventive, hardworking, and creative. Whenever there’s a problem, this resourceful cat can always be counted on to create or invent just the thing to save the day!";

jest.mock("../../content/contentStore", () => {
  const actual = jest.requireActual("../../content/contentStore");
  return {
    ...actual,
    useLoadedContent: jest.fn(),
  };
});

const createSoundAsync = Audio.Sound.createAsync as jest.Mock;
const mockUseLoadedContent = useLoadedContent as jest.Mock;

describe("CharacterDetailScreen", () => {
  beforeEach(() => {
    mockUseLoadedContent.mockReturnValue({ status: "ready", content: loadContent() });
    createSoundAsync.mockClear();
  });

  it("shows visual character content", () => {
    render(<CharacterDetailScreen characterId="baby_box" />);

    expect(screen.getByText("Baby Box")).toBeTruthy();
    expect(screen.getByText(BABY_BOX_BIO)).toBeTruthy();
    expect(screen.getByTestId("CharacterHeroFrame")).toBeTruthy();
    expect(screen.getByTestId("CharacterDetailFriendHead")).toBeTruthy();
    expect(screen.getByTestId("CharacterFactPill_Birthday")).toBeTruthy();
    expect(screen.getByTestId("CharacterFactPill_Favorite Room")).toBeTruthy();
    expect(screen.getByText("Birthday")).toBeTruthy();
    expect(screen.getByText("June 4")).toBeTruthy();
    expect(screen.getByTestId("CharacterHero_baby_box")).toHaveProp(
      "source",
      heroImages.hero_baby_box,
    );
  });

  it("shows a non-crashing fallback when the character is missing", () => {
    render(<CharacterDetailScreen characterId="missing_character" />);

    expect(screen.getByText("Character not found")).toBeTruthy();
    expect(screen.getByText("Choose another character from the gallery.")).toBeTruthy();
  });

  it("plays the optional catchphrase when available", async () => {
    render(<CharacterDetailScreen characterId="baby_box" />);

    expect(screen.getByText("Play Catchphrase")).toBeTruthy();

    await act(async () => {
      fireEvent.press(screen.getByTestId("CatchphraseButton"));
    });

    await waitFor(() =>
      expect(createSoundAsync).toHaveBeenCalledWith(catchphrases.catch_baby_box),
    );
    expect(screen.queryByText("Catchphrase played")).toBeNull();
    expect(screen.queryByText("No catchphrase yet")).toBeNull();
  });

  it("shows unavailable catchphrase buttons as already pressed without status copy", () => {
    render(<CharacterDetailScreen characterId="benji" />);

    expect(screen.getByText("Play Catchphrase")).toBeTruthy();
    expect(screen.getByTestId("CatchphraseButton")).toHaveAccessibilityState({
      disabled: true,
    });

    fireEvent.press(screen.getByTestId("CatchphraseButton"));

    expect(createSoundAsync).not.toHaveBeenCalled();
    expect(screen.queryByText("No catchphrase yet")).toBeNull();
    expect(screen.queryByText("Catchphrase played")).toBeNull();
  });

  it("keeps visual details available when audio playback fails", async () => {
    createSoundAsync.mockRejectedValueOnce(new Error("audio unavailable"));
    render(<CharacterDetailScreen characterId="baby_box" />);

    await act(async () => {
      fireEvent.press(screen.getByTestId("CatchphraseButton"));
    });

    expect(await screen.findByText("Audio is unavailable right now")).toBeTruthy();
    expect(screen.getByText("Baby Box")).toBeTruthy();
    expect(screen.getByText(BABY_BOX_BIO)).toBeTruthy();
  });

  it("shows a non-crashing fallback when bundled content cannot load", () => {
    mockUseLoadedContent.mockReturnValueOnce({ status: "error" });

    render(<CharacterDetailScreen characterId="baby_box" />);

    expect(screen.getByTestId("CharacterDetailScreenContentFallbackSafeArea")).toBeTruthy();
    expect(screen.getByText("Try again soon")).toBeTruthy();
    expect(screen.getByText("Content is not ready right now.")).toBeTruthy();
  });
});
