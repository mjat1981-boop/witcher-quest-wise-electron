import { describe, expect, it } from "vitest";
import { buildSystemPrompt, findSources } from "./aiHelper";

describe("aiHelper", () => {
  it("grounds answers in matching guide entries", () => {
    const sources = findSources("griffin weakness");
    expect(sources.some((s) => s.title === "Griffin")).toBe(true);
    const prompt = buildSystemPrompt("hint", false, sources);
    expect(prompt).toContain("Griffin");
    expect(prompt).toContain("does NOT want spoilers");
  });

  it("hint ladder changes the instruction", () => {
    expect(buildSystemPrompt("nudge", true, [])).toContain("gentle nudge");
    expect(buildSystemPrompt("full", true, [])).toContain("step-by-step");
    expect(buildSystemPrompt("full", true, [])).toContain("allows spoilers");
  });
});

describe("knowledge upgrade", () => {
  it("returns full entries, not snippets", () => {
    const sources = findSources("how do I make Swallow potion, what ingredients");
    const swallow = sources.find((s) => s.title === "Swallow");
    expect(swallow).toBeTruthy();
    expect(swallow!.detail.length).toBeGreaterThan(40);
    expect(swallow!.detail.toLowerCase()).toContain("celandine");
  });
  it("uses recent chat for follow-ups", () => {
    const sources = findSources("and what oil for it?", [
      { role: "user", content: "how do I beat the griffin" },
      { role: "assistant", content: "Griffin, pup." },
    ]);
    expect(sources.some((s) => s.title === "Griffin")).toBe(true);
  });
  it("returns up to ten sources", () => {
    expect(findSources("witcher contract monster oil potion").length).toBeLessThanOrEqual(10);
  });
});

describe("Old Tam test set — knowledge behind real questions", () => {
  const cases: { q: string; title: string; contains?: string }[] = [
    { q: "what ingredients do I need to brew Swallow", title: "Swallow", contains: "celandine" },
    { q: "how do I beat the griffin, what oil", title: "Griffin" },
    { q: "where do I get the Cerys gwent card", title: "Cerys" },
    { q: "what happens if I choose wrong with the Baron", title: "Family Matters" },
    { q: "which quests are missable in Novigrad", title: "A Dangerous Game", contains: "missable" },
    { q: "best build for signs", title: "Signs" },
  ];
  for (const c of cases) {
    it(`finds guide knowledge for: ${c.q}`, () => {
      const sources = findSources(c.q);
      const hit = sources.find((s) => s.title.toLowerCase().includes(c.title.toLowerCase()));
      expect(hit, `expected a source matching ${c.title}`).toBeTruthy();
      if (c.contains) expect(hit!.detail.toLowerCase()).toContain(c.contains);
    });
  }
  it("answer shape is in the system prompt", () => {
    expect(buildSystemPrompt("full", false, [])).toContain("short answer first");
  });
});
