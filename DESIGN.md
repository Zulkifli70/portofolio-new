---
name: Zulkifli Firdausi Portfolio
description: A dark, motion-led 3D museum portfolio for a frontend developer and UI/UX designer.
colors:
  paper: "#ededed"
  card: "#f5f5f5"
  ink: "#262626"
  ink-deep: "#171614"
  muted: "#5f5f5f"
  line: "#7f7f7f"
  line-strong: "#5f5f5f"
  museum-bg: "#08080b"
  museum-panel: "#101116"
  accent: "#b7791f"
  accent-strong: "#b7791f"
  accent-hover: "#9a5b13"
typography:
  display:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "clamp(3rem, 11vw, 9.5rem)"
    fontWeight: 800
    lineHeight: 0.78
    letterSpacing: "-0.06em"
  headline:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 6vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.8vw, 1.35rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0em"
  body:
    fontFamily: "Neuton, Georgia, serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "SpaceGrotesk, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.12em"
  ui:
    fontFamily: "SpaceGrotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "4px"
  full: "50%"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1.25rem"
  xl: "2rem"
  pad: "clamp(1rem, 3vw, 2.5rem)"
  gutter: "clamp(1rem, 2vw, 1.6rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.line-strong}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.1rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.2rem 0.7rem"
  dock:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "0.25rem"
    height: "44px"
  project-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "clamp(0.6rem, 1.2vw, 0.85rem)"
  tech-bubble:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    size: "clamp(6rem, 13vw, 9rem)"
  tech-bubble-hover:
    backgroundColor: "#e6e6e6"
  contact-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: "0"
---

# Design System: Zulkifli Firdausi Portfolio

> Active product direction: Dark Museum. The earlier Ink-and-Paper notes below describe a retired portfolio direction; the 3D museum interface and its gold wayfinding accent are current.

## Overview

**Creative North Star: "The Night Museum"**

The portfolio is a dark 3D gallery. Near-black surrounds, quiet charcoal panels, and precise gold wayfinding make the work feel like exhibits in a night museum. Warm gold is reserved for the active station, waypoint labels, focus states, and primary actions; project imagery remains the broad source of color. Syne gives exhibit titles a distinctive voice, and Space Grotesk keeps navigation and small interface copy clear.

Motion provides spatial orientation through the museum corridor and project inspection. Camera movement and modal transitions remain controlled, with reduced-motion support preserving all portfolio content and actions.

**Key Characteristics:**
- Dark gallery chrome with warm-gold wayfinding and neutral reading text.
- Syne exhibit titles with Space Grotesk navigation, metadata, and descriptions.
- Compact charcoal waypoint panels with a clear title, readable description, and grouped actions.
- Compact rectangular controls; gold fill marks primary actions, gold text marks active location.
- Fixed HUD with a top status bar, waypoint panel, and bottom station navigation.
- Signature interaction: a scroll-driven camera route through the exhibit corridor.
- Reduced-motion support is part of the product, not an enhancement.

## Colors

The dark museum palette uses a restrained gold accent for navigation and actions.

