# Themes

The UI uses one active skin defined in `src/ui/skins/`. The skin supplies shared
color, spacing, typography, radius, touch-target, and component-variant tokens.

Screens should consume the active skin and shared primitives instead of adding
one-off visual constants. This keeps the current visual language consistent and
makes future theme work a bounded change at the skin boundary.

## First Theme: Marshmallow v2

`marshmallow_v2` is the first and currently active theme. It combines a warm
pastel radial background with high-contrast text and large, tactile controls.

| Token | Value |
| --- | --- |
| Background | `#FFF4FA` |
| Accent background | `#E9F7FF` |
| Surface / strong surface | `#FFFFFF` / `#FFE3F2` |
| Text / muted text | `#34213A` / `#6B5572` |
| Border | `#F4A8D0` |
| Primary / primary text | `#E94D9B` / `#FFFFFF` |
| Secondary / secondary text | `#D9F1FF` / `#2B4F70` |
| Success / warning / blocked | `#78C45B` / `#FFD166` / `#E4D9EA` |

The background gradient runs from `#FFF4E0` through `#FFE3F1` and `#ECDBFF`
to `#DCC9FF`. The theme uses 48 px minimum and 56 px primary touch targets,
Fredoka for titles/buttons, and Nunito for body and caption text.
