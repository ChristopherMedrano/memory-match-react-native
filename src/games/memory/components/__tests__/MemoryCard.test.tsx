import { fireEvent, render, screen } from "@testing-library/react-native";

import { MemoryCard } from "../MemoryCard";
import type { MemoryCard as MemoryCardModel } from "../../types";

const baseCard: MemoryCardModel = {
  cardId: "card_1",
  pairId: "pair_1",
  characterId: "cakey",
  isFaceUp: false,
  isMatched: false,
};

describe("MemoryCard", () => {
  it("renders a face-down card back", () => {
    render(
      <MemoryCard card={baseCard} backAsset={1} frontAsset={2} label="Cakey" onPress={jest.fn()} />,
    );

    expect(screen.getByTestId("Card_card_1")).toBeTruthy();
    expect(screen.getByTestId("CardImage_card_1")).toHaveProp("source", 1);
    expect(screen.queryByText("?")).toBeNull();
    expect(screen.queryByTestId("MatchedStar")).toBeNull();
  });

  it("renders a face-up character label", () => {
    render(
      <MemoryCard
        card={{ ...baseCard, isFaceUp: true }}
        backAsset={1}
        frontAsset={2}
        label="Cakey"
        onPress={jest.fn()}
      />,
    );

    expect(screen.getByTestId("CardImage_card_1")).toHaveProp("source", 2);
    expect(screen.getByText("Cakey")).toBeTruthy();
  });

  it("renders card visuals inside an animated flip container", () => {
    render(
      <MemoryCard card={baseCard} backAsset={1} frontAsset={2} label="Cakey" onPress={jest.fn()} />,
    );

    expect(screen.getByTestId("CardFlip_card_1")).toBeTruthy();
  });

  it("keeps the name without a matched label and ignores disabled presses", () => {
    const onPress = jest.fn();
    render(
      <MemoryCard
        card={{ ...baseCard, isFaceUp: true, isMatched: true }}
        backAsset={1}
        disabled
        frontAsset={2}
        label="Cakey"
        onPress={onPress}
      />,
    );

    fireEvent.press(screen.getByTestId("Card_card_1"));

    expect(screen.getByText("Cakey")).toBeTruthy();
    expect(screen.queryByText("Matched")).toBeNull();
    expect(screen.getByTestId("MatchedStar")).toBeTruthy();
    expect(onPress).not.toHaveBeenCalled();
  });
});
