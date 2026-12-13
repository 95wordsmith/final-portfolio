# Design system

One system for the site, the resume PDF and the LinkedIn banner. The aim is an editorial, content-first page that reads as built by a careful engineer: left-aligned, rule-separated, one accent colour, no decoration that is not also information.

Tokens live in `styles/tokens.css`. Component styles live in `styles/site.css`. Nothing else defines colour, type or spacing.

## 1. Tokens

Taken from the brief without changes to colour, scale, spacing or shape. Three additions, each with a reason:

| Addition | Reason |
| --- | --- |
| `--on-accent` | Text colour on the filled button. Needed so the button passes contrast in both themes. |
| `--weight-regular / medium / semibold` | Names the three permitted weights (400, 500, 600) so a fourth cannot creep in. |
| `--ease` (160ms ease) | One transition timing for every hover and focus change. |

`--font-text` and `--font-mono` resolve first to variables set by `next/font/local`, which self-hosts IBM Plex and generates metric-matched fallbacks so text does not shift when the font loads.

### Contrast (WCAG 2.1, computed)

AA needs 4.5:1 for body text. Every pair in use passes; none needed adjusting.

| Pair | Light | Dark |
| --- | --- | --- |
| text on bg | 16.68 | 15.70 |
| text on surface | 15.42 | 14.45 |
| text-muted on bg | 6.32 | 7.05 |
| text-muted on surface | 5.84 | 6.49 |
| accent on bg | 6.13 | 7.78 |
| accent on surface | 5.67 | 7.16 |
| accent-ink on bg | 9.08 | 10.36 |
| warn on bg | 5.67 | 8.33 |
| on-accent on accent (button) | 6.13 | 7.78 |
| on-accent on accent-ink (button hover) | 9.08 | 10.36 |

`--rule` is used only for hairlines and never for text.

### Themes

Light is the default. Dark applies when the system asks for it, unless the visitor has chosen light. The header toggle writes `data-theme` on `<html>` and remembers the choice in `localStorage`; a three-line inline script applies it before first paint.

## 2. Type

- Two families: IBM Plex Sans for text, IBM Plex Mono for metadata.
- Three weights: 400 body, 500 emphasis and buttons, 600 headings.
- Scale: 1.2 minor third from 16px (`--step--1` to `--step-5`). The hero line and article titles use `clamp()` between two steps of the scale.
- Body line height 1.65, headings 1.2. Reading column capped at `--measure` (68ch).
- **Mono is for metadata only**: dates, section numbers, lifecycle stage, role/stack lines, status labels, captions, code. Never for sentences.

## 3. Layout

- Container 1080px, 24px gutters.
- The recurring layout device is an asymmetric split: a narrow label column (1fr) and a reading column (3fr). Entries, the timeline, plain lists, notes and article sections all share it, so the left edge of every reading column lines up down the page.
- Below 760px the split collapses to one column and the lifecycle row becomes a vertical line.
- Structure comes from 1px rules and spacing. There are no cards, shadows or background panels except code blocks.
- Spacing uses the 4px-based `--space-*` tokens only.

## 4. Components

Each is a class in `site.css`. Markup examples are in the page files named.

| Component | Class | Rules |
| --- | --- | --- |
| Header / nav | `.site-header`, `.site-nav` | Text links on the page background with a hairline beneath. No bar, no logo image. Current section gets a 1px accent underline. Theme toggle is a plain mono text button. |
| Hero | `.hero` | Name as `h1` (small, muted), one positioning line, one short paragraph, exactly two actions, the portrait in the right column, then a four-item fact row. See "Photo, icons and motion" below. |
| Buttons | `.button`, `.button--quiet` | Two variants only. Filled accent for the one primary action on a page; outlined for the secondary. 4px radius, 44px minimum height. |
| Section heading | `.section-head` | Mono number in accent + title + hairline. Numbers are decorative (`aria-hidden`). |
| Case-study entry | `.entry` | Rule-separated row: lifecycle stage in the label column, then title, mono meta line (role / period / stack), one-sentence outcome, text link. Never a card. Lead with the outcome, not the tools. |
| Case-study detail | `.article-head`, `.facts`, `.article-body` | Title, outcome as lede, four facts (stage, role, when, stack), then sections in fixed order: Context, The problem, What I built, How I verified it, Outcome, Lessons. |
| Status note | `.status` | Mono, `--warn`, small hollow marker. Used for "Live demo retired" and "Draft, under review". At most one per page. |
| Stack label | `.meta.mono` | Plain mono text separated by " / " or commas. No pills, no logos. |
| Lifecycle | `.lifecycle` | Five stages on one line with a marker each. A filled marker means "most of my recent work"; the legend says so. No bars or percentages, because there is no honest number behind them. |
| Timeline | `.timeline` | Dates in mono on the left; title, employer and two sentences on the right. Titles and dates must match the resume exactly. |
| Notes list | `.notes-list` | Date, title link, one-line summary. |
| Flow diagram | `.flow` (`<Flow>` in `components/blocks.tsx`) | Boxes joined by hairlines; wraps on small screens. Accent outline marks a check that must pass. Real HTML list, so it is readable by screen readers and selectable. |
| Code block | `pre.code` | Surface background, hairline border, horizontal scroll, focusable. Illustrative code is captioned as such. |
| Figure | `figure.figure` | Real screenshots and recordings only, hairline border, mono caption stating what it is. |
| Links | `a`, `.link`, `.prose a` | Underlined with offset. Navigation links are neutral and turn accent on hover; links inside prose are accent. |
| Focus ring | `:focus-visible` | 2px accent outline, 3px offset, everywhere. |
| Skip link | `.skip-link` | First focusable element; appears on focus. |
| Footer | `.site-footer` | Mono. Copyright year and "Last updated" date are generated at build time. |
| Print | `@media print` | Hides header, footer and buttons; black on white; A4 margins. Designed for `/resume`. |

