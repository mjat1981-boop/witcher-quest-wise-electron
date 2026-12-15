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
