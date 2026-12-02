# Design system — Hassan Abid portfolio

Produced with the UI UX Pro Max search tool (nextlevelbuilder/ui-ux-pro-max-skill), then
narrowed by hand. The broad `--design-system` query returned light Brutalism + a handwritten
font, which does not fit a developer portfolio, so the system below comes from the targeted
`style`, `typography` and `ux` domain searches instead.

## Style — Dark Mode (OLED), motion-driven
- Deep black base, vibrant accent, minimal glow, contrast ≥ 4.5:1, visible focus, reduced-motion support.

## Color (tokens in `app/globals.css`)
| Token | Hex | Role |
|---|---|---|
| ink | #05070A | page background |
| panel / panel-2 | #0C1118 / #121A24 | surfaces |
| line | #1C2735 | borders |
| lens | #4CC9F0 | primary accent (sampled from the lens colour in the photo) |
| sand | #E6D8B8 | secondary accent (the dune tone in the photo) |
| fog / snow | #AAB6C5 / #F4F7FB | body / headings |

## Type — "Tech Startup" pairing
Space Grotesk (headings) + DM Sans (body), self-hosted via @fontsource-variable.

## Motion rules
1. One orchestrated page-load moment (bars + hero stagger). Everything else answers a user action
   or is ambient (background paths, skills ribbon, orbiting rings).
2. Never scroll-jack. Honor `prefers-reduced-motion` (MotionConfig + CSS media query).
3. Animate transform/opacity; use CSS grid-rows for open/close instead of animating height.

## Pre-delivery checklist (from the skill) — all met
SVG icons only · cursor-pointer on clickables · hover transitions 200–300ms · focus visible ·
44px touch targets · visible form labels · alt text · responsive at 375/768/1024/1440 · no horizontal scroll.
