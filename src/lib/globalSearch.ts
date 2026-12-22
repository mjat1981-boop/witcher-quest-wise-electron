import { questTabs } from "@/data/questData";
import { monsters } from "@/data/bestiaryData";
import { gwentCards } from "@/data/gwentData";
import { tipCategories } from "@/data/tipsData";
import { builds } from "@/data/buildsData";
import { ciriDecisions, mainEndings, romanceEndings, dlcEndings } from "@/data/endingsData";
import { mapRegions } from "@/data/mapData";
import { routePhases } from "@/data/routeData";
import { dialogueSections } from "@/data/dialogueData";
import { alchemyItems } from "@/data/alchemyData";

export interface SearchEntry {
  id: string;
  kind: string;
  title: string;
  detail: string;
  tabId: string;
  jumpSearch: string;
  haystack: string;
  full: string;
}

function entry(e: Omit<SearchEntry, "haystack" | "full"> & { extra?: string }): SearchEntry {
  const { extra, ...rest } = e;
  return { ...rest, full: `${e.detail}${extra ? ". " + extra : ""}`, haystack: `${e.kind} ${e.title} ${e.detail} ${extra ?? ""}`.toLowerCase() };
}

export const searchIndex: SearchEntry[] = [
  ...questTabs.flatMap((tab) =>
    tab.sections.flatMap((section) =>
      section.quests.map((q) =>
        entry({
          id: `quest-${q.id}`,
          kind: "Quest",
          title: q.name,
          detail: `${tab.label} · ${section.title}`,
          tabId: tab.id === "placesOfPower" ? "treasure" : tab.id,
          jumpSearch: q.name,
          extra: `${q.type}${q.missable ? " missable" : ""} ${q.spoilerTip ?? ""}`,
        }),
      ),
    ),
  ),
  ...alchemyItems.map((a) =>
    entry({
      id: `alchemy-${a.id}`,
      kind: a.kind,
      title: a.name,
      detail: a.effect,
      tabId: "alchemy",
      jumpSearch: a.name,
      extra: `${a.ingredients} ${a.recipe} ${a.tiers}`,
    }),
  ),
  ...monsters.map((m) =>
    entry({
      id: `monster-${m.id}`,
      kind: "Monster",
      title: m.name,
      detail: `${m.category} · weak to ${m.weakness}`,
      tabId: "bestiary",
      jumpSearch: m.name,
      extra: `${m.oil} ${m.signs} ${m.bombs} ${m.description} ${m.locations} ${m.tips}`,
    }),
  ),
  ...gwentCards.map((c) =>
    entry({
      id: `gwent-${c.id}`,
      kind: "Gwent card",
      title: c.name,
      detail: `${c.faction} · ${c.location}`,
      tabId: "gwent",
      jumpSearch: c.name,
      extra: `${c.row} ${c.ability ?? ""} strength ${c.strength}`,
    }),
  ),
  ...tipCategories.flatMap((cat) =>
    cat.tips.map((t) =>
      entry({
        id: `tip-${t.id}`,
        kind: "Tip",
        title: t.title,
        detail: cat.title,
        tabId: "ai-helper",
        jumpSearch: t.title,
        extra: t.content,
      }),
    ),
  ),
  ...builds.map((b) =>
    entry({
      id: `build-${b.id}`,
      kind: "Build",
      title: b.name,
      detail: b.subtitle,
      tabId: "builds",
      jumpSearch: b.name,
      extra: `${b.description} ${b.gear} ${b.weapons} ${b.playstyle} ${b.skills.map((s) => s.name).join(" ")}`,
    }),
  ),
  ...ciriDecisions.map((d) =>
    entry({
      id: `ending-choice-${d.id}`,
      kind: "Ending choice",
      title: d.quest,
      detail: d.description,
      tabId: "dialogue",
      jumpSearch: d.quest,
      extra: `${d.goodChoice} ${d.badChoice}`,
    }),
  ),
  ...mainEndings.map((e) =>
    entry({
      id: `ending-${e.id}`,
      kind: "Ending",
      title: e.name,
      detail: e.description,
      tabId: "dialogue",
      jumpSearch: e.name,
      extra: `${e.requirements} ${e.details}`,
    }),
  ),
  ...romanceEndings.map((e) =>
    entry({
      id: `romance-${e.id}`,
      kind: "Romance ending",
      title: e.name,
      detail: e.requirement,
      tabId: "dialogue",
      jumpSearch: e.name,
      extra: e.result,
    }),
  ),
  ...dlcEndings.map((e) =>
    entry({
      id: `dlc-ending-${e.id}`,
      kind: "DLC ending",
      title: e.name,
      detail: `${e.dlc} · ${e.description}`,
      tabId: "dialogue",
      jumpSearch: e.name,
      extra: e.howToGet,
    }),
  ),
  ...mapRegions.flatMap((region) => [
    entry({
      id: `region-${region.id}`,
      kind: "Region",
      title: region.name,
      detail: `${region.level} · ${region.description}`,
      tabId: "map",
      jumpSearch: "",
    }),
    ...region.pins.map((pin) =>
      entry({
        id: `pin-${pin.id}`,
        kind: "Map pin",
        title: pin.name,
        detail: `${region.name} · ${pin.description}`,
        tabId: "map",
        jumpSearch: "",
        extra: pin.type,
      }),
    ),
  ]),
  ...routePhases.flatMap((phase) =>
    phase.steps.map((step) =>
      entry({
        id: `route-${step.id}`,
        kind: "Route step",
        title: step.quest,
        detail: `${phase.name} · Lv. ${step.level}${step.missable ? " · missable" : ""}`,
        tabId: "route",
        jumpSearch: step.quest,
        extra: `${step.region} ${step.note} ${step.type}`,
      }),
    ),
  ),
  ...dialogueSections.flatMap((section) =>
    section.trees.map((tree) =>
      entry({
        id: `dialogue-${tree.id}`,
        kind: "Dialogue",
        title: tree.questName,
        detail: section.title,
        tabId: "dialogue",
        jumpSearch: tree.questName,
        extra: `${tree.context} ${tree.choices.map((c) => `${c.text} ${c.result}`).join(" ")}`,
      }),
    ),
  ),
];

export function globalSearch(query: string, limit = 30): SearchEntry[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const e of searchIndex) {
    if (!terms.every((t) => e.haystack.includes(t))) continue;
    const title = e.title.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (title === t) score += 100;
      else if (title.startsWith(t)) score += 50;
      else if (title.includes(t)) score += 25;
      else score += 5;
    }
    scored.push({ entry: e, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((s) => s.entry);
}
