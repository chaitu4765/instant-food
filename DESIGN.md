---
name: Manna Foods
description: Dusty purple, charcoal, and gold frame Manna foods and a complete kinetic editorial page.
colors:
  charcoal: "oklch(0.2946 0.0115 308.03)"
  dusty-purple: "oklch(0.5347 0.0644 303.74)"
  gold: "oklch(0.8487 0.1508 81.27)"
  paper: "oklch(0.9533 0.0135 314.76)"
  form-surface: "oklch(0.3467 0.0289 304.81)"
  muted-paper: "oklch(0.8183 0.0271 310.35)"
  purple-tint: "#d9cee6"
  divider: "rgb(243 237 246 / .2)"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "58px"
    fontWeight: 500
    lineHeight: 0.99
    letterSpacing: "-0.025em"
  display-serif:
    fontFamily: "Bodoni Moda, serif"
    fontWeight: 400
    lineHeight: 0.99
  body:
    fontFamily: "Work Sans, sans-serif"
    fontSize: "22px"
    lineHeight: 1.48
    letterSpacing: "0.012em"
  product-title:
    fontFamily: "Work Sans, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    letterSpacing: "-0.025em"
  hero-display:
    fontFamily: "Poppins, Archivo, sans-serif"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  header:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
rounded:
  square: "0px"
  hero-photo: "18px"
  hero-inner-desktop: "6px"
  hero-inner-phone: "10px"
  field: "6px"
  form: "18px"
  pill: "30px"
  circle: "50%"
spacing:
  field: "13px"
  gutter: "24px"
  scene-gap: "100px"
  mobile-scene-gap: "60px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "17px 24px"
  input:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "13px"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "12px 20px"
  filter-selected:
    textColor: "{colors.gold}"
  product-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.square}"
  hero-tab:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    height: "44px"
---

# Design System: Manna Foods

## Overview

**Creative North Star: "The Everyday Food Editorial"**

The opening uses dusty-purple product slides below a charcoal header. The long page beneath reads as a food editorial: charcoal ground, pale paper text, gold actions, alternating photography, oversized typography, and short narrative pauses. The current implementation renders 26 scenes after the hero, preserving the complete editorial sequence.

This records the authorized redesign. The old olive orbit system is superseded on the homepage. Live Framer Motion recreates the reference's motion vocabulary with Manna food content; proprietary branded footage is not reproduced. Generated Remotion files are archived in `motion/samosa-opening/rendered/`; no opening video is mounted by the current homepage.

**Key Characteristics:**

- Dusty-purple food slides before a charcoal editorial sequence.
- Archivo headlines paired with Bodoni Moda serif lines.
- Work Sans narrative copy and sparse gold interactions.
- Scroll reveals, moving poster compositions, and draggable food cards.

## Colors

