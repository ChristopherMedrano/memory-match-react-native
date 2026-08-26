import { render, screen } from "@testing-library/react-native";

import { DeckSelectScreen } from "../DeckSelectScreen";
import { CharacterDetailScreen } from "../CharacterDetailScreen";
import { GalleryScreen } from "../GalleryScreen";
import { HomeScreen } from "../HomeScreen";
import { GameScreen } from "../../games/memory/screens/GameScreen";

describe("safe area screen layout", () => {
  it("uses safe-area-aware roots on the playable screens", () => {
    render(<HomeScreen />);
    expect(screen.getByTestId("HomeScreenSafeArea")).toBeTruthy();

    render(<DeckSelectScreen />);
    expect(screen.getByTestId("DeckSelectScreenSafeArea")).toBeTruthy();

    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);
    expect(screen.getByTestId("GameScreenSafeArea")).toBeTruthy();

    render(<GalleryScreen />);
    expect(screen.getByTestId("GalleryScreenSafeArea")).toBeTruthy();

    render(<CharacterDetailScreen characterId="baby_box" />);
    expect(screen.getByTestId("CharacterDetailScreenSafeArea")).toBeTruthy();
  });

  it("uses a safe-area-aware blocked-start state on the game screen", () => {
    render(<GameScreen deckId="missing_deck" levelId="missing_level" />);

    expect(screen.getByTestId("GameScreenBlockedSafeArea")).toBeTruthy();
  });
});
