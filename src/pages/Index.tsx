import { useState, useMemo, useEffect, lazy, Suspense } from "react";
import { questTabs } from "@/data/questData";
import { dialogueSections } from "@/data/dialogueData";
import { monsters } from "@/data/bestiaryData";
import { mapRegions } from "@/data/mapData";
import { builds } from "@/data/buildsData";
import { useQuestProgress } from "@/hooks/useQuestProgress";
import { GuideHeader } from "@/components/GuideHeader";
import { HomeSummary } from "@/components/HomeSummary";
import { QuestSection } from "@/components/QuestSection";
import { DialogueSectionView } from "@/components/DialogueTree";
import { gwentCards } from "@/data/gwentData";
import { alchemyItems } from "@/data/alchemyData";
import { routePhases } from "@/data/routeData";
import { Search } from "lucide-react";

const WorldMap = lazy(() => import("@/components/WorldMap").then((m) => ({ default: m.WorldMap })));
const Bestiary = lazy(() => import("@/components/Bestiary").then((m) => ({ default: m.Bestiary })));
const TipsSection = lazy(() => import("@/components/TipsSection").then((m) => ({ default: m.TipsSection })));
const BuildGuide = lazy(() => import("@/components/BuildGuide").then((m) => ({ default: m.BuildGuide })));
const EndingsGuide = lazy(() => import("@/components/EndingsGuide").then((m) => ({ default: m.EndingsGuide })));
const RoutePlanner = lazy(() => import("@/components/RoutePlanner").then((m) => ({ default: m.RoutePlanner })));
const GwentTracker = lazy(() => import("@/components/GwentTracker").then((m) => ({ default: m.GwentTracker })));
const AlchemySection = lazy(() => import("@/components/AlchemySection").then((m) => ({ default: m.AlchemySection })));
const AiHelper = lazy(() => import("@/components/AiHelper").then((m) => ({ default: m.AiHelper })));
import { clearAllProgress, downloadProgressBackup, restoreProgressBackup } from "@/lib/progressBackup";
import { globalSearch, searchIndex } from "@/lib/globalSearch";

const DIALOGUE_TAB_ID = "dialogue";
const MAP_TAB_ID = "map";
const BESTIARY_TAB_ID = "bestiary";
const TIPS_TAB_ID = "tips";
const BUILDS_TAB_ID = "builds";
const ENDINGS_TAB_ID = "endings";
const ROUTE_TAB_ID = "route";
const GWENT_TAB_ID = "gwent";
const AI_TAB_ID = "ai-helper";
const ALCHEMY_TAB_ID = "alchemy";

const SPECIAL_TABS = [DIALOGUE_TAB_ID, MAP_TAB_ID, BESTIARY_TAB_ID, TIPS_TAB_ID, BUILDS_TAB_ID, ENDINGS_TAB_ID, ROUTE_TAB_ID, GWENT_TAB_ID, AI_TAB_ID, ALCHEMY_TAB_ID];

