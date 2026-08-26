import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";

import { SafeScreen } from "../SafeScreen";

const { __setSafeAreaInsets } = jest.requireMock("react-native-safe-area-context") as {
  __setSafeAreaInsets: (insets: { top: number; right: number; bottom: number; left: number }) => void;
};

describe("SafeScreen", () => {
  afterEach(() => {
    __setSafeAreaInsets({ top: 0, right: 0, bottom: 0, left: 0 });
  });

  it("adds safe-area insets to base screen padding", () => {
    __setSafeAreaInsets({ top: 4, right: 30, bottom: 6, left: 18 });

    render(
      <SafeScreen testID="SafeRoot">
        <Text>Child</Text>
      </SafeScreen>,
    );

    expect(screen.getByTestId("SafeRoot")).toHaveStyle({
      paddingTop: 20,
      paddingRight: 46,
      paddingBottom: 22,
      paddingLeft: 34,
    });
  });

  it("leaves background rendering to the app shell", () => {
    render(
      <SafeScreen testID="SafeRoot">
        <Text>Child</Text>
      </SafeScreen>,
    );

    expect(screen.queryByTestId("SafeScreenBackgroundGradient")).toBeNull();
    expect(screen.getByTestId("SafeRoot")).toHaveStyle({
      backgroundColor: "transparent",
    });
  });
});
