import { render, screen } from "@testing-library/react-native";

import { CharacterCard } from "../CharacterCard";
import type { Character } from "../../games/memory/types";

const character: Character = {
  id: "cakey",
  displayName: "Cakey",
  bio: "A sweet cupcake kitty.",
  heroImageId: "hero_cakey",
  catchphraseAudioId: "Unknown",
  facts: [],
  tags: ["starter"],
};

describe("CharacterCard", () => {
  it("renders the character hero image asset", () => {
    render(<CharacterCard character={character} heroAsset={7} />);

    expect(screen.getByTestId("CharacterThumb_cakey")).toHaveProp("source", 7);
    expect(screen.getByText("Cakey")).toBeTruthy();
  });

  it("renders with a visible ink border", () => {
    render(<CharacterCard character={character} heroAsset={7} />);

    expect(screen.getByTestId("Character_cakey")).toHaveStyle({
      borderColor: "#41265E",
      borderWidth: 3,
    });
  });

  it("renders a pale blue gradient card background", () => {
    render(<CharacterCard character={character} heroAsset={7} />);

    expect(screen.getByTestId("CharacterCardGradient_cakey")).toBeTruthy();
    expect(screen.getByTestId("Character_cakey")).toHaveStyle({ padding: 0 });
    expect(screen.getByTestId("CharacterCardContent_cakey")).toBeTruthy();
  });
});
