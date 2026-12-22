# Data audit — non-quest tabs (17 December 2026)

Same treatment as the quest rebuild: count everything, check for
duplicates and invented entries, compare with reference totals, and lock
the result in with tests (`src/data/dataIntegrity.test.ts`).

## Counts today

| Tab data | Entries | Reference total | Verdict |
| --- | --- | --- | --- |
| Bestiary monsters | 97 | ~126 bestiary entries incl. DLC variants | Expanded 17 Dec 2026 (+24, no new pictures); named variants remain |
| Gwent cards | 186 records | 180 distinct incl. DLC (120 base-game unique for Collect 'Em All) | Skellige deck added 22 Dec 2026 (26 cards + Skellige Storm); records include duplicate copies |
| Map regions / pins | 9 regions, 120 pins | Hundreds of POIs in game | Curated highlights, not complete |
| Dialogue trees | 31 | — | Curated key choices |
| Endings | 17 records | 3 Ciri endings + war/romance/DLC variants | Covered |
| Builds | 5 | — | Curated |
| Tips | 26 shown (74 records incl. categories) | — | Curated |
| Route steps | 75 | — | Curated |

## Findings

- No duplicate ids anywhere; no duplicate names in bestiary or Gwent.
- Gwent has no Skellige faction: the Blood and Wine Skellige deck
  (29 cards) is missing, which is most of the gap to 180.
- Bestiary categories are inconsistent: "Elemental" and "Humanoid"
  appear once each alongside the game's real classes. Normalise to
  Elementa / Human when the bestiary is expanded.
- Map pins include only 14 Places of Power; the full 30 now live in
  the Places of Power tab, so map pins are highlights only.
- Builds repeat skill names across builds — expected, not duplicates.

## Recommended follow-ups (in order)

1. Add the Skellige Gwent deck and remaining DLC cards (159 → 180).
2. Expand bestiary toward full coverage, normalising categories.
3. Decide whether map pins stay curated highlights (recommended) or
   grow region by region.
