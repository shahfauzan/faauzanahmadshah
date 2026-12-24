# Design System — Faauzan Ahmad Shah (Figma Update)

> Source of truth: Figma file `Personal website | Portfolio (Community)` (`pfZWsYzwrygWHGrac8RbXb`, node `587:638` / `Desktop - 1`).
> Adapted faithfully for **Faauzan Ahmad Shah** while preserving the exact dark matte background, fiery orange gradients, `Lato` + `K2D` typography, and card hierarchy.

---

## 1. Color Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `bg.base` | `#121212` | Primary page background |
| `bg.surface` | `rgba(255, 255, 255, 0.04)` (`#ffffff0a`) | Cards, nav/footer surfaces, form inputs, circular backdrop |
| `bg.surfaceHover` | `rgba(255, 255, 255, 0.08)` | Hover state for cards and pills |
| `accent.orange` | `#FD6F00` | Active nav links, headings accents, icons, progress rings |
| `accent.gradient` | `linear-gradient(104deg, #FD6F00 3%, #E46400 95%)` | Primary buttons (`Hire Me`, active filter pills) |
| `accent.heroText` | `linear-gradient(93deg, #984300 0%, #FD6F00 42%, #CA5900 90%)` | Hero display headline |
| `accent.logo` | `linear-gradient(90deg, #FA6E00 0%, #E60026 100%)` | Brand wordmark (`FAAUZAN`) |
| `text.light` | `#FEFEFE` | Section titles, primary contrast headings |
| `text.soft` | `#DFDFDF` | Highlighted body copy, stats labels |
| `text.muted` | `#959595` | Nav links, input text, secondary buttons |
| `text.subtle` | `#707070` | Hero intro label, section subtitles, footer copyright |
| `border.muted` | `#959595` | Outlined buttons (`Send`, secondary CTAs) |
| `border.subtle` | `rgba(255, 255, 255, 0.08)` | Subtle card and divider rules |

---

## 2. Typography

| Role | Font Family | Weights |
| :--- | :--- | :--- |
| **Brand Wordmark / Logo** | `K2D` | 700 |
| **Headings, UI & Body** | `Lato` | 400, 500, 600, 700, 800, 900 |

- Hero Display H1: `Lato` Black (`900`), `clamp(2.5rem, 6vw, 4.375rem)` (`70px` desktop), orange gradient fill.
- Section Title (H2): `Lato` Bold (`700`), `2.25rem`–`2.5rem` (`40px` desktop), `#FEFEFE`.
- Card Title (H3): `Lato` Bold (`700`), `1.375rem`–`1.5rem` (`24px` desktop), `#FD6F00`.
- Body Copy: `Lato` Regular/Medium (`400`/`500`), `1rem`–`1.125rem`, line-height `1.65`.

---

## 3. Components & Radii

- **Buttons & Filter Pills:** `rounded-[8px]`, generous padding (`px-8 sm:px-10 py-3`).
- **Service Cards:** `rounded-[24px]`, `bg-white/[0.04]`, centered orange icon + title + concise description.
- **Portfolio Cards:** `rounded-[20px]` overflow-hidden, top visual area + bottom metadata bar (`bg-white/[0.04]`, `px-5 py-4`).
- **Circular Skill/Focus Rings:** `130px` desktop (`90px` mobile) SVG ring with `#FD6F00` progress stroke over `rgba(255,255,255,0.08)`.
- **Form Inputs:** `bg-white/[0.04]`, `rounded-[8px]`, `px-6 py-3.5`, focus ring `#FD6F00`.
- **Social Icons:** `40px` circular buttons (`bg-white/[0.04]`, border `rgba(255,255,255,0.12)`).
