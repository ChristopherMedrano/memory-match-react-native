import { activeSkin } from "./skins/activeSkin";

export const skin = activeSkin;

export const colors = activeSkin.tokens.color;
export const typography = activeSkin.tokens.typography;

export const layout = {
  screenPadding: activeSkin.tokens.spacing.screen,
  screenGap: activeSkin.tokens.spacing.gap,
  panelWidth: activeSkin.tokens.spacing.panelWidth,
};

export const spacing = activeSkin.tokens.spacing;
export const radii = activeSkin.tokens.radii;

export const touchTarget = activeSkin.tokens.touch;
