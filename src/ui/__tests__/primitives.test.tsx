import { fireEvent, render, screen } from "@testing-library/react-native";
import { Text } from "react-native";

import { GradientButton } from "../primitives/GradientButton";
import { ThemedButton } from "../primitives/ThemedButton";
import { ThemedCardFrame } from "../primitives/ThemedCardFrame";
import { ThemedFallback } from "../primitives/ThemedFallback";
import { ThemedPanel } from "../primitives/ThemedPanel";

describe("themed primitives", () => {
  it("passes through button test IDs and presses", () => {
    const onPress = jest.fn();

    render(
      <ThemedButton label="Play" onPress={onPress} testID="SkinPlayButton" variant="primary" />,
    );

    fireEvent.press(screen.getByTestId("SkinPlayButton"));

    expect(screen.getByText("Play")).toBeTruthy();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("renders gradient buttons with a rounded full-face fill", () => {
    render(<GradientButton label="Open Details" testID="OpenDetailsButton" />);

    expect(screen.getByTestId("OpenDetailsButton")).toBeTruthy();
    expect(screen.getByTestId("OpenDetailsButtonGradientFill")).toHaveProp("rx", 999);
    expect(screen.getByTestId("OpenDetailsButtonGradientFill")).toHaveProp("ry", 999);
    expect(screen.getByTestId("OpenDetailsButtonGradientFill").props.fill).toContain("url(#");
  });

  it("uses the softer marshmallow 3D button treatment by default", () => {
    render(<GradientButton label="Open Details" testID="OpenDetailsButton" />);

    expect(screen.getByTestId("OpenDetailsButton")).toHaveStyle({
      borderColor: "#7E63D8",
      borderWidth: 3,
      minHeight: 56,
    });
  });

  it("renders secondary buttons with disabled accessibility state", () => {
    render(
      <ThemedButton disabled label="Wait" onPress={jest.fn()} testID="DisabledButton" variant="secondary" />,
    );

    expect(screen.getByTestId("DisabledButton")).toHaveProp("accessibilityState", {
      disabled: true,
    });
  });

  it("passes through panel children and test IDs", () => {
    render(
      <ThemedPanel testID="SkinPanel">
        <Text>Panel content</Text>
      </ThemedPanel>,
    );

    expect(screen.getByTestId("SkinPanel")).toBeTruthy();
    expect(screen.getByText("Panel content")).toBeTruthy();
  });

  it("renders fallback title and message for blocked states", () => {
    render(
      <ThemedFallback
        message="Content is not ready right now."
        state="blocked"
        testID="BlockedFallback"
        title="Try again soon"
      />,
    );

    expect(screen.getByTestId("BlockedFallback")).toBeTruthy();
    expect(screen.getByText("Try again soon")).toBeTruthy();
    expect(screen.getByText("Content is not ready right now.")).toBeTruthy();
  });

  it("wraps card content with state-aware test ID pass-through", () => {
    render(
      <ThemedCardFrame state="matched" testID="MatchedCardFrame">
        <Text>Matched</Text>
      </ThemedCardFrame>,
    );

    expect(screen.getByTestId("MatchedCardFrame")).toBeTruthy();
    expect(screen.getByText("Matched")).toBeTruthy();
  });
});
