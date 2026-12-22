import { useEffect, useState } from "react";
import { askHelper, progressSummary, PROVIDERS, OPENROUTER_FREE_MODELS, type AiProvider, type ChatMessage, type HelperSource, type HintLevel } from "@/lib/aiHelper";

const STORE_KEY = "witcher-ai-helper-settings";
const HISTORY_KEY = "witcher-ai-helper-history";

interface Settings {
  provider: AiProvider;
  apiKey: string;
  model: string;
  spoilersOk: boolean;
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return { provider: "groq", apiKey: "", model: "", spoilersOk: false, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { provider: "groq", apiKey: "", model: "", spoilersOk: false };
}

const QUICK_ASKS: { label: string; level: HintLevel; question: string }[] = [
  { label: "I'm stuck — gentle nudge", level: "nudge", question: "I'm stuck on my current quest. Give me a gentle nudge." },
  { label: "Clearer hint", level: "hint", question: "Give me a clearer hint for what I just asked about." },
  { label: "Full step-by-step", level: "full", question: "Give me the full step-by-step for what I just asked about." },
  { label: "What should I do next?", level: "hint", question: "What should I do next in the game, and is anything missable soon?" },
  { label: "What should I brew?", level: "hint", question: "What potions, oils and bombs should I brew for where I am in the game?" },
  { label: "What's missable near me?", level: "hint", question: "Which missable quests are still open for me, and what locks them away?" },
];

export function AiHelper() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [hintLevel, setHintLevel] = useState<HintLevel>("nudge");
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState<(ChatMessage & { sources?: HelperSource[]; meta?: string })[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) return JSON.parse(raw) as (ChatMessage & { sources?: HelperSource[]; meta?: string })[];
    } catch { /* ignore */ }
    return [];
  });
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
  }, [settings]);

  useEffect(() => {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-40))); } catch { /* ignore */ }
  }, [history]);

  async function send(text: string, level: HintLevel) {
    const q = text.trim();
    if (!q || busy) return;
    if (!settings.apiKey.trim()) {
      setError("Paste your own free API key above first — it stays on this computer and is never sent anywhere except the provider you pick.");
      return;
    }
    setBusy(true);
    setError("");
    setQuestion("");
    try {
      const { answer, sources, modelUsed, usage } = await askHelper({
        provider: settings.provider,
        apiKey: settings.apiKey,
        model: settings.model,
        hintLevel: level,
        spoilersOk: settings.spoilersOk,
        history,
        question: q,
        onToken: (partial) => setStreaming(partial),
        progress: (() => {
          try {
            const raw = localStorage.getItem("witcher3Progress");
            return progressSummary(raw ? (JSON.parse(raw) as Record<string, boolean>) : {});
          } catch { return ""; }
        })(),
      });
      const meta = `${modelUsed}${usage?.total_tokens ? ` · ${usage.total_tokens} tokens` : ""} · ${modelUsed.endsWith(":free") ? "FREE" : usage?.cost != null ? `$${usage.cost.toFixed(4)}` : "paid model"}`;
      setHistory((h) => [...h, { role: "user", content: q }, { role: "assistant", content: answer, sources, meta }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Check the key and model, then try again.");
    } finally {
      setBusy(false);
      setStreaming("");
    }
  }

  const inputClass = "w-full px-3 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-body";

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-heading text-2xl font-semibold">Old Tam — School of the Cat</h3>
        <p className="text-muted-foreground font-body mt-1">
          Ask the old Cat about a quest, monster, potion or choice. He knows your progress and answers from this guide first.
          Bring your own free key — it is stored only on this computer.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-heading text-muted-foreground">Provider</span>
          <select
            value={settings.provider}
            onChange={(e) => setSettings((s) => ({ ...s, provider: e.target.value as AiProvider, model: "" }))}
            className={inputClass}
          >
            {(Object.keys(PROVIDERS) as AiProvider[]).map((p) => (
              <option key={p} value={p}>{PROVIDERS[p].label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-heading text-muted-foreground">Model{settings.provider === "openrouter" ? " — free models, fallback automatic" : " (blank = default)"}</span>
          {settings.provider === "openrouter" ? (
            <select
              value={settings.model || PROVIDERS.openrouter.defaultModel}
              onChange={(e) => setSettings((s) => ({ ...s, model: e.target.value }))}
              className={inputClass}
            >
              {OPENROUTER_FREE_MODELS.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          ) : (
            <input
              value={settings.model}
              onChange={(e) => setSettings((s) => ({ ...s, model: e.target.value }))}
              placeholder={PROVIDERS[settings.provider].defaultModel}
              className={inputClass}
            />
          )}
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-heading text-muted-foreground">Your API key — {PROVIDERS[settings.provider].keyHint}</span>
          <input
            type="password"
            autoComplete="off"
            value={settings.apiKey}
            onChange={(e) => setSettings((s) => ({ ...s, apiKey: e.target.value }))}
            placeholder="Paste key here"
            className={inputClass}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-heading text-muted-foreground mr-1">Hint level:</span>
        {(["nudge", "hint", "full"] as HintLevel[]).map((level) => (
          <button
            key={level}
            onClick={() => setHintLevel(level)}
            className={`px-4 py-2 rounded-lg font-heading text-sm font-semibold capitalize ${hintLevel === level ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
          >
            {level === "full" ? "Full steps" : level}
          </button>
        ))}
        <label className="ml-2 flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={settings.spoilersOk}
            onChange={(e) => setSettings((s) => ({ ...s, spoilersOk: e.target.checked }))}
            className="h-4 w-4 accent-primary"
          />
          Spoilers OK
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {QUICK_ASKS.map((ask) => (
          <button
            key={ask.label}
            disabled={busy}
            onClick={() => { setHintLevel(ask.level); void send(ask.question, ask.level); }}
            className="px-3 py-2 rounded-lg bg-secondary text-sm font-body text-muted-foreground hover:text-foreground disabled:opacity-50"
          >
            {ask.label}
          </button>
        ))}
      </div>

      {history.length > 0 && (
        <button
          onClick={() => setHistory([])}
          className="text-sm font-body text-muted-foreground hover:text-foreground underline"
        >
          Clear the fire (forget this chat)
        </button>
      )}

      <div className="space-y-3">
        {history.map((msg, i) => (
          <div key={i} className={`rounded-lg px-4 py-3 font-body leading-relaxed ${msg.role === "user" ? "bg-primary/15 border border-primary/30 ml-8" : "bg-secondary/50 border border-border mr-8"}`}>
            <p className="whitespace-pre-wrap">{msg.content}</p>
            {msg.meta && <p className="mt-2 text-xs text-muted-foreground">{msg.meta}</p>}
            {msg.sources && msg.sources.length > 0 && (
              <p className="mt-2 text-xs text-muted-foreground">
                From the guide: {msg.sources.map((s) => `${s.kind} — ${s.title}`).join(" · ")}
              </p>
            )}
          </div>
        ))}
        {busy && <p className="text-muted-foreground font-body">Old Tam is thinking…</p>}
        {error && <p className="rounded-lg px-4 py-3 bg-destructive/10 border border-destructive/30 text-sm font-body">{error}</p>}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); void send(question, hintLevel); }}
        className="flex gap-2"
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. How do I beat the Griffin? What do I brew for a leshen?"
          className={inputClass}
          aria-label="Ask Old Tam"
        />
        <button
          type="submit"
          disabled={busy || !question.trim()}
          className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-heading font-semibold disabled:opacity-50 whitespace-nowrap"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