### Primary
- **Museum Night** (#08080b): the full-screen gallery field.
- **Exhibit Charcoal** (#101116): waypoint card and exhibit surfaces.
- **Gallery Gold** (#b7791f): station indicator, waypoint label, selected details, and focus outline.
- **Action Gold** (#b7791f): primary action fill with white text; hover shifts to #9a5b13.

### Neutral
- **Near-black** (#08080b): background and navigation chrome.
- **Charcoal** (#101116): panels; stone-800 / stone-700 distinguish tags and borders.
- **Warm white** (#f5f5f4): titles and primary copy.
- **Muted gray** (#a8a9b1): supporting copy, metadata, and inactive controls.

### Named Rules
**The Wayfinding Accent Rule.** Blue identifies active location, focus, and primary action. It does not color paragraphs or every decorative element.

**The Contrast Rule.** Primary gold buttons use white text. Neutral copy stays neutral, and visible keyboard focus uses the same gallery gold.

## Typography

**Display Font:** Syne (with system-ui, sans-serif)
**Body Font:** Neuton (with Georgia, serif)
**UI / Label Font:** SpaceGrotesk (with system-ui, sans-serif)
**Loader Accent:** Fraunces (with Georgia, serif), outline wordmark only

**Character:** A wide geometric display face at poster scale, a bookish old-style serif for sentences, and a neutral grotesk for the small print. The pairing reads printed rather than app-like: headlines are set tight and heavy, body copy is set open and calm, labels are small and tracked out.

### Hierarchy
- **Display** (800, `clamp(3rem, 11vw, 9.5rem)`, 0.78, -0.06em): the home name and loading wordmark, set as stacked lines that fill the available width.
- **Headline** (600, `clamp(2.2rem, 6vw, 5.5rem)`, 0.95, -0.03em): view titles such as "Let's Connect!" and the page-transition label.
- **Title** (600, `clamp(1.05rem, 1.8vw, 1.35rem)`, 1.15): project card titles, modal titles, and experience company names (which scale to `clamp(1.3rem, 2.6vw, 1.9rem)`).
- **Body** (400, 1.15rem, 1.45): Neuton for project descriptions, experience responsibilities, feature lists, and the about text (`clamp(0.95rem, 1.35vw, 1.3rem)`, 1.35).
- **Label** (500, 0.72rem, 0.12em, uppercase): indexes, status, metadata labels, and tags; the smallest step is 0.65rem for badges.
- **UI** (400, 1rem, 1.4): Space Grotesk carries dock links, hints, and general interface copy.

### Named Rules
**The Scale Contrast Rule.** Type is either poster (8–11vw) or print (0.65–1.35rem). A mid-size hero between roughly 2.5rem and 8vw is out of system and competes with the wordmark.

**The Tracking Rule.** Display tightens (-0.03 to -0.06em); labels open up (0.04–0.12em). Never reverse the two.

**The One Accent Rule.** Fraunces appears only in the loading screen's outline wordmark. It is not promoted into page typography.

## Layout

The app is a fixed shell: `100dvh`, flex column, header first, a single scrolling `.app-body`, then a fixed dock bottom-center and a fixed site mark bottom-left. The document body does not scroll. Every view pads with `var(--pad)` (`clamp(1rem, 3vw, 2.5rem)`) plus `env(safe-area-inset-*)` on fixed edges.

- **Home:** two-column grid (`0.8fr / 1.2fr`), intro right-aligned at 38ch in the upper right, name across the bottom in two lines (second line right-aligned). A 1px rule sits above the name stage.
- **Projects:** full-bleed horizontal track with a 4rem mask fade at both edges. The track is pinned and driven by Lenis/ScrollTrigger; the centered card sits at scale 1 and opacity 1 while neighbors fall to 0.84 / 0.6. Card width is `min(92vw, 48rem, 80dvh)`.
- **Experience:** full-width ruled rows, number + company + period on one baseline, three metadata columns, then a numbered Neuton list.
- **Tech:** a free stage of circular tiles laid out on a computed grid, draggable and collidable.
- **Contact:** vertically centered left-aligned stack of display-scale links with 2px underlines.

**Responsive behavior:** at ≤860px the home collapses to one column (name at the bottom), and the project modal becomes one column with a 16/9 main image. At ≤640px the dock becomes a 2.75rem burger that opens a three-column menu, project arrow buttons appear, and the gallery card narrows to `min(84vw, 45rem, 74dvh)`. At ≤520px the home name steps down one size. Safe-area insets are applied at every fixed edge.

### Named Rules
**The One Screen Rule.** The page itself never scrolls. The shell stays fixed and only the view's body scrolls; chrome never scrolls away.

**The Safe-Area Rule.** Every fixed or full-bleed edge accounts for `env(safe-area-inset-*)`. Full-bleed is never edge-to-edge on a notched device.

## Elevation & Depth

Flat by design. There is no `box-shadow` anywhere in the system, at rest or on hover. Depth is conveyed by a single tonal step (Newsprint Gray → Soft Paper), 1px pencil hairlines, ink/paper inversion, scale and opacity in the horizontal gallery, and a flat `rgba(0, 0, 0, 0.55)` scrim behind the project modal. The page transition is a full-screen ink plate, not a shadowed layer.

### Named Rules
**The Flat-By-Default Rule.** No shadows, glows, or blur. If two things need separation, use a hairline or one tonal step; if one needs emphasis, invert it or scale it.

**The Motion-Is-Depth Rule.** Tactility comes from movement (wipe, FLIP, proximity scale, inertia), never from lighting effects.

## Shapes

Every rectangle uses the same 4px radius (`0.25rem`): buttons, chips, dock, cards, image frames, modal, close button, site mark. The only circles are the tech bubbles and the tiny burger dots (50% / 1px radius). Borders are 1px Pencil Rule, with 2px Graphite Ink reserved for contact-link underlines and 1px for the active dock underline. Images clip to the 4px radius with `overflow: hidden`. The silhouette is printed and square-shouldered: no pills, no 12–24px soft radii, no asymmetric corners.

### Named Rules
**The One Radius Rule.** Rectangles get 4px. Circles get 50%. No other corner value is introduced.

## Components

### Buttons
- **Shape:** 4px radius, 1px Graphite Ink border, inline-flex with a 0.45rem gap for the arrow glyph.
- **Primary:** Graphite Ink fill with Newsprint Gray text, 0.6rem × 1.1rem padding, 0.85rem Space Grotesk at 600. Hover shifts the fill to Faded Graphite; no shadow, no lift.
- **Ghost:** transparent fill, Graphite Ink text and border. Hover inverts to ink fill with paper text.
- **Focus:** global 2px Graphite Ink outline with 3px offset; never a colored ring.

### Chips
- **Style:** 1px Pencil Rule border, 4px radius, 0.2rem × 0.7rem padding, 0.72rem label at 0.06em tracking; status badges use 0.65rem and uppercase ink text.
- **State:** tags are static; status badges stay outlined and uppercase. No filled or colored chips exist.

### Cards / Containers
- **Corner Style:** 4px radius on the card and on the image frame inside it.
- **Background:** Soft Paper card on Newsprint Gray page; the image frame falls back to Newsprint Gray.
- **Border:** 1px Pencil Rule; hover and focus-visible shift the card border to Graphite Ink.
- **Internal Padding:** `clamp(0.6rem, 1.2vw, 0.85rem)` with a `clamp(0.65rem, 1.2vw, 0.9rem)` internal gap.
- **Motion:** the arrow translates 2px on hover; the image scales 1.04 inside its frame. No card lift or shadow.

### Inputs / Fields
None implemented. There are no form fields in the product; the only input-like affordance is the copy-to-clipboard email button.

### Navigation
- **Dock:** fixed bottom-center, Soft Paper fill, 1px Pencil Rule border, 4px radius, 0.25rem padding. Links are 0.72rem Space Grotesk at 0.04em tracking, minimum 44px tall, Faded Graphite at rest.
- **Active:** Graphite Ink at 600 with a 1px underline inset 0.85rem from each side.
- **Hover / Focus:** full ink fill with paper text; the active underline flips to paper.
- **Mobile (≤640px):** the dock becomes a 2.75rem square burger with three 15px × 1.5px ink lines, animating to an X with `cubic-bezier(0.16, 1, 0.3, 1)`. The menu opens as a three-column Soft Paper panel above it.
- **Site mark:** fixed bottom-left 2.75rem square, 1px Faded Graphite border, 4px radius, "ZF" in Syne 0.8rem/700 at -0.04em; hover inverts to ink fill.

### Signature Components
- **Entry loader:** stacked Syne solid wordmark plus Fraunces outline wordmark at `clamp(3rem, 11vw, 9.5rem)`, letters staggered 0.045s, a 1px rule whose ink fill scales over 1s, then the whole screen lifts -100% over 1.1s. Total hold is 4.5s.
- **Page transition:** a canvas grid of ~72px cells filled in randomized order with Transition Ink, 0.55s `power2.inOut` in and out, with the target page name in Syne `clamp(2.4rem, 8vw, 7rem)` held between.
- **Horizontal project gallery:** pinned track, Lenis smooth scroll, proximity-driven scale and opacity written with transforms only. The card opens a FLIP modal that expands from the clicked card's rect (0.52s `power3.out`) and collapses back (0.42s `power3.inOut`).
- **Tech bubbles:** circular Soft Paper tiles with 1px Pencil Rule borders, draggable with inertia (edge resistance 0.85, throw resistance 1600, max duration 1.2s) and pairwise collision resolution.
- **Contact links:** display-scale Syne links with a 2px ink underline; hover fades text and underline to Faded Graphite. The email control copies to clipboard and swaps the copy icon for a check with a "Copied" label for 500ms.

## Do's and Don'ts

### Do:
- **Do** reserve gold for wayfinding, focus, and primary actions.
- **Do** pair primary gold fills with white text.
- **Do** use Syne for exhibit titles and Space Grotesk for navigation and UI copy.
- **Do** keep waypoint descriptions at readable size with relaxed line height.
- **Do** keep controls at least 44px tall and preserve visible focus outlines.
- **Do** respect `prefers-reduced-motion` while keeping all portfolio content and actions reachable.

### Don't:
- **Don't** use gold for long-form copy or apply it to every control.
- **Don't** mix gold with a competing blue accent.
- **Don't** use oversized pill-shaped panels or large shadows for routine separation.
- **Don't** shrink waypoint descriptions to microcopy size.
- **Don't** animate filter, blur, or drop-shadow per frame; animate transform and opacity only.
