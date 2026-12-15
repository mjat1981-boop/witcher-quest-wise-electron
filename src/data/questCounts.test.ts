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

  it("Velen is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "In Ciri's Footsteps", "The Nilfgaardian Connection", "Bloody Baron",
      "Family Matters", "A Princess in Distress", "Ciri's Room",
      "Hunting a Witch", "Wandering in the Dark", "Ladies of the Wood",
      "The Whispering Hillock", "Return to Crookback Bog", "Funeral Pyres",
      "Wild at Heart", "Lynch Mob", "Fake Papers", "Bitter Harvest",
      "Fists of Fury: Velen", "Gwent: Velen Players", "Races: Crow's Perch",
      "Magic Lamp", "An Invitation from Keira Metz", "A Towerful of Mice",
      "A Favor for a Friend", "For the Advancement of Learning",
      "The Fall of the House of Reardon", "Ghosts of the Past",
      "Forefathers' Eve", "Last Rites", "Love's Cruel Snares",
      "Defender of the Faith", "Hazardous Goods", "A Dog's Life",
      "Fools' Gold", "A Greedy God", "The Truth is in the Stars",
      "Of Dairy and Darkness", "Death By Fire", "Witcher Wannabe",
      "Blood Ties", "Where the Cat and Wolf Play...", "Thou Shalt Not Pass",
      "Contract: Woodland Beast", "Contract: Shrieker",
      "Contract: The Griffin from the Highlands", "Contract: Missing Brother",
      "Contract: Jenny o' the Woods", "Contract: The Merry Widow",
      "Contract: Mysterious Tracks", "Contract: Swamp Thing",
      "Contract: Patrol Gone Missing",
      "Contract: The Mystery of the Byways Murders",
      "Contract: Phantom of the Trade Route",
      "Sunken Treasure", "Queen Zuleyka's Treasure", "Hidden from the World",
      "Tough Luck", "The Dead Have No Defense", "A Costly Mistake",
      "Sunken Chest", "Don't Play with the Gods", "A Plea Ignored",
      "Scavenger Hunt: Griffin School Gear",
      "Scavenger Hunt: Griffin School Gear Upgrade Diagrams - Part 1",
      "Scavenger Hunt: Griffin School Gear Upgrade Diagrams - Part 2",
    ]) {
      expect(names, name).toContain(name);
    }
    // Ciri's Story quests live in Main only, not duplicated in Side.
    expect(names.filter((n) => n === "Ciri's Story: The Race")).toHaveLength(1);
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
    expect(counts.main).toBeGreaterThanOrEqual(52);
    expect(counts.side).toBeGreaterThanOrEqual(111);
    expect(counts.contract).toBeGreaterThanOrEqual(31);
    expect(counts.treasure).toBeGreaterThanOrEqual(51);
  });
});
