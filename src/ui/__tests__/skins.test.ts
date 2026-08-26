import { activeSkin, registeredSkins } from "../skins/activeSkin";

describe("active skin", () => {
  it("exposes Marshmallow v2 as the only active player-facing skin", () => {
    expect(activeSkin.id).toBe("marshmallow_v2");
    expect(activeSkin.name).toBe("Marshmallow v2");
    expect(registeredSkins).toEqual([activeSkin]);
  });

  it("provides the tokens, variants, and states used by shared UI primitives", () => {
    expect(activeSkin.tokens.color.background).toBeTruthy();
    expect(activeSkin.tokens.backgroundGradient).toEqual({
      center: { x: "22%", y: "18%" },
      radius: { x: "120%", y: "110%" },
      stops: [
        { color: "#FFF4E0", offset: "0%" },
        { color: "#FFE3F1", offset: "42%" },
        { color: "#ECDBFF", offset: "78%" },
        { color: "#DCC9FF", offset: "100%" },
      ],
      type: "radial",
    });
    expect(activeSkin.tokens.color.text).toBeTruthy();
    expect(activeSkin.tokens.spacing.screen).toBeGreaterThan(0);
    expect(activeSkin.tokens.radii.card).toBeGreaterThan(0);
    expect(activeSkin.tokens.touch.minimum).toBeGreaterThanOrEqual(48);
    expect(activeSkin.tokens.typography.title.fontFamily).toBe("Fredoka_700Bold");
    expect(activeSkin.tokens.typography.heading.fontFamily).toBe("Fredoka_700Bold");
    expect(activeSkin.tokens.typography.button.fontFamily).toBe("Fredoka_700Bold");
    expect(activeSkin.tokens.typography.body.fontFamily).toBe("Nunito_700Bold");
    expect(activeSkin.tokens.typography.caption.fontFamily).toBe("Nunito_800ExtraBold");

    expect(activeSkin.components.button.primary.container).toBeTruthy();
    expect(activeSkin.components.button.secondary.label).toBeTruthy();
    expect(activeSkin.components.panel.default.container).toBeTruthy();
    expect(activeSkin.components.cardFrame.matched.container).toBeTruthy();
    expect(activeSkin.components.fallback.blocked.container).toBeTruthy();

    expect(activeSkin.states.selected).toBeTruthy();
    expect(activeSkin.states.disabled).toBeTruthy();
    expect(activeSkin.states.matched).toBeTruthy();
    expect(activeSkin.states.mismatched).toBeTruthy();
    expect(activeSkin.states.blocked).toBeTruthy();
    expect(activeSkin.states.loading).toBeTruthy();
    expect(activeSkin.states.win).toBeTruthy();
  });
});
