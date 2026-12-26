---
name: Khushraj Rathod
description: A personal portfolio in the form of a conference pass and program.
colors:
  blue: "#234bfa"
  deep: "#1237da"
  competition: "#2349ef"
  page: "#f8f9fb"
  ink: "#12141b"
  body: "#414652"
  subtle: "#565e70"
  line: "#d9dee7"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(4.2rem, 7.8vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2rem, 3.1vw, 2.65rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-.04em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.22rem"
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: "-.026em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.65
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: ".95rem"
    fontWeight: 600
  hint:
    fontFamily: "Caveat, cursive"
    fontSize: "1.65em"
    fontWeight: 600
    lineHeight: 1
rounded:
  resume: ".65rem"
  contact: ".7rem"
  logo: ".8rem"
  pass: "1.25em"
spacing:
  gutter: "clamp(1.25rem, 6vw, 6rem)"
  space: "clamp(3rem, 5vw, 4.5rem)"
  project-gap: "1.2rem"
components:
  contact:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.contact}"
    padding: "0 1.25rem"
  contact-hover:
    backgroundColor: "{colors.deep}"
  resume:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.resume}"
    padding: "0 1.1rem"
  resume-hover:
    backgroundColor: "{colors.blue}"
  navigation:
    textColor: "{colors.ink}"
    backgroundColor: "{colors.page}"
  project:
    textColor: "{colors.ink}"
    padding: "1.75rem 0"
  coverage:
    backgroundColor: "{colors.competition}"
    textColor: "{colors.white}"
  pass-back:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.pass}"
    padding: "2.9em 1.8em 2em"
    height: "26.3em"
---

# Khushraj Rathod’s design system

## Overview

**The conference pass and program**

A portrait hangs from the masthead on a woven strap. The blue asterisk on the pass repeats the mark beside the name in the navigation. A handwritten invitation makes the pass feel like something a visitor can pick up.

Below the introduction, the page reads like a printed program. Strong headings, fine rules and aligned dates make the entries easy to scan. The medal casts a shadow across a blue field that marks the competition result.

**Key characteristics**

- Cool paper and cobalt accents
- Heavy, tightly spaced names and titles
- Ruled entries with tabular dates
- Tangible pass and medal

## Colors

### Primary

- **Cobalt** (#234bfa) marks the period after the surname, the asterisk, the contact action, project symbols and the pass reverse.
- **Deep cobalt** (#1237da) marks hovered links and the contact hover state.
- **Competition blue** (#2349ef) fills the full-width results section.

### Neutral

- **Paper** (#f8f9fb) continues through the masthead and program.
- **Ink** (#12141b) anchors headings, navigation and the résumé action.
- **Graphite** (#414652) carries paragraph text.
- **Slate** (#565e70) distinguishes dates, notes and outbound arrows.
- **Rule** (#d9dee7) separates sections and rows.
- **White** (#ffffff) carries labels on filled actions and headings on blue.

**The Focus Rule.** Outline keyboard focus in cobalt with a 3px stroke and 5px offset. Switch to white inside the competition section.

## Typography

Manrope, sans-serif, carries the program. Caveat, cursive, appears in the handwritten pass hint alone.

### Hierarchy

- **Display** sets the two-line name at 800 with tight leading. At 42rem and below it scales from 3.5rem to 4.5rem with .98 leading.
- **Headline** uses 800 with 1.15 leading for section names. The competition heading expands to 4.4rem with 1.03 leading on wide screens.
- **Title** sets entries at 800 with 1.35 leading and drops to 1.125rem on small screens.
- **Body** uses 500. Introductory text spans up to 26.6em with 1.6 leading. Project descriptions use .96rem with the same leading.
- **Label** uses 600 and tabular numerals for dates. Navigation uses 650 and prominent links use 700.

## Layout

Center a 68rem maximum column between fluid gutters. Give sections 3rem to 4.5rem of vertical padding. Split the introduction 56/44, projects into equal columns with a 6% gap and the competition section 60/40. Workshops start with a 42% text column and a 6% gap.

At 62rem tighten horizontal gaps. At 52rem move navigation under the masthead controls and reduce the pass to 13.3rem wide. At 42rem stack the pass above the centered introduction, use gutters of 1.2rem to 2rem, move dates below roles and stack the program columns. At 27rem show social icons alone beside the contact action.

## Elevation & Depth

**The Physical Objects Rule.** Give the strap, pass and medal cast shadows. Keep program rows and controls flat.

The pass combines a shallow bevel and three soft shadows (`inset 0 -2px 1px #0002, inset 0 1px 1px white, .12em .22em .32em #12121218, .6em 1em 1.7em #14141421, 1.25em 2em 3em #11111110`). The strap and medal use drop shadows that follow their silhouettes.

## Shapes

Round filled actions slightly and keep row edges square. Use 1px rules between entries. Scale the pass corners, punched slot, inset portrait and round foil seal relative to the pass width. Draw line icons with round joins and caps.

## Components

**Navigation** pairs the asterisk and wordmark with section links and a dark résumé link. Section links turn deep cobalt on hover. The compact menu toggles between menu and close icons and reveals a two-column link grid at 42rem and below.

**Contact and résumé** pair a white label with a line icon. The contact action starts at 48px minimum height and darkens on hover. The résumé starts at 43px and turns cobalt on hover.

**Conference pass** rests at 8 degrees. Pressing changes the grab cursor to grabbing. A horizontal drag swings the pass on release. Activation flips it to the result and updates its accessible name. Hide the hint when disabled, moving or flipped. Reduced motion keeps the instant face change and skips the swing.

**Project links** make the whole ruled row interactive. A cobalt icon leads the title and description. The heading and trailing arrow turn deep cobalt on hover.

**Coverage disclosure** uses a white summary and a rotating chevron. Hover underlines the label. Opening reveals three columns of links above the mobile breakpoint.

## Do's and Don'ts

### Do

- **Do** align dates with tabular numerals and keep role notes under their titles on wide screens.
- **Do** keep the pass proportions tied to a single width using 20em across and 26.3em high.

### Don't

- **Don't** give project or workshop rows cast shadows. Separate them with 1px rules.
- **Don't** animate the pass flip or swing when reduced motion is requested.
