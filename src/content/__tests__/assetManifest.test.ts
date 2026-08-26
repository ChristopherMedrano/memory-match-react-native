import { cardBacks, cardFrontPacks, catchphrases, heroImages } from "../assetManifest";

const expectBundledAsset = (asset: unknown) => {
  expect(asset).toBeDefined();
  expect(typeof asset).not.toBe("string");
};

const expectWebpAsset = (asset: unknown) => {
  expectBundledAsset(asset);
  expect(JSON.stringify(asset)).toContain(".webp");
};

describe("assetManifest", () => {
  it("maps starter and family visual asset ids to bundled assets", () => {
    [
      "hero_baby_box",
      "hero_cakey",
      "hero_carlita",
      "hero_gabby",
      "hero_mercat",
      "hero_pandy",
      "hero_benji",
      "hero_cassie",
      "hero_dad",
      "hero_grandma",
      "hero_mom",
    ].forEach((heroId) => expectBundledAsset(heroImages[heroId]));

    expectBundledAsset(cardBacks.cardback_default);

    [
      "baby_box",
      "cakey",
      "carlita",
      "gabby",
      "mercat",
      "pandy",
      "benji",
      "cassie",
      "dad",
      "grandma",
      "mom",
    ].forEach((characterId) => expectBundledAsset(cardFrontPacks.cardfronts_v1[characterId]));
  });

  it("maps available starter catchphrases to bundled audio assets", () => {
    [
      "catch_baby_box",
      "catch_cakey",
      "catch_carlita",
      "catch_gabby",
      "catch_mercat",
      "catch_pandy",
    ].forEach((catchphraseId) => expectBundledAsset(catchphrases[catchphraseId]));
  });

  it("maps visual image assets to WebP files", () => {
    Object.values(heroImages).forEach(expectWebpAsset);
    Object.values(cardBacks).forEach(expectWebpAsset);
    Object.values(cardFrontPacks.cardfronts_v1).forEach(expectWebpAsset);
  });
});
