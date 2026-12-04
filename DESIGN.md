---
name: Sai Chithra Impex India
description: Quiet, editorial website for a leather goods manufacturer and exporter.
colors:
  ivory: "#f6f1e9"
  cream: "#ede4d6"
  parchment: "#d9cbb5"
  espresso: "#2a1d15"
  espresso-soft: "#4a382b"
  muted: "#6e5d4e"
  cognac: "#91552b"
  tan: "#c08a5b"
  gold: "#b08d57"
  night: "#17110d"
  night-2: "#211812"
  ivory-dim: "#b9a994"
  error: "#8a2c1c"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.75rem, min(7vw, 11svh), 6rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.5rem, 5vw, 4.75rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.125rem, 3.8vw, 3.75rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.4vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.2em"
rounded:
  none: "0px"
  field: "2px"
spacing:
  gutter-sm: "1.5rem"
  gutter-md: "2.5rem"
  gutter-lg: "4rem"
  section-sm: "6rem"
  section-lg: "8rem"
  header-sm: "72px"
  header-lg: "88px"
components:
  button-primary:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cognac}"
    textColor: "{colors.ivory}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.ivory}"
  button-light:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 40px"
    height: "56px"
  button-light-hover:
    backgroundColor: "{colors.tan}"
    textColor: "{colors.night}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.espresso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.ivory}"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.espresso}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 0"
---

# Design System: Sai Chithra Impex India

## Overview

**Creative North Star: "The Workshop Ledger"**

The site reads like a well-made house book from a leather workshop: wide paper margins, large light serif headings with one italic phrase, small tracked labels, thin gold rules and still photographs of hands, hides and finished goods. It persuades sourcing teams at fashion houses and private-label brands through calm and precision, not spectacle. Density is low: one idea per section, with plenty of space around it.

Motion is slow, quiet and handbag-led ("the stitch and the reveal"): one main moving element per screen. Headings and blocks fade up 14px once as they enter, page titles slide up from a mask, and each new page fades up 12px. Photo frames open upward like a bag flap (lid reveal); progress and timelines are a gold saddle-stitch line that sews itself in; the hero photo settles with a slow zoom-out and, on scroll, draws in to a framed picture; framed photos drift a few percent (parallax, tablet and desktop only); on Products, cards glide when filtered and the card photo grows into the product panel (View Transitions). Nothing loops except the client-name marquee, which can be paused. No cursor effects, gradients or 3D. The ivory/cream background, the italic serif display lines and the logo marquee are the owner's choices and stay.

**Key Characteristics:**
- Ivory paper and night-brown sections in alternation; one accent (cognac on light, tan on dark).
- Cormorant Garamond for display, with one italic line per heading; Manrope for everything else.
- Sharp corners, 1px rules, no shadows, no glass, no gradients except photo scrims.
- Photography with a single local scrim; parallax only inside frames (±4%), hover zoom no more than 2.5%.
- Every placeholder stays visibly bracketed (`[CITY]`, `[CLIENT NAME]`) until real content arrives.

## Colors

A warm, low-saturation leather palette: paper neutrals, two browns for ink, and a single cognac accent.

