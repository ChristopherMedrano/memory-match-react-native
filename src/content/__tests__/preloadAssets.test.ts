import { Asset } from "expo-asset";

import { cardBacks, cardFrontPacks, catchphrases, heroImages } from "../assetManifest";
import { getPreloadableAssets, preloadBundledAssets } from "../preloadAssets";

jest.mock(
  "expo-asset",
  () => ({
    Asset: {
      loadAsync: jest.fn(async () => undefined),
    },
  }),
  { virtual: true },
);

describe("preloadAssets", () => {
  it("collects every bundled runtime image and audio asset once", () => {
    const assets = getPreloadableAssets();

    expect(assets).toEqual(
      expect.arrayContaining([
        ...Object.values(heroImages),
        ...Object.values(cardBacks),
        ...Object.values(cardFrontPacks.cardfronts_v1),
        ...Object.values(catchphrases),
      ]),
    );
    expect(new Set(assets).size).toBe(assets.length);
  });

  it("preloads bundled runtime assets through Expo Asset", async () => {
    const loadAsync = jest.mocked(Asset.loadAsync);

    await preloadBundledAssets();

    expect(loadAsync).toHaveBeenCalledTimes(1);
    expect(loadAsync).toHaveBeenCalledWith(getPreloadableAssets());
  });
});
