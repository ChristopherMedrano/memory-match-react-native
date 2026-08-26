import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";

import { cardBacks } from "../../../../content/assetManifest";
import { loadContent } from "../../../../content/loadContent";
import { useLoadedContent } from "../../../../content/contentStore";
import { GameScreen } from "../GameScreen";

const starterBackAsset =
  cardBacks[loadContent().decksById.starter_deck.cardBackId];
const loadedContent = loadContent();

const countFaceDownCards = () =>
  screen
    .getAllByTestId(/^CardImage_/)
    .filter((node) => node.props.source === starterBackAsset).length;

jest.mock("../../../../content/contentStore", () => {
  const actual = jest.requireActual("../../../../content/contentStore");
  return {
    ...actual,
    useLoadedContent: jest.fn(),
  };
});

const mockUseLoadedContent = useLoadedContent as jest.Mock;

describe("GameScreen", () => {
  beforeEach(() => {
    mockUseLoadedContent.mockReturnValue({ status: "ready", content: loadedContent });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const matchPair = (characterId: string, pairNumber: number) => {
    fireEvent.press(screen.getByTestId(`Card_pair_${pairNumber}_${characterId}_1`));
    fireEvent.press(screen.getByTestId(`Card_pair_${pairNumber}_${characterId}_2`));
  };

  it("renders the required easy level with 12 cards and progress", () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    expect(screen.getByText("Pairs")).toBeTruthy();
    expect(screen.getByText("0 moves")).toBeTruthy();
    expect(screen.queryAllByTestId("PairStarFilled")).toHaveLength(0);
    expect(screen.getAllByTestId("PairStarEmpty")).toHaveLength(6);
    expect(countFaceDownCards()).toBe(12);
  });

  it("uses the deck title passed from the deck picker for the header", () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" deckTitle="Family Nook" />);

    expect(screen.getByText("Family Nook")).toBeTruthy();
  });

  it("shows a non-crashing fallback when bundled content cannot load", () => {
    mockUseLoadedContent.mockReturnValueOnce({
      status: "error",
      error: new Error("invalid content"),
    });

    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    expect(screen.getByTestId("GameScreenBlockedSafeArea")).toBeTruthy();
    expect(screen.getByText("Level needs content")).toBeTruthy();
    expect(screen.getByText("Content is not ready for this level.")).toBeTruthy();
  });

  it("shuffles the board when starting a level", () => {
    const randomSpy = jest.spyOn(Math, "random").mockReturnValue(0);

    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    expect(randomSpy).toHaveBeenCalled();
  });

  it("keeps matched cards visible and updates progress", async () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    fireEvent.press(screen.getByTestId("Card_pair_1_baby_box_1"));
    fireEvent.press(screen.getByTestId("Card_pair_1_baby_box_2"));

    expect(await screen.findByTestId("PairStarFilled")).toBeTruthy();
    expect(screen.getAllByTestId("PairStarFilled")).toHaveLength(1);
    expect(screen.getAllByText("Baby Box")).toHaveLength(2);
  });

  it("flips mismatches back after the reveal delay", async () => {
    jest.useFakeTimers();
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    fireEvent.press(screen.getByTestId("Card_pair_1_baby_box_1"));
    fireEvent.press(screen.getByTestId("Card_pair_2_cakey_1"));

    expect(screen.getByText("Baby Box")).toBeTruthy();
    expect(screen.getByText(loadedContent.charactersById.cakey.displayName)).toBeTruthy();

    act(() => {
      jest.runOnlyPendingTimers();
    });

    await waitFor(() => expect(countFaceDownCards()).toBe(12));
    jest.useRealTimers();
  });

  it("restarts the current level", () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    fireEvent.press(screen.getByTestId("Card_pair_1_baby_box_1"));
    fireEvent.press(screen.getByTestId("RestartButton"));

    expect(screen.getByText("0 moves")).toBeTruthy();
    expect(countFaceDownCards()).toBe(12);
  });

  it("renders the restart control inside the game header", () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    expect(screen.getByTestId("GameHeader")).toBeTruthy();
    expect(screen.getByTestId("RestartButton")).toBeTruthy();
  });

  it("renders the win state after the final match", async () => {
    render(<GameScreen deckId="starter_deck" levelId="easy_1" />);

    expect(screen.queryByTestId("WinState")).toBeNull();

    matchPair("baby_box", 1);
    matchPair("cakey", 2);
    matchPair("carlita", 3);
    matchPair("gabby", 4);
    matchPair("mercat", 5);
    matchPair("pandy", 6);

    expect(await screen.findByTestId("WinState")).toBeTruthy();
    expect(screen.getByText("You matched them all!")).toBeTruthy();
    expect(screen.getAllByTestId("PairStarFilled")).toHaveLength(6);
  });
});
