import { render, screen } from "@testing-library/react-native";

import packageInfo from "../../../package.json";
import { HomeScreen } from "../HomeScreen";

describe("HomeScreen", () => {
  const originalShowVersionFooter = process.env.EXPO_PUBLIC_SHOW_VERSION_FOOTER;

  afterEach(() => {
    process.env.EXPO_PUBLIC_SHOW_VERSION_FOOTER = originalShowVersionFooter;
  });

  it("hides the version footer by default", () => {
    delete process.env.EXPO_PUBLIC_SHOW_VERSION_FOOTER;

    render(<HomeScreen />);

    expect(screen.queryByTestId("VersionFooter")).toBeNull();
  });

  it("keeps the stable play and friends entry points", () => {
    render(<HomeScreen />);

    expect(screen.getByTestId("PlayButton")).toBeTruthy();
    expect(screen.getByText("Play")).toBeTruthy();
    expect(screen.getByTestId("GalleryButton")).toBeTruthy();
    expect(screen.getByText("Friends")).toBeTruthy();
  });

  it("shows the Playhouse title", () => {
    render(<HomeScreen />);

    expect(screen.getByText("Cassie & Benji's\nPlayhouse")).toBeTruthy();
  });

  it("shows the Playhouse eyebrow inside a pill", () => {
    render(<HomeScreen />);

    expect(screen.getByTestId("HomeEyebrowPill")).toBeTruthy();
    expect(screen.getByText("a cozy memory game")).toBeTruthy();
  });

  it("renders the floating friends cluster", () => {
    render(<HomeScreen />);

    expect(screen.getByTestId("HomeFloatingFriends")).toBeTruthy();
  });

  it("shows the Playhouse subtitle", () => {
    render(<HomeScreen />);

    expect(screen.getByText("Welcome to our world of fun!")).toBeTruthy();
  });

  it("shows the version footer when the environment flag is enabled", () => {
    process.env.EXPO_PUBLIC_SHOW_VERSION_FOOTER = "true";

    render(<HomeScreen />);

    expect(screen.getByTestId("VersionFooter")).toHaveTextContent(`v${packageInfo.version}`);
  });
});
