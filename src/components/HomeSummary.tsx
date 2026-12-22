import { questTabs } from "@/data/questData";

export function HomeSummary({
  completed,
  onJump,
}: {
  completed: Record<string, boolean>;
  onJump: (tabId: string) => void;
}) {
  const all = questTabs.flatMap((t) => t.sections.flatMap((s) => s.quests));
  const done = all.filter((q) => completed[q.id]).length;
  const missableLeft = all.filter((q) => q.missable && !completed[q.id]).length;
  const places = questTabs.find((t) => t.id === "placesOfPower");
  const placeQuests = places?.sections.flatMap((s) => s.quests) ?? [];
  const placesDrawn = placeQuests.filter((q) => completed[q.id]).length;

  return (
    <div className="bg-card rounded-xl p-4 sm:p-5 card-glow mb-4">
      <div className="flex flex-wrap gap-x-6 gap-y-1 font-body">
        <span>
          <strong className="text-primary">{all.length ? Math.round((done / all.length) * 100) : 0}%</strong>{" "}
          overall — {done}/{all.length}
        </span>
        <span>
          <strong className="text-destructive">{missableLeft}</strong> missable still open
        </span>
        <span>
          <strong className="text-primary">
            {placesDrawn}/{placeQuests.length}
          </strong>{" "}
          Places of Power drawn
        </span>
      </div>
      <div className="grid gap-2 mt-3 sm:grid-cols-2">
        {questTabs
          .filter((t) => t.id !== "placesOfPower")
          .map((tab) => {
            const quests = tab.sections.flatMap((s) => s.quests);
            const tabDone = quests.filter((q) => completed[q.id]).length;
            const pct = quests.length ? Math.round((tabDone / quests.length) * 100) : 0;
            return (
              <button
                key={tab.id}
                onClick={() => onJump(tab.id)}
                className="text-left rounded-lg bg-secondary/50 px-3 py-2 hover:bg-secondary"
              >
                <span className="flex justify-between font-body text-sm">
                  <span>{tab.label}</span>
                  <span className="text-muted-foreground">
                    {tabDone}/{quests.length} · {pct}%
                  </span>
                </span>
                <span className="block h-1.5 bg-muted rounded-full overflow-hidden mt-1">
                  <span className="block h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                </span>
              </button>
            );
          })}
      </div>
    </div>
  );
}
