import { describe, expect, it } from "vitest";
import { questTabs } from "./questData";

const all = questTabs.flatMap((t) => t.sections.flatMap((s) => s.quests.map((q) => ({ ...q, tab: t.id, section: s.id }))));

describe("quest completeness", () => {
  it("White Orchard is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Kaer Morhen",
      "Lilac and Gooseberries",
      "The Beast of White Orchard",
      "The Incident at White Orchard",
      "Imperial Audience",
      "Twisted Firestarter",
      "A Frying Pan, Spick and Span",
      "Missing in Action",
      "On Death's Bed",
      "Precious Cargo",
      "Faithful Friend",
      "Contract: Devil by the Well",
      "Temerian Valuables",
      "Deserter Gold",
      "Dirty Funds",
      "Scavenger Hunt: Viper School Gear",
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it("no quest id is duplicated", () => {
    const ids = all.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("counts quests by type so gaps are visible", () => {
    const counts = Object.fromEntries(
      ["main", "side", "contract", "treasure", "collectible"].map((type) => [
        type,
        all.filter((q) => q.type === type).length,
      ]),
    );
    // Raise these floors as each region is rebuilt. Full game is roughly
    // 86 main, 137 side, 29 contracts, 69 treasure hunts.
    expect(counts.main).toBeGreaterThanOrEqual(46);
    expect(counts.side).toBeGreaterThanOrEqual(107);
    expect(counts.contract).toBeGreaterThanOrEqual(28);
    expect(counts.treasure).toBeGreaterThanOrEqual(40);
  });
});
