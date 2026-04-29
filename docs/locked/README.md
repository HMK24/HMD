# docs/locked/

> **Files in this folder are locked.** They are reference materials that should not be edited without explicit instruction from the project owners.

## What's in here

### `prototypes/`
Hand-tuned HTML mockups that defined the visual design system. The Astro implementation must match these visually. They serve as the canonical reference for:
- Component layout
- Spacing
- Typography choices
- Color usage
- Hover states
- Animation behavior

If you find yourself wanting to deviate from a prototype, **stop and discuss with the owner first.** Then log the decision in `docs/decision-log.md` if approved.

## Why these files are locked

The prototypes represent decisions made over many iterations. Editing them risks:
- Forgetting why a design choice was made
- Accidentally introducing inconsistencies across the site
- Breaking the established pattern library
- Losing the canonical reference for future onboarding

## How to make changes that affect locked content

1. Discuss the desired change with the project owner
2. If approved, the owner will update the locked file
3. Log the change in `docs/decision-log.md`
4. Update `docs/component-patterns.md` and/or `docs/design-system.md` to reflect the new standard
5. Update the implementation in `src/`

## What goes in `prototypes/`

Place these files here when copied from prototype phase:
- `hmd-engineering-v3.html` — homepage
- `hmd-case-study-template.html` — case study template
- `hmd-service-vefhonnun.html` — S/01
- `hmd-service-seo.html` — S/02
- `hmd-service-brand.html` — S/03
- `hmd-service-cms.html` — S/04
- `hmd-service-graphic.html` — S/05
- `hmd-service-care.html` — S/06

These files exist as reference and should never be modified after being placed here.
