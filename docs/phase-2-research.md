# Phase 2 research — Witcher Quest Wise

Researched 15 December 2026. This is a plan, not a build instruction.

## What the app already has

- Quests (including Hearts of Stone and Blood and Wine main quests), dialogue
  outcomes, world map pins, bestiary, builds, endings, route planner, Gwent
  card tracker and deck builder, and tips.
- Progress is stored locally by area: quests, Gwent collection, Gwent decks,
  route steps and visited map pins.
- Tests cover the progress hook, data integrity, Gwent deck builder/tracker
  and route planner. CI runs lint, typecheck and unit tests.

## Biggest gaps worth building next

1. **Global search and filters.** Search currently works inside the active tab
   and quest search only matches quest names. Add one search across quests,
   dialogue, monsters, builds, endings, route steps, Gwent and tips, matching
   descriptions as well as names. Add hide-completed, missable-only and a
   global spoiler mode.
2. **Completion systems.** Achievements/trophies, alchemy recipes, armour and
   weapon sets, Places of Power, merchants/blacksmiths, books/documents and
   ability-point tracking are missing as dedicated trackers.
3. **Playthrough tools.** Multiple profiles/playthroughs, notes, bookmarks,
   romance and ending decision tracker, New Game+ and Death March checklists.
4. **Performance and tidiness.** Heavy tabs and data are imported up front;
   lazy-load them. Remove unused shadcn/ui components and dependencies. Keep
   one lockfile (the repo currently has npm and Bun lockfiles).
5. **Release quality.** CI does not build the web app or package Electron.
   Playwright is configured through a Lovable package that is not listed in
   `package.json`, and there are no end-to-end specs. Add a build check and a
   smoke test: open, tick a quest, reload, progress persists.
6. **Accessibility.** Add labels to search, checkboxes and spoiler buttons;
   make tabs keyboard-friendly with proper tab semantics and visible focus.

## Paid packs: important legal finding

CD PROJEKT RED's Fan Content Guideline (last updated 10 December 2020) says:

- Fan content must be clearly marked unofficial and not endorsed.
- No commercial usage: fans may accept reasonable donations, but must not make
  people pay for fan content or put it behind a paywall.
- Software that works alongside their games, such as overlay software, is
  listed as an example of fan content, but games and mobile apps based on
  their games are prohibited.
- Questions or exceptions: legal@cdprojektred.com. No reply does not mean
  permission.

Source: https://www.cdprojektred.com/en/fan-content

**Conclusion:** do not sell paid packs for this Witcher guide unless CD
PROJEKT RED gives explicit written permission first. Safer routes:

- Keep the guide free, with a reasonable optional donation button.
- Ask CD PROJEKT RED legal for permission before any paid feature.
- Reuse the tracker engine for a completely original, non-Witcher product if
  paid packs are the business goal.

## Suggested order

1. Global search + filters + spoiler mode.
2. Achievements, alchemy and gear-set trackers.
3. Multiple playthroughs, notes and bookmarks.
4. Lazy loading, dependency/lockfile tidy, CI build + Playwright smoke test.
5. Donation button and clearer unofficial-fan wording throughout.
6. Only revisit paid packs after written permission.

## AI quest helper (added 15 December 2026)

Mathew wants an in-app helper that talks the player through a quest.

Design:
- Quest-aware: knows the selected quest, completed progress, region and the
  player's chosen spoiler level.
- Hint ladder: gentle nudge first, clearer hint second, full step-by-step
  solution only when asked. Never spoil endings by default.
- Answers "I'm stuck", "what choice is best?", "what is this monster weak
  to?", "what should I do before leaving this region?" and "what next?".
- Ground answers in the app's own quest/dialogue/bestiary data first, and show
  which guide entry the answer came from, so it does not invent quest steps.
- Model choice: Groq/NVIDIA/OpenRouter free models for a first version.
  Bring-your-own-key stored securely in Electron, or a small server proxy if
  hosted later. Never bundle a private API key in the app.
- Optional voice in/out later; text first.
- Cost and legal guardrail: because fan content must not be paywalled, keep
  the helper free or bring-your-own-key, with optional donations only, unless
  CD PROJEKT RED gives written permission.

## Artwork and layout refresh (added 15 December 2026)

Mathew wants to change the artwork, add more artwork, and change the layout.

Artwork plan:
- Audit every current image first: source, licence and whether it is copied
  game artwork. Replace risky copied assets with original artwork made for
  the app, in one consistent dark-fantasy style.
- New artwork sets: hero/header, one banner per region, monster portraits,
  Gwent faction art, build icons, endings art, empty states and app icon.
- Keep files web-sized (WebP/AVIF where supported), lazy-load below the fold,
  and give every image meaningful alt text. No artwork should slow quest
  search or tab switching.
- Keep the unofficial fan-work wording visible; artwork must not imply
  endorsement by CD PROJEKT RED.

Layout plan:
- Move from one long scrolling page with a tab strip to an app layout:
  left sidebar navigation on desktop, quest list in the middle, quest detail
  and AI helper panel on the right.
- On narrow windows, collapse to top navigation with list/detail stacking;
  test at Electron minimum size (900x600) and full 1280x800.
- Sticky search and progress header, clear completed/missable states, larger
  tap targets, visible keyboard focus and contrast checks.
- Optional themes later: dark fantasy default, high-contrast, and a clean
  light reading mode. Original themes only.

Order: artwork audit, layout wireframe, one region as a style test, Mathew
approval, then roll the style across the app.

## Overall sequence (15 December 2026)

1. Finish and test the top-three foundation fixes on
   `fix/top-three-foundations`; show Mathew before merging or pushing.
2. AI quest helper: text first, hint ladder, grounded in guide data,
   bring-your-own-key, spoiler controls.
3. Artwork and layout refresh: original AI artwork, sidebar/list/detail
   layout, one-region style test before full rollout.
4. Play Store decision gate: do not publish the Witcher fan app to Play
   Store under CD PROJEKT RED fan rules. For Play Store, reuse the engine in
   a fully original tracker app with original names, content and artwork.
