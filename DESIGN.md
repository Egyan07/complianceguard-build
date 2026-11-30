---
name: ComplianceGuard
description: Endpoint compliance evidence, handed over as a sealed pack.
colors:
  paper: "#f2efe8"
  card: "#fffdf9"
  fog: "#e9e5db"
  ink: "#0a0a0b"
  ink-secondary: "#5b564d"
  ink-muted: "#857e72"
  hairline: "#ddd7ca"
  azure: "#0071e3"
  seal: "#a1382b"
  warning: "#b25000"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.1vw, 60px)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.6vw, 48px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.011em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  control: "8px"
  surface: "12px"
  card: "14px"
  sheet: "4px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "128px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    padding: "14px 22px"
    rounded: "{rounded.control}"
  button-ghost:
    backgroundColor: "{colors.fog}"
    textColor: "{colors.ink}"
    padding: "13px 20px"
    rounded: "{rounded.control}"
  sheet:
    backgroundColor: "{colors.card}"
    border: "1px solid #e3ded2"
    rounded: "{rounded.sheet}"
    shadow: "0 34px 64px -30px rgba(58,48,34,0.50), 0 14px 26px -18px rgba(58,48,34,0.32)"
  floating-card:
    backgroundColor: "rgba(255,253,249,0.95)"
    rounded: "{rounded.card}"
    shadow: "0 22px 44px -20px rgba(64,54,38,0.40)"
---

# Design System: ComplianceGuard

## Overview

**North Star: "The Sealed Pack"**

The site is a warm paper desk with one object on it. That object is the evidence
pack: five fanned sheets, the cover scored, a wax seal, a fingerprint. The claim
sits beside it in large type. Everything else on the page is quieter paper:
rules, figures, real screenshots, black bands for contrast.

The reference feeling is a product launch page, not a datasheet. A reader should
believe the numbers because they are printed on something that looks handed
over, not because they are set in a table.

**Key Characteristics:**

- Warm paper ground (`#f2efe8`), not white. Cards and sheets are `#fffdf9`.
- One object carries depth. Sheets, cards and screenshots can sit above the
  page with a soft warm shadow. Flat content stays flat.
- One family, Geist, at two weights. Mono only for machine facts: hashes,
  versions, control IDs.
- Azure is functional: links, live state, the NIST gap. Seal red (`#a1382b`) is
  a material, used on the seal and for open criteria. Amber is only a broken
  chain.
- Structure is still rules and air. No boxes around every section.
- The evidence tape is the page's continuous motion. The pack adds one settle,
  one stamp and three slow drifts.

## Colors

### Primary

- **Ink** (`#0a0a0b`): headlines, body text, the primary button, the black bands.
- **Azure** (`#0071e3`): inline links, the live status dot in the chain demo, the
  selected control, the NIST gap.
- **Seal** (`#a1382b`): the wax seal, open criteria on the pack cover. It reads as
  ink on paper, never as a brand colour.

### Neutral

- **Paper** (`#f2efe8`): the page and the nav.
- **Card** (`#fffdf9`): sheets in the pack, raised cards, menu surfaces.
- **Fog** (`#e9e5db`): alternating sections, ghost button fill, sticky rails.
- **Hairline** (`#ddd7ca`): every divider, table row and card edge.
- **Secondary ink** (`#5b564d`): reading copy under a headline.
- **Muted ink** (`#857e72`): labels, captions, timestamps, units.

### Named Rules

**The One Object Rule.** Depth is spent on the hero pack. Below the fold a
product window may sit on a shadow because it is an object too. Nothing else is
raised, glazed or blurred for decoration.

**The Material Rule.** Seal red belongs to paper and wax. It is never a button
fill, a link colour or a section background.

## Typography

**Display and body:** Geist, 400 to 600, self-hosted.
**Machine facts:** Geist Mono, 500, for hashes, versions, control IDs and units.

**Character:** a neutral grotesque set tight. Attention comes from scale,
weight and the object beside it, not from a display face. A stencil face was
tried and cut because it read as costume. The wordmark stays sentence case.

### Hierarchy

- **Display** (600, clamp 36–60px, 0.99, -0.04em): the hero claim and the
  closing statement. Two or three lines, sentence case.
- **Headline** (600, clamp 28–48px, 1.02): section titles, usually one sentence
  with a full stop.
- **Title** (600, 17–22px, 1.2): row titles, release titles, question text.
- **Body** (400, 17px, 1.6, 64ch measure): all reading copy.
- **Small** (400, 13.5–14.5px): captions, legal copy, feature lists.
- **Label** (Geist Mono 500, 11.5px): section labels, units, row indices, hash
  fragments.

### Named Rules

**The Tracking Floor.** Nothing goes below -0.04em. Display sits at -0.04em and
body at -0.011em. Tighter than that reads as a poster.

**The Mono Rule.** Mono is for facts a machine produced. Never set prose, a
heading or a sentence in it.

## Layout

