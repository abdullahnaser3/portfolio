# Portfolio

**Live site:** https://abdullahnaser3.github.io/portfolio/

My portfolio as a working site: five case studies, a design system page, and an Arabic version. Hand-written HTML, CSS and JavaScript, no framework and no build step.

![The portfolio homepage](docs/home.png)

## The problem

A design portfolio usually shows finished screens, and a screen does not show the decision behind it: what the constraint was, what got cut, why the flow has that shape.

So each case study here is built around one decision, and the site says what each piece of work actually is: a self-initiated concept, a client project, or a UI exercise, instead of presenting them all as the same thing.

The second constraint is Arabic. Most of the products I design are Arabic-first, so this site had to treat RTL as a layout decision from the first wireframe rather than a translation pass at the end.

## Screenshots

| Work index | Design system |
| --- | --- |
| ![Work index](docs/work.png) | ![Design system](docs/design-system.png) |

## Tech

- **HTML, CSS and JavaScript.** No framework, no bundler, no build step. What is in the repo is what the browser runs.
- **One stylesheet, `site.css`.** Every colour, type and spacing value is a CSS custom property on `:root`, and components read from those properties, so moving a token moves the whole site.
- **One column**, capped at `--page-max`, with a single breakpoint at 900px for wider screens and a small-screen pass at 520px.
- **Self-hosted fonts** in `assets/` as woff/woff2: Inter for text, Playfair Display for the serif display, Space Mono for labels, and IBM Plex Sans Arabic for the Arabic layer, so nothing depends on a third-party font host.
- **GitHub Pages**, deployed from `main`.

## My role

Design and build, both mine. I designed the flows, the type and colour system and the layouts, and wrote the HTML, CSS and JavaScript that ship them. There was no template, no theme and no developer handoff: keeping design and build in the same hands was the point, because it is the only way to know what a design costs to implement.

## What it proves

- **A design system that is actually used.** The tokens documented on the design-system page are the tokens the site runs on. That is the difference between a system and a style guide nobody follows.
- **Arabic-first / RTL as a design constraint.** The Arabic version is a real layout with its own type scale and mirrored structure, not an overlay on an English page.
- **End-to-end ownership.** The same person made the design decisions and wrote the code that carries them, so the constraints show up on both sides.
- **Writing.** Each case study argues around one decision in plain language, and each one carries an honest label for what kind of work it is.
- **Honest scope.** The site states which work is recent and which years are not published yet, instead of implying a longer record, and every claim still missing evidence is collected on one page rather than filled in.

## Not in this repository

The Ledgerline coded prototype is not published here. Nothing in this repository is a public link to it.