## 5. Motion

- 160ms ease on colour and border changes for hover and focus.
- One 200ms fade when a page loads.
- This was the original rule set. It is extended by "Photo, icons and motion" at the end of this file. `prefers-reduced-motion: reduce` removes both.

## 6. Do not

- Add a second accent colour, a gradient, a shadow, a blur or an icon set.
- Use emoji as icons or headings.
- Put content in cards or build a grid of identical boxes.
- Add a second primary button to a page.
- Use mono for body copy or a fourth font weight.
- Add skill bars, logo walls or counters.

## 7. Resume and LinkedIn banner

- **Resume PDF**: IBM Plex Sans body, Plex Mono for section labels and date lines, one accent line (the headline) in `#0F6B5C`, hairline rules under section labels. Single column, no tables or images. The Word version uses Calibri so it opens identically on any machine.
- **LinkedIn banner** (1584 x 396): `#FAFAF8` background, name-free (the profile shows it). Left-aligned, starting about 420px from the left so the profile photo does not cover it: one line in Plex Sans 600, `#1A1A18`: "Training data, evaluations and RL environments for frontier models." Beneath it in Plex Mono, `#5E5D57`: "AI Engineer / Full-stack / PMP". A single 1px `#DDDBD3` rule above the mono line. No photo, pattern or gradient. `public/og.png` in the repo is the same design at 1200 x 630 and can be adapted.

## Photo, icons and motion (added 13 Dec 2026)

These three were added after the first review, when the site read as too bare. The rule for all of them: they support the text, they never compete with it.

### Photo

- One portrait, `public/anthony.webp` (750 x 900, about 50 KB, transparent background). It is the original site photo, cropped and compressed from an 8 MB PNG.
- Shown in the home hero and at the top of About. Nowhere else.
- Frame: `--surface` fill, 1px `--rule` border, `--radius` corners, a 3px `--accent` rule along the bottom edge. Because the cut-out is transparent, the frame colour follows the theme.
- Always rendered with `next/image` and explicit `width`/`height`, so it reserves its space and causes no layout shift. The hero copy is marked `priority`.
- Desktop: right column of the hero, 320px max. Mobile: 132px wide, above the name.

### Icons

- One set, in `components/icons.tsx`. Inline SVG, 16px grid, 1.5px stroke, round caps, `currentColor`. No icon library, no filled icons, no emoji.
- An icon always sits beside a text label and is `aria-hidden`. Never an icon alone.
- Where they are used: button and link arrows, the theme toggle (sun, moon), the five lifecycle stages, contact and footer links (mail, LinkedIn, GitHub, download), print.
- To add one: draw it on the same grid with the same stroke and export it from the same file.

### Motion

| Effect | Where | Timing |
| --- | --- | --- |
| Rise on load | Hero name, positioning, specifics, buttons, photo, facts, staggered | 520ms, 60ms steps |
| Accent rule draws in | Under the hero photo | 700ms, once |
| Scroll reveal | Case-study entries, lifecycle, timeline, leadership list, notes, contact (`data-reveal`) | 480ms fade and 12px rise, once |
| Hover: arrow nudge | Buttons, text links with arrows | 3px, `--ease` |
| Hover: accent rule | Case-study rows (rule draws in on the left, title turns accent) | 240ms |
| Hover: stage lights up | Lifecycle stages (marker grows, rule and icon turn accent) | `--ease` |
| Underline grows | Header nav links | 220ms |
| Pulse | The "Open to remote roles" dot | 2.4s loop, the only looping animation |
| Icon turn | Theme toggle on change | 320ms |
| Reading progress | 2px accent bar at the top of case studies and notes | Scroll-driven, CSS only, hidden where unsupported |

Rules:

- Nothing moves more than 12px, nothing lasts longer than 700ms, and only two things loop: the availability dot and the agent loop figure.
- Scroll reveal is progressive enhancement. The hidden state applies only when the `js` class is on `<html>`; without JavaScript everything is visible, and a CSS fallback shows the content after 4 seconds if the observer never runs.
- `prefers-reduced-motion: reduce` turns all of it off. Print ignores it.
- No parallax, no scroll-jacking, no cursor effects, no animated backgrounds, no carousels.

### Roles block (added 13 Dec 2026)

`.roles`: three equal columns on the home page, one per role. Each has a 36px bordered icon tile, an `h3`, one sentence, three mono proof lines separated by hairlines, and one arrow link. A 2px accent rule draws across the top on hover and the icon tile fills with the accent. One column on mobile. Use it only for the three roles; it is not a general card grid.

### Agent loop figure (added 13 Dec 2026)

`components/agent-loop.tsx`, shown once, under the roles on the home page. Four nodes (Reason, Act, Observe, Verify) on a hairline track; an accent dot travels node to node while a four-line mono trace appears in step. One cycle is 8 seconds, it pauses on hover, and it is CSS only. With reduced motion it is a static diagram with the whole trace visible. It is hidden from screen readers and described by its caption. The trace is an invented example; never put real task content in it. This and the availability dot are the only two looping animations on the site. Do not add a third.
