export const PROGRESS_STORAGE_KEYS = [
  "witcher3Progress",
  "witcher3-gwent-collected",
  "witcher3-gwent-decks",
  "w3-route-progress",
  "witcher3-map-visited",
] as const;

export interface ProgressBackup {
  app: "witcher-quest-wise";
  version: 1;
  exportedAt: string;
  data: Record<string, unknown>;
}

export function createProgressBackup(storage: Storage = localStorage): ProgressBackup {
  const data: Record<string, unknown> = {};
  for (const key of PROGRESS_STORAGE_KEYS) {
    const raw = storage.getItem(key);
    if (raw === null) continue;
    try {
      data[key] = JSON.parse(raw);
    } catch {
      // Skip corrupt entries rather than exporting something unrestorable.
    }
  }
  return {
    app: "witcher-quest-wise",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function restoreProgressBackup(
  backup: unknown,
  storage: Storage = localStorage,
): number {
  if (
    !backup ||
    typeof backup !== "object" ||
    (backup as ProgressBackup).app !== "witcher-quest-wise" ||
    (backup as ProgressBackup).version !== 1 ||
    !(backup as ProgressBackup).data ||
    typeof (backup as ProgressBackup).data !== "object"
  ) {
    throw new Error("That file is not a Witcher Quest Wise progress backup.");
  }

  let restored = 0;
  for (const key of PROGRESS_STORAGE_KEYS) {
    if (!(key in (backup as ProgressBackup).data)) continue;
    storage.setItem(key, JSON.stringify((backup as ProgressBackup).data[key]));
    restored += 1;
  }
  return restored;
}

export function clearAllProgress(storage: Storage = localStorage): void {
  for (const key of PROGRESS_STORAGE_KEYS) {
    storage.removeItem(key);
  }
}

export function downloadProgressBackup(): void {
  const blob = new Blob([JSON.stringify(createProgressBackup(), null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "witcher-quest-wise-progress.json";
  link.click();
  URL.revokeObjectURL(url);
}
