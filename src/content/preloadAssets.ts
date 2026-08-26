import { Asset } from "expo-asset";

import { cardBacks, cardFrontPacks, catchphrases, heroImages } from "./assetManifest";

type ExpoAssetModule = Parameters<typeof Asset.loadAsync>[0] extends (infer AssetModule)[]
  ? AssetModule
  : never;

const uniqueAssets = (assets: unknown[]): ExpoAssetModule[] =>
  Array.from(new Set(assets)) as ExpoAssetModule[];

export const getPreloadableAssets = (): ExpoAssetModule[] =>
  uniqueAssets([
    ...Object.values(heroImages),
    ...Object.values(cardBacks),
    ...Object.values(cardFrontPacks).flatMap((pack) => Object.values(pack)),
    ...Object.values(catchphrases),
  ]);

export const preloadBundledAssets = () => Asset.loadAsync(getPreloadableAssets());
