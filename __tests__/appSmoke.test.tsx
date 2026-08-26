import { render, screen } from "@testing-library/react-native";

import App from "../App";
import { preloadBundledAssets } from "../src/content/preloadAssets";

jest.mock("../src/content/preloadAssets", () => ({
  preloadBundledAssets: jest.fn(async () => undefined),
}));

const { __setFontsLoaded } = jest.requireMock("expo-font") as {
  __setFontsLoaded: (loaded: boolean) => void;
};

describe("App", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    __setFontsLoaded(true);
  });

  it("renders primary navigation entries", () => {
    render(<App />);

    expect(screen.getByTestId("AppSkinBackgroundGradient")).toBeTruthy();
    expect(screen.getByTestId("PlayButton")).toBeTruthy();
    expect(screen.getByTestId("GalleryButton")).toBeTruthy();
  });

  it("launches the app shell without network access", () => {
    const fetchSpy = jest.spyOn(global, "fetch").mockRejectedValue(new Error("offline"));

    render(<App />);

    expect(screen.getByTestId("PlayButton")).toBeTruthy();
    expect(screen.getByTestId("GalleryButton")).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();

    fetchSpy.mockRestore();
  });

  it("preloads bundled assets at startup", () => {
    render(<App />);

    expect(preloadBundledAssets).toHaveBeenCalledTimes(1);
  });

  it("waits for Marshmallow fonts before rendering navigation", () => {
    __setFontsLoaded(false);

    render(<App />);

    expect(screen.queryByTestId("PlayButton")).toBeNull();
  });
});
