import { useMemo, useState } from "react";
import { alchemyItems, alchemyKinds, type AlchemyKind } from "@/data/alchemyData";

export function AlchemySection({ search }: { search: string }) {
  const [kind, setKind] = useState<AlchemyKind | "All">("All");
  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return alchemyItems.filter(
      (i) =>
        (kind === "All" || i.kind === kind) &&
        (!q ||
          `${i.name} ${i.kind} ${i.effect} ${i.ingredients} ${i.recipe}`
            .toLowerCase()
            .includes(q)),
    );
  }, [kind, search]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(["All", ...alchemyKinds] as const).map((k) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            className={`px-3 py-1 rounded-full text-sm font-body ${
              kind === k
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {k === "All" ? "All" : `${k}s`}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground font-body mb-4">
        {items.length} recipes. Brew once, then meditating with strong alcohol refills them.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.id} className="rounded-lg bg-secondary/50 p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-lg">{i.name}</h3>
              <span className="text-xs uppercase tracking-wide text-muted-foreground">{i.kind}</span>
            </div>
            <p className="font-body mt-1">{i.effect}</p>
            <p className="font-body text-sm mt-2">
              <span className="text-muted-foreground">Ingredients: </span>
              {i.ingredients}
            </p>
            <p className="font-body text-sm mt-1">
              <span className="text-muted-foreground">Recipe: </span>
              {i.recipe}
            </p>
            <p className="font-body text-xs text-muted-foreground mt-2">{i.tiers}</p>
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="text-center text-muted-foreground py-8 font-body">
          No recipes match that search.
        </p>
      )}
    </div>
  );
}
