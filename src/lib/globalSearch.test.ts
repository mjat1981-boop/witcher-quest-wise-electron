import { describe, expect, it } from "vitest";
import { globalSearch, searchIndex } from "./globalSearch";

describe("globalSearch", () => {
  it("indexes every part of the guide", () => {
    const kinds = new Set(searchIndex.map((e) => e.kind));
    for (const kind of ["Quest", "Monster", "Gwent card", "Tip", "Build", "Ending", "Map pin", "Route step", "Dialogue"]) {
      expect(kinds.has(kind), kind).toBe(true);
    }
    expect(searchIndex.length).toBeGreaterThan(500);
  });

  it("finds a quest by name and ranks it first", () => {
    const results = globalSearch("Lilac and Gooseberries");
    expect(results[0]?.title).toBe("Lilac and Gooseberries");
    expect(results[0]?.kind).toBe("Quest");
  });

  it("searches inside descriptions, not just titles", () => {
    const results = globalSearch("griffin hybrid oil");
    expect(results.some((r) => r.title === "Griffin")).toBe(true);
  });

  it("returns nothing for a blank query", () => {
    expect(globalSearch("   ")).toEqual([]);
  });
});