The user selected the first "NEW WAX" theme, Dusty Purple / Charcoal / Gold, from [the supplied palette reel](https://www.instagram.com/reel/Df59M7It2ER/). The recorded values are approximate visual matches, not extracted original palette swatches. Source CSS defines six global colors in OKLCH; `framer/theme.json` records their hexadecimal equivalents.

### Primary

- **Dusty Purple:** hero stage and supporting surfaces, varied subtly between the four foods.
- **Gold:** contact actions, selected product filters, focus rings, hero underline, and typographic panels.

### Neutral

- **Charcoal:** shared navigation, editorial canvas, footer, contact page, and field fill.
- **Paper:** editorial text, product image panels, and hero photo frame.
- **Muted Paper:** descriptions, supporting copy, and contact details.
- **Form Surface:** a lighter purple-charcoal tone gives the enquiry panel depth without a heavy shadow.
- **Purple Tint:** local supporting poster backgrounds.
- **Divider:** translucent paper strokes on dark surfaces, rather than an opaque gray border.

Hero slides use nearby purple shades. Editorial posters also vary purple tints with gold and paper. The food word behind the hero photograph stays white.

## Typography

**Display Font:** Archivo, sans-serif fallback. **Serif display partner:** Bodoni Moda, serif fallback. **Body Font:** Work Sans, sans-serif fallback.

Kinetic headings are uppercase with near-solid line spacing. The serif line changes the texture rather than introducing another hierarchy. Narrative copy uses a readable two-column editorial measure. Poster titles also use Barlow Condensed. The hero uses locally hosted Poppins; the shared header retains Sora for its wordmark and Manrope for navigation.

Kinetic headings default to the frontmatter display size, with statement headings at (55px). Below a (600px) component width, these scale to (65%) of their configured size. Narrative text is (22px), reducing to (19px) at the intermediate breakpoint and (18px) on phones. The introduction has its own (20px) desktop and (17px) phone copy. Product names reduce to (15px) on phones. Large hero words scale with container width.

## Layout

The full-width hero uses dynamic viewport units (100dvh), with a centered photo, oversized food name, top food tabs, and bottom arrows, pause control, and a gold range link. Its own mobile threshold is a container width of (700px). Desktop minimum height is (650px); phone minimum is (620px).

The editorial body alternates 26 intro, media, narrative, statement, product, and ending scenes from the scene data. Media is constrained to (1120px), with a (24px) outer gutter per side and (100px) separation; joined type scenes touch their neighbors. Narrative sections use a narrow title column and wide body column, with large vertical pauses. Products use three columns, reducing to two at (640px). Contact stacks from information and form columns to one column.

CSS responds at (1000px) and (640px). Phone media extends to the edges; scene gaps become (60px). Product image panels are (245px) tall on desktop and (165px) on phones. The shared navigation, contact page, and footer use charcoal.

## Elevation & Depth

The editorial uses overlapping, rotated poster planes with soft dark shadows and scroll parallax. The interactive deck uses perspective and rotation. The hero photograph sits in a paper frame with a soft ambient shadow. Product panels remain flat and square; contact fields use small rounded corners on the lighter form surface. Depth belongs to the moving editorial compositions rather than every content block.

## Shapes

Editorial product panels and filters stay square. Contact fields use small curves (6px), the form container broader curves (18px), and gold actions pill shapes. Hero arrows are circular. Fine alpha dividers organize the dark body.

**The Concentric Frame Rule.** The hero's inner photo radius equals the frame radius minus its padding: desktop (18px - 12px = 6px), phone (18px - 8px = 10px). Apply this rule to this nested photo frame rather than forcing a universal radius on unrelated panels.

## Components

### Buttons

Gold pills lead to contact and enquiry preview. The range expansion uses a square paper-on-charcoal outline, filling paper on hover. The shared header uses a compact gold button. Focus remains visible; editorial and hero controls use gold focus outlines.

### Chips

Product categories are flat text filters with a gold underline and gold type when selected. They do not use the former filled olive chip treatment. Hero food tabs similarly show a moving underline for the selected product.

### Cards / Containers

Food product panels have paper image grounds and circular gold enquiry arrows. Poster compositions layer food images and expressive display type. The draggable deck changes position, rotation, and scale with selection. The product wall has six food links, with three columns on desktop and two on phone.

### Inputs / Fields

Contact fields have small rounded corners, charcoal fill, paper text, and translucent paper strokes. The form sits on a lighter dark surface. Labels sit above each field. The form creates a local enquiry preview and optional text download. It sends no message. No visual specification here establishes demo contacts or product descriptions as verified business facts.

### Navigation

Homepage and contact share a charcoal header with compact text links, a leaf wordmark, and gold enquiry action. The mobile menu expands below the header. Its open/close icons crossfade through a brief blur. Menu and pause icon strokes use a light weight (1.7), consistent with adjacent control type. Product enquiry links carry the selected product into the contact form.

### Live food motion

The purple hero wipes between four products, with a sliding food word and floating photograph. It supports tabs, arrows, keyboard, swipe, pause, and automatic advancement while visible. Manual interaction delays automatic changes. Reduced motion disables automatic cycling and transition animation. The pause/play icon fades and blurs over (150ms) when its state changes, with a zero-duration reduced-motion alternative.

Editorial scenes use original food poster compositions, scrolling type, parallax collage, a screen-like food panel, draggable deck, food wall, and contact ending. The exact screen heading requested for deletion is removed without removing the surrounding screen panels. Kinetic words rotate from (-60deg) to (0deg) over (1.6s); body reveals rise (20px) and fade over (1.8s). See `.impeccable/motion-notes.md` for measured easing and implementation limits.

## Do's and Don'ts

### Do:

- Do preserve the complete editorial scene sequence and its Manna food content.
- Do keep the dusty-purple hero distinct from the charcoal editorial body.
- Do retain keyboard focus, motion controls, and reduced-motion behavior.
- Do retain image provenance and identify the business content as demo material.
- Do preserve natural photo colors with normal blending.

### Don't:

- Don't reintroduce the opening video into the runtime page.
- Don't replace food imagery with the reference's branded footage or smoothie content.
- Don't remove other editorial sections when changing a single panel heading.
