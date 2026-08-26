import {
  homeNavigationScreenOptions,
  transparentNavigationTheme,
  transparentNavigationScreenOptions,
} from "../navigation";

describe("AppNavigator", () => {
  it("hides the native header so screens render their own ScreenHeader nav bar", () => {
    expect(transparentNavigationScreenOptions).toMatchObject({
      contentStyle: { backgroundColor: "transparent" },
      headerShown: false,
    });
  });

  it("hides navigation only on the Home screen", () => {
    expect(homeNavigationScreenOptions).toMatchObject({
      headerShown: false,
      title: "Home",
    });
  });

  it("uses a transparent navigation theme background", () => {
    expect(transparentNavigationTheme.colors.background).toBe("transparent");
  });
});