A 1200px text container with 20–48px fluid gutters. Full-width media may run to
1440px, which is why the tape and screenshots extend past the text column.
Sections sit on a 96–128px vertical pad.

The hero is a two-column composition at 1024 and up: claim and actions on the
left, the pack on the right. The hero row is at least one viewport tall minus the
nav and the tape. Below 1024 it stacks, claim first, then the pack, then the tape.

The rest of the page alternates paper and fog, with two black bands on the home
page: Enterprise and the closing call. Every composition differs on purpose: a
two-column statement, a four-step row, a numbered manifest, alternating screens,
numeric rows, a three-node boundary, a comparison table, a hash-chain panel, a
fit check, pricing columns, an accordion.

At mobile the page stacks and loses nothing. Tables drop their least important
column, the comparison becomes one block per capability, and the pack scales to
0.78 and hides its three floating cards.

## Elevation & Depth

Depth belongs to objects, and there are only two kinds. The pack sheets use a
warm shadow that reads as paper lifting off a desk:

`0 34px 64px -30px rgba(58,48,34,0.50), 0 14px 26px -18px rgba(58,48,34,0.32)`

The floating cards use a tighter version plus a 8px backdrop blur. Depicted
product windows keep the old neutral shadow:

`0 2px 6px rgba(10,10,11,0.04), 0 24px 60px -24px rgba(10,10,11,0.22)`

Nothing else is raised. Glass is only on the three cards over the pack.

## Shapes

- Buttons and controls: 8px.
- Surfaces, screenshots: 12px.
- Floating cards: 14px.
- Pack sheets: 4px, because paper is sharp.
- Pills are reserved for the hero eyebrow chip, which is a label.

## Motion

Four authored moments, all in the hero, all disabled by `prefers-reduced-motion`:

1. The pack settles from 97% with a 1s ease-out.
2. The seal stamps at 0.75s, overshooting to 0.97 and settling.
3. Three cards drift 5 to 6px on 7 to 9.5s offsets, out of sync.
4. The evidence tape drifts at 120s per loop and pauses on hover.

Everything else is a 180ms colour, border or transform change. Scroll reveals
stay out, because content that waits to be looked at can be missed.

## Components

### Buttons

- **Primary:** ink fill, white label, 15px, 14px 22px, 8px radius. Hover
  lightens to `#2a2a2e`, active scales to 0.985.
- **Ghost:** fog fill, no border, for tertiary actions.
- **Outline:** card fill, `#d2d2d7` border. Used on fog bands.
- **On dark:** white fill with ink text, or a 28% white border.

### The hero chip

Mono 10.5px, paper fill, `#d9d3c7` border, 999px radius. A seal-red block holds
the framework name. It is the only pill on the site.

### Tables

Mono 11px heads over a 1px ink rule, 13–14.5px cells, hairlines between rows,
and an ink rule at the foot. Numerals are tabular. Hover is a 2% warm grey, no
stripes, no cell borders.

### Navigation

A 64px paper bar with a hairline that appears on scroll. The original brand mark
at 26px and the wordmark at 15px. Links at 14px, secondary ink going to ink.
One solid Download button. Below 1024px the links become a full-height paper
panel of 26px titles.

### Signature: The Evidence Pack

Five fanned sheets at 11 degrees of perspective, 372 by 500px, scaled to fit.
The front sheet is the cover of an export: `EVIDENCE PACK / SOC 2`, a timestamp,
`Coverage, sealed.`, `36 /43 evidenced`, host and check count, 43 cells with the
7 open ones hollow, the open IDs in seal red, four verified hashes, the pack
fingerprint and `ED25519 SIGNED`. A wax seal sits over the bottom right. Three
cards float around it: 36 of 43 with a coverage bar, 214 blocks verified, and the
fingerprint.

The object is decorative for screen readers: it is `aria-hidden`, and every fact
in it also appears in the copy or further down the page.

### Signature: The Evidence Tape

A full-bleed strip of what a collection produces: control ID, source and the
first bytes of a hash, separated by hairlines, drifting slowly. It closes the
hero. It is the product's output, printed.

### Signature: The Chain Panel

On the trust page, the live HMAC-SHA256 demo. Editing an entry turns the chip
amber, tints the row warm, and the status line names the entry that broke. It is
the only place where the reader can cause a failure.

## Do's and Don'ts

### Do:

- **Do** keep the hero to one claim and one object.
- **Do** set claims at 36px or larger, weight 600, tracking -0.04em.
- **Do** use azure for links, live state and the NIST gap only.
- **Do** show the product. A real screen beats a paragraph about it.
- **Do** give numbers tabular figures and a mono unit.
- **Do** let paper and rules separate sections, not boxes.

### Don't:

- **Don't** add a gradient, a coloured glow, or a second accent.
- **Don't** use a second typeface, a stencil, or uppercase display.
- **Don't** put an icon tile above a heading.
- **Don't** wrap every section in a card, and don't raise flat content.
- **Don't** animate a section into view.
- **Don't** make the seal red decorative. It marks wax and gaps.
