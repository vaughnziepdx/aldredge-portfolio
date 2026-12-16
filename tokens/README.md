# Design tokens

`figma-tokens.json` is a compact export of the Figma style guide variables
(file `6gmmapHcIfAmI0m17YR5Ex`, 5 collections). Figma is the source of truth.

To change a token: change it in Figma, mirror the change here, run `npm run tokens`.
That regenerates `src/styles/tokens.css`. Never edit `tokens.css` by hand.

## How Figma maps to code

| Figma | CSS | Tailwind |
| --- | --- | --- |
| `color/text/primary` | `--color-text-primary` | `text-text-primary` |
| `color/bg/canvas` | `--color-bg-canvas` | `bg-bg-canvas` |
| `color/stone/600` | `--color-stone-600` | `text-stone-600` |
| `space/16` | `--space-16` (16px) | `p-4` (Tailwind's 4px scale) |
| `gap/md` | `--gap-md` (fluid 12 → 16px) | `gap-gap-md` |
| `inset/lg` | `--inset-lg` | `p-inset-lg` |
| `layout/gutter` | `--layout-gutter` | `px-gutter` |
| `radius/lg` | `--radius-lg` | `rounded-lg` |
| `type/size/h1` | `--type-size-h1` (fluid) | — |
| text style `Heading/H1` | — | `type-h1` (family, size, weight, leading, tracking) |
| `project-row/bg-hover` | `--project-row-bg-hover` | `bg-(--project-row-bg-hover)` |
| effect `Shadow/Device` | `--shadow-device` × `--shadow-scale` | `shadow-device` |

- **Modes.** Light/Dark switch with the OS, or force with `data-theme="light|dark"` on any element.
  Desktop/Mobile become fluid `clamp()` values: exact Mobile value at a 375px window, exact Desktop value at 1280px.
- **Tailwind defaults are cleared** for color, font, radius, shadow and text size, so only style guide tokens exist.
- **Preview:** `/tokens` renders every token in both modes.
