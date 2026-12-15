import { beforeEach, describe, expect, it } from "vitest";
import {
  clearAllProgress,
  createProgressBackup,
  restoreProgressBackup,
} from "./progressBackup";

describe("progressBackup", () => {
  beforeEach(() => localStorage.clear());

  it("exports every progress area and skips corrupt entries", () => {
    localStorage.setItem("witcher3Progress", JSON.stringify({ q1: true }));
    localStorage.setItem("witcher3-gwent-decks", JSON.stringify([{ name: "Deck" }]));
    localStorage.setItem("w3-route-progress", "{broken");

    const backup = createProgressBackup();

    expect(backup.app).toBe("witcher-quest-wise");
    expect(backup.data).toEqual({
      witcher3Progress: { q1: true },
      "witcher3-gwent-decks": [{ name: "Deck" }],
    });
  });

  it("restores only known progress keys", () => {
    const restored = restoreProgressBackup({
      app: "witcher-quest-wise",
      version: 1,
      exportedAt: "2026-12-15T00:00:00.000Z",
      data: {
        witcher3Progress: { q2: true },
        somethingElse: { evil: true },
      },
    });

    expect(restored).toBe(1);
    expect(localStorage.getItem("witcher3Progress")).toBe('{"q2":true}');
    expect(localStorage.getItem("somethingElse")).toBeNull();
  });

  it("rejects files that are not backups", () => {
    expect(() => restoreProgressBackup({ hello: "world" })).toThrow(
      "not a Witcher Quest Wise progress backup",
    );
  });

  it("clears every progress area", () => {
    localStorage.setItem("witcher3Progress", "{}");
    localStorage.setItem("witcher3-map-visited", "{}");
    localStorage.setItem("unrelated", "keep me");

    clearAllProgress();

    expect(localStorage.getItem("witcher3Progress")).toBeNull();
    expect(localStorage.getItem("witcher3-map-visited")).toBeNull();
    expect(localStorage.getItem("unrelated")).toBe("keep me");
  });
});
