# Witcher Quest Wise — plan

Decision: free unofficial fan tracker. No paid packs, no Play Store release
for the Witcher version.

## Done on branch fix/top-three-foundations (tested 15 Dec 2026)
- Electron dev mode loads the live Vite server; duplicate main.js removed;
  sandbox and external-link handling added.
- Reset clears quests, Gwent, decks, route and map; Export/Import backup added.
- One name, Witcher Quest Wise; Lovable metadata removed; unofficial fan
  wording in footer.
- Checks passed: lint, typecheck, 47 tests, production build.
- Build warning: main JS chunk about 626 kB, needs code-splitting later.
- Not merged or pushed yet. Mathew to approve first.

## Next, in order
1. Mathew approves branch, then push branch and open pull request.
2. Global search across all tabs, hide-completed, missable-only, spoiler mode.
3. AI quest helper: text first, hint ladder, grounded in guide data,
   bring-your-own-key, spoiler controls, free.
4. Artwork refresh: original AI artwork, audit/replace copied assets,
   region banners, monster portraits, faction art, app icon.
5. Layout refresh: sidebar, list, detail/helper panel; narrow-window collapse;
   accessibility and contrast checks.
6. More trackers: achievements, alchemy, gear sets, Places of Power,
   merchants, notes, bookmarks, multiple playthroughs.
7. Tidy: lazy-load heavy tabs, remove unused components/packages, one
   lockfile, CI build check, Playwright smoke test.
8. Release free desktop build with screenshots and donation link only.