const Index = () => {
  const [activeTab, setActiveTab] = useState("main");
  const [search, setSearch] = useState("");
  const [globalQuery, setGlobalQuery] = useState("");
  const [toggles, setToggles] = useState(() => {
    try {
      const raw = localStorage.getItem("witcher-toggle-settings");
      if (raw) return { hideCompleted: false, spoilerMode: false, missableOnly: false, ...JSON.parse(raw) };
    } catch { /* ignore */ }
    return { hideCompleted: false, spoilerMode: false, missableOnly: false };
  });
  const { hideCompleted, spoilerMode, missableOnly } = toggles;
  const setHideCompleted = (v: boolean) => setToggles((t) => ({ ...t, hideCompleted: v }));
  const setSpoilerMode = (v: boolean) => setToggles((t) => ({ ...t, spoilerMode: v }));
  const setMissableOnly = (v: boolean) => setToggles((t) => ({ ...t, missableOnly: v }));
  useEffect(() => {
    try { localStorage.setItem("witcher-toggle-settings", JSON.stringify(toggles)); } catch { /* ignore */ }
  }, [toggles]);
  const [sectionEpoch, setSectionEpoch] = useState(0);
  const [storyView, setStoryView] = useState<"dialogue" | "endings">("dialogue");
  const globalResults = useMemo(() => globalSearch(globalQuery), [globalQuery]);
  const { completed, toggle, resetAll } = useQuestProgress();

  const allQuests = useMemo(
    () => questTabs.flatMap((t) => t.sections.flatMap((s) => s.quests)),
    []
  );
  const totalDone = allQuests.filter((q) => completed[q.id]).length;

  const isSpecialTab = SPECIAL_TABS.includes(activeTab);
  const currentTab = questTabs.find((t) => t.id === activeTab);

  const filteredSections = useMemo(() => {
    if (isSpecialTab || !currentTab) return [];
    const term = search.trim().toLowerCase();
    const sections =
      currentTab.id === "treasure"
        ? [
            ...currentTab.sections,
            ...(questTabs.find((t) => t.id === "placesOfPower")?.sections.map((sec) => ({
              ...sec,
              title: `Places of Power — ${sec.title}`,
            })) ?? []),
          ]
        : currentTab.sections;
    return sections
      .map((section) => ({
        ...section,
        quests: section.quests.filter((q) => {
          if (hideCompleted && completed[q.id]) return false;
          if (missableOnly && !q.missable) return false;
          if (!term) return true;
          return (
            q.name.toLowerCase().includes(term) ||
            section.title.toLowerCase().includes(term) ||
            (!spoilerMode && (q.spoilerTip ?? "").toLowerCase().includes(term))
          );
        }),
      }))
      .filter((s) => s.quests.length > 0);
  }, [currentTab, search, isSpecialTab, hideCompleted, missableOnly, spoilerMode, completed]);

  const filteredDialogueSections = useMemo(() => {
    if (activeTab !== DIALOGUE_TAB_ID) return [];
    if (!search.trim()) return dialogueSections;
    const term = search.toLowerCase();
    return dialogueSections
      .map((section) => ({
        ...section,
        trees: section.trees.filter(
          (t) =>
            t.questName.toLowerCase().includes(term) ||
            t.context.toLowerCase().includes(term)
        ),
      }))
      .filter((s) => s.trees.length > 0);
  }, [activeTab, search]);

  const totalPins = mapRegions.reduce((a, r) => a + r.pins.length, 0);

  const allTabs = [
    ...questTabs.filter((tab) => tab.id !== "placesOfPower").map((tab) => ({
      id: tab.id,
      label: tab.label,
      count: (() => {
        const tabQuests = tab.sections.flatMap((s) => s.quests);
        const tabDone = tabQuests.filter((q) => completed[q.id]).length;
        return `${tabDone}/${tabQuests.length}`;
      })(),
    })),
    { id: MAP_TAB_ID, label: "🗺️ World Map", count: `${totalPins} pins` },
    { id: BESTIARY_TAB_ID, label: "🐺 Bestiary", count: `${monsters.length} monsters` },
    { id: BUILDS_TAB_ID, label: "⚔️ Builds", count: `${builds.length} builds` },
    { id: DIALOGUE_TAB_ID, label: "📖 Story", count: "Endings + dialogue" },
    { id: ROUTE_TAB_ID, label: "📋 Route", count: `${routePhases.reduce((a, p) => a + p.steps.length, 0)} steps` },
    { id: GWENT_TAB_ID, label: "🃏 Gwent", count: `${gwentCards.length} cards` },
    { id: ALCHEMY_TAB_ID, label: "🧪 Alchemy", count: `${alchemyItems.length} recipes` },
    { id: AI_TAB_ID, label: "🤖 AI Helper", count: "Ask anything" },
  ];

  const searchPlaceholder: Record<string, string> = {
    [DIALOGUE_TAB_ID]: "Search dialogues...",
    [BESTIARY_TAB_ID]: "Search monsters...",
    [TIPS_TAB_ID]: "Search tips...",
    [MAP_TAB_ID]: "Map view — browse regions below",
    [BUILDS_TAB_ID]: "Search builds...",
    [ENDINGS_TAB_ID]: "Search endings...",
    [ROUTE_TAB_ID]: "Search route steps...",
    [GWENT_TAB_ID]: "Search Gwent cards...",
    [ALCHEMY_TAB_ID]: "Search potions, decoctions, oils, bombs...",
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 max-w-4xl mx-auto">
        <GuideHeader
          totalDone={totalDone}
          totalItems={allQuests.length}
          onReset={() => { clearAllProgress(); resetAll(); }}
          onExport={downloadProgressBackup}
          onImport={async (file) => {
            try {
              restoreProgressBackup(JSON.parse(await file.text()));
              setSectionEpoch((n) => n + 1);
            } catch {
              window.alert("That file is not a valid Witcher Quest Wise progress backup.");
            }
          }}
        />

        <HomeSummary completed={completed} onJump={setActiveTab} />

        {/* Global search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
          <input
            type="text"
            aria-label="Search everything"
            placeholder={`Search everything — ${searchIndex.length} quests, monsters, cards, tips...`}
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-card border-2 border-primary/40 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-body text-lg"
          />
          {globalQuery.trim() && (
            <div className="mt-2 rounded-lg border border-border bg-card overflow-hidden">
              {globalResults.length === 0 ? (
                <p className="px-4 py-3 text-muted-foreground font-body">
                  Nothing found for "{globalQuery}"
                </p>
              ) : (
                globalResults.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => {
                      setActiveTab(result.tabId);
                      setSearch(result.jumpSearch);
                      setGlobalQuery("");
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-secondary/70 border-b border-border last:border-b-0"
                  >
                    <span className="text-xs font-heading font-semibold uppercase tracking-wide text-primary">
                      {result.kind}
                    </span>
                    <span className="block font-body text-lg">{result.title}</span>
                    <span className="block text-sm text-muted-foreground line-clamp-2">
                      {result.detail}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label="Guide sections">
          {allTabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSearch("");
              }}
              className={`px-5 py-2.5 rounded-lg font-heading text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.label}
              <span className="ml-2 opacity-70">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Search (hide for map) */}
        {activeTab !== MAP_TAB_ID && activeTab !== AI_TAB_ID && (
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              aria-label="Search this section"
              placeholder={searchPlaceholder[activeTab] || "Search quests..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-body text-lg"
            />
            {!isSpecialTab && (
              <>
              <label className="mt-3 flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hideCompleted}
                  onChange={(e) => setHideCompleted(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Hide completed quests
              </label>
              <label className="mt-2 flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={spoilerMode}
                  onChange={(e) => setSpoilerMode(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Spoiler-free mode (hide all guide tips)
              </label>
              <label className="mt-2 flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={missableOnly}
                  onChange={(e) => setMissableOnly(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Missable quests only
              </label>
              </>
            )}
          </div>
        )}

        {/* Content */}
        <div className="bg-card rounded-xl p-4 sm:p-6 card-glow">
          <Suspense fallback={<p className="text-center text-muted-foreground py-8 font-body text-lg">Loading…</p>}>
          {activeTab === AI_TAB_ID ? (
            <>
              <AiHelper />
              <div className="mt-10 border-t border-border pt-6">
                <h3 className="font-heading text-xl font-semibold mb-4">Old Tam's Tips</h3>
                <TipsSection searchTerm={search} />
              </div>
            </>
          ) : activeTab === MAP_TAB_ID ? (
            <WorldMap />
          ) : activeTab === BESTIARY_TAB_ID ? (
            <Bestiary searchTerm={search} />
          ) : activeTab === BUILDS_TAB_ID ? (
            <BuildGuide searchTerm={search} />
          ) : activeTab === ROUTE_TAB_ID ? (
            <RoutePlanner searchTerm={search} />
          ) : activeTab === GWENT_TAB_ID ? (
            <GwentTracker searchTerm={search} />
          ) : activeTab === ALCHEMY_TAB_ID ? (
            <AlchemySection search={search} />
          ) : activeTab === TIPS_TAB_ID ? (
            <TipsSection searchTerm={search} />
          ) : activeTab === DIALOGUE_TAB_ID ? (
            <>
              <div className="flex gap-2 mb-6">
                {(["dialogue", "endings"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setStoryView(v)}
                    className={`px-4 py-2 rounded-lg font-heading text-sm font-semibold capitalize ${storyView === v ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
                  >
                    {v === "dialogue" ? "Dialogue choices" : "Endings"}
                  </button>
                ))}
              </div>
              {storyView === "endings" ? (
                <EndingsGuide searchTerm={search} />
              ) : (
              <>
              <div className="flex flex-wrap gap-4 mb-6 px-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full bg-success" />
                  <span className="text-muted-foreground font-heading">Best Outcome</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <span className="text-muted-foreground font-heading">Neutral</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <span className="text-muted-foreground font-heading">Bad Outcome</span>
                </div>
              </div>
              {filteredDialogueSections.length === 0 ? (
                <p className="text-center text-muted-foreground py-8 font-body text-lg">
                  No dialogues found matching "{search}"
                </p>
              ) : (
                filteredDialogueSections.map((section) => (
                  <DialogueSectionView key={section.id} section={section} />
                ))
              )}
              </>
              )}
            </>
          ) : (
            <>
              {filteredSections.length === 0 ? (
                <p className="text-center text-muted-foreground py-8 font-body text-lg">
                  No quests found matching "{search}"
                </p>
              ) : (
                <>
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => { filteredSections.forEach((sec) => { try { localStorage.setItem(`witcher-section-open-${sec.id}`, "0"); } catch { /* ignore */ } }); setSectionEpoch((n) => n + 1); }}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-body text-muted-foreground hover:text-foreground"
                  >
                    Fold all regions
                  </button>
                  <button
                    onClick={() => { filteredSections.forEach((sec) => { try { localStorage.setItem(`witcher-section-open-${sec.id}`, "1"); } catch { /* ignore */ } }); setSectionEpoch((n) => n + 1); }}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-body text-muted-foreground hover:text-foreground"
                  >
                    Open all regions
                  </button>
                </div>
                {filteredSections.map((section) => (
                  <QuestSection
                    key={`${section.id}-${sectionEpoch}`}
                    section={section}
                    completed={completed}
                    onToggle={toggle}
                    spoilerMode={spoilerMode}
                    forceOpen={!!search.trim()}
                  />
                ))}
                </>
              )}
            </>
          )}
          </Suspense>
        </div>

        <footer className="text-center text-muted-foreground text-sm py-8 font-body">
          This is an unofficial fan work and is not approved/endorsed by CD PROJEKT RED. The Witcher 3: Wild Hunt © CD PROJEKT RED.
        </footer>
      </div>
    </div>
  );
};

export default Index;