### Primary
- **Cognac** (#91552b): links, small labels, active filter accents, the italic line of headings on light surfaces, focus rings. 5.3:1 on ivory, 4.7:1 on cream.

### Secondary
- **Tan** (#c08a5b): the accent's role on dark surfaces: italic heading lines, focus rings and hover fills on night.
- **Gold** (#b08d57): decoration only, as 1px rules, map arcs and pins, quote marks, the monogram ring. Never a fill and never text.

### Neutral
- **Ivory** (#f6f1e9): the page.
- **Cream** (#ede4d6): alternate sections and image placeholders.
- **Parchment** (#d9cbb5): hairlines and borders on light surfaces.
- **Espresso** (#2a1d15): text, primary buttons, the active filter chip.
- **Espresso Soft** (#4a382b): secondary text where espresso is too heavy.
- **Muted** (#6e5d4e): body copy on light surfaces.
- **Night** (#17110d) and **Night 2** (#211812): dark sections, footer, intro, mobile menu.
- **Ivory Dim** (#b9a994): body copy on night.
- **Error** (#8a2c1c): form error text only.

### Named Rules
**The One Accent Rule.** A screen uses cognac (on light) or tan (on dark), never both, and only for small elements. Its rarity is the point.

**The Gold Is a Line Rule.** Gold appears as a 1px rule, a dot or a stroke. It is never a background or a text colour.

## Typography

**Display Font:** Cormorant Garamond 300/400, upright and italic (with Georgia, serif)
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** A light, high-contrast book serif set large, against a plain geometric sans set small and tracked. The serif carries the voice; the sans carries the facts.

### Hierarchy
- **Display** (300, clamp(2.75rem, min(7vw, 11svh), 6rem), 1.05): page titles in the heroes and the closing call to action.
- **Headline** (300, clamp(2.5rem, 5vw, 4.75rem), 1.05): section headings (the `.h1` class on h2 elements).
- **Title** (300, clamp(2.125rem, 3.8vw, 3.75rem), 1.05): form and dialog headings.
- **Subtitle** (400, clamp(1.5rem, 2.2vw, 2rem), 1.15): card and step headings.
- **Lead** (400, clamp(1.125rem, 1.4vw, 1.3rem), 1.6, max 60ch): the paragraph under a page title.
- **Body** (400, 1rem, 1.7, max 72ch): running text.
- **Label** (600, 0.75rem, 0.2em tracking, uppercase, 1.4): navigation, buttons, field labels, small section labels.

### Named Rules
**The One Italic Line Rule.** Each heading has exactly one italic line (usually the last), in cognac on light or tan on dark. Never italicise body copy for emphasis.

**The Measure Rule.** Paragraphs stay under 72ch and leads under 60ch; headings balance their lines (`text-wrap: balance`) and paragraphs avoid orphans (`text-wrap: pretty`).

## Layout

One container (`.container-luxe`): max width 1400px, centred, with a gutter of 1.5rem on phones, 2.5rem from 768px and 4rem from 1024px. Sections use one rhythm (`.section-y`): 6rem top and bottom, 8rem from 768px. The gap from a section intro to its content is 4rem, 5rem from 768px. The fixed header is 72px tall, 88px from 1024px; content starts below it.

Desktop layouts use a 12-column grid: intros split 7/5 (heading, then a short paragraph aligned to its baseline), editorial rows split 7/5 or 6/6. Intros vary on purpose: some split, some centred and stacked, some with a large numeral. Below 768px everything is one column, the process track becomes a stacked list, and the catalogue filters scroll sideways with a fading right edge.

Sections below the fold use `content-visibility: auto`, so the first screen renders without laying out the whole page.

## Elevation & Depth

The system is flat. There are no shadows. Depth comes from tone: ivory and cream sections alternate with night sections, photographs carry a single local scrim behind their text, and a faint paper grain (opacity 0.18) sits behind all content, never over photos or text. The scrolled header is a solid ivory bar with a parchment hairline, not glass.

### Named Rules
**The Flat Paper Rule.** Surfaces never float. If something needs separating, use a 1px rule or a change of section tone.

## Shapes

Corners are square everywhere (0px), including buttons, cards, images and dialogs; the one round form is the small circular arrow marker on collection cards. Form fields have a 2px radius on an underline-only style. Rules are 1px: parchment on light, gold at 25–60% opacity on dark. Images are clipped to fixed aspect ratios (4/5, 3/4, 4/3, 7/6) so grids stay calm.

## Components

### Buttons
- **Shape:** square (0px), at least 48px tall (56px large, 44px small).
- **Primary (solid):** espresso fill, ivory label text; hover turns the fill cognac over 500ms.
- **Outline:** 1px espresso/30 border, espresso text; hover fills espresso with ivory text.
- **Light / Outline-light:** the same pair for dark surfaces (ivory fill, or 1px ivory/40 border); light hover fills tan.
- **Focus:** a 2px cognac outline offset 3px (tan on dark surfaces).
- **Disabled:** 50% opacity, no pointer events; the enquiry button reads "Sending…" while busy.

### Chips (catalogue filters)
- **Style:** label type, 44px tall, no border; espresso text, hover cognac.
- **State:** the selected chip is espresso-filled with ivory text and `aria-pressed="true"`; each chip shows its count.

### Cards / Containers
- **Corner Style:** square.
- **Background:** none. Product and collection cards are an image on a cream placeholder, then text below; no box.
- **Shadow Strategy:** none (see Elevation).
- **Border:** lists of equal items use rules between rows rather than boxed cards (certifications).
- **Hover:** the image scales to 1.025 over 1.6s; the title takes the cognac colour.

### Inputs / Fields
- **Style:** transparent, underline only (1px espresso/25), label above in label type. Selects carry a thin chevron.
- **Focus:** the underline turns cognac.
- **Error:** the message appears under the field in the error colour, linked with `aria-describedby`; focus moves to the first invalid field on submit. A failed send keeps every value and says how else to reach the team.

### Navigation
- **Desktop:** centred label-type links with an underline that draws from the left on hover; the current page keeps its underline. Transparent over the hero, solid ivory once scrolled.
- **Mobile:** a 44px menu button opens a full-screen night curtain (0.6s) with large serif links that rise in turn; Escape closes it and the page behind is inert.
- **Footer:** night background, label-type headings in tan, links at least 44px tall on touch screens.

### Marquee (signature)
Client names in tracked serif capitals scroll slowly (50s per loop) between two parchment rules. It pauses on hover, on keyboard focus and with its own Pause control, and stays still under reduced motion.

### Page title (signature)
Each line of the display heading slides up from its own mask (1.2s), the lead and buttons fade up after it, all in CSS, so the title never waits for JavaScript. On the first visit of a session a 1.7s intro (monogram and name on night) lifts away as the title arrives.

## Do's and Don'ts

### Do:
- **Do** keep one accent per screen: cognac (#91552b) on light, tan (#c08a5b) on dark.
- **Do** give every heading exactly one italic line and keep the rest upright.
- **Do** use `.container-luxe` and `.section-y` for every section, and a 4rem/5rem gap from intro to content.
- **Do** keep touch targets at least 44px, focus rings visible (2px, offset 3px), and motion to opacity and short transforms.
- **Do** keep placeholders bracketed and visible (`[CITY]`, `[CLIENT NAME]`) until the owner replaces them.
- **Do** honour reduced motion: no travel, no marquee, no intro, no page fade, no parallax, frames shown open and stitch lines complete; colour changes stay.

### Don't:
- **Don't** add shadows, glass blur, rounded corners or gradient fills.
- **Don't** put grain, overlays or text effects over photographs; one scrim behind text is the limit.
- **Don't** add a second competing motion to a screen, move photos outside their frames, or zoom beyond 1.025 on hover. Hover image swaps are for collection tiles only.
- **Don't** add decorative numbering (01–06) unless the sequence carries meaning, as the six process steps do.
- **Don't** use stock photos showing third-party brand names or logos.
- **Don't** add kicker labels above headings; the heading stands alone.
