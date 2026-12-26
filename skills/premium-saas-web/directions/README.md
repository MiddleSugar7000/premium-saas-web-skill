# Directions: material kits

Each folder holds tokens and techniques measured from a real site. They supply material for a concept (SKILL.md steps 3 and 4), they don't replace it: a page that is only a kit looks like everyone else's. **No kit fits? That is the usual case, not a problem:** work the style out with `shared/own-style.md` and use these only for technique. Load only a folder the concept needs, and let `shared/tells.md` win where they disagree. Swap the accent hue only when the brand actually has a color (the user names one, or the product already uses one); a mood word in the brief is not a brand color. When you do swap, keep the *structure* (how many neutrals, which opacities, which radii) intact. That structure is what makes it work.

| Folder | Source |
|---|---|
| `quiet-precision/` | Linear, Vercel, Resend (measured), composite tokens |
| `ember-dark/` | OptimAI |
| `tactile-light/` | Aigocy |
| `editorial-mono/` | Adon |
| `noir-spotlight/` | Davies |
| `warm-playful/` | Pastily |
| `calm-illustrated/` | telli, Flynt, Calendly, WorkOS Atlas (composite) |

## Swapping the accent

Only for a real brand color (see above). Warm Playful keeps its muted green unless that is the case: "cozy", "dusk" or "sleepy" is carried by copy and illustration, not by a new accent.

Keep lightness/chroma similar to the original and use OKLCH to rotate hue:
- Ember: orange `oklch(70% .2 50)` → blue `oklch(68% .17 255)` → violet `oklch(62% .22 295)` → green `oklch(75% .2 150)`.
- Always regenerate the *glow* color as a more saturated, darker sibling of the accent (glows look best at very high chroma because blur dilutes them).
- Re-check contrast of any text placed on the accent.

## Adding a new direction

1. Create `directions/<kebab-name>/style.md` with this outline:
   - `# Name (from <reference site>)` and a **Why it works** paragraph.
   - `## Tokens`: one `:root{}` block, then Fonts, Radii, Signature pieces.
   - One `##` section per technique that only this direction uses (copy-ready CSS/JS, each with a one-line *why*).
2. Anything that more than one direction can use goes into `shared/`, not here, so a fix only has to be made once.
3. Add a row to the kit table in `SKILL.md` (when it is useful) and to the table above.
4. Optional: drop reference screenshots in the same folder (`ref-hero.jpg`, …) and mention them in `style.md`.
