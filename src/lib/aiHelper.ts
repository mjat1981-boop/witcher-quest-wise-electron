import { globalSearch } from "./globalSearch";

export type AiProvider = "groq" | "openrouter" | "nvidia";
export type HintLevel = "nudge" | "hint" | "full";

export const PROVIDERS: Record<AiProvider, { label: string; url: string; defaultModel: string; keyHint: string }> = {
  groq: {
    label: "Groq (free)",
    url: "https://api.groq.com/openai/v1/chat/completions",
    defaultModel: "llama-3.3-70b-versatile",
    keyHint: "Free key from console.groq.com",
  },
  openrouter: {
    label: "OpenRouter (free models)",
    url: "https://openrouter.ai/api/v1/chat/completions",
    defaultModel: "meta/muse-ember-1.1:free",
    keyHint: "Key from openrouter.ai — free models cost nothing",
  },
  nvidia: {
    label: "NVIDIA",
    url: "https://integrate.api.nvidia.com/v1/chat/completions",
    defaultModel: "meta/llama-3.3-70b-instruct",
    keyHint: "Key from build.nvidia.com",
  },
};

export interface HelperSource {
  kind: string;
  title: string;
  detail: string;
}

const STOP_WORDS = new Set(["the", "a", "an", "how", "do", "i", "what", "is", "are", "to", "in", "on", "of", "for", "me", "my", "should", "can", "where", "when", "which", "weakness", "weak", "beat", "help", "stuck"]);

export function findSources(question: string): HelperSource[] {
  const direct = globalSearch(question, 6);
  if (direct.length > 0) {
    return direct.map((r) => ({ kind: r.kind, title: r.title, detail: r.detail }));
  }
  const terms = question.toLowerCase().split(/[^a-z0-9']+/).filter((t) => t.length > 2 && !STOP_WORDS.has(t));
  const seen = new Map<string, HelperSource>();
  for (const term of terms) {
    for (const r of globalSearch(term, 4)) {
      if (!seen.has(r.id)) seen.set(r.id, { kind: r.kind, title: r.title, detail: r.detail });
    }
  }
  return [...seen.values()].slice(0, 6);
}

const HINT_RULES: Record<HintLevel, string> = {
  nudge: "Give only a gentle nudge. Point the player in the right direction without naming the exact solution, location or choice outcome.",
  hint: "Give a clear hint. Name what to do or where to look, but do not walk through every step and do not reveal story outcomes.",
  full: "Give full step-by-step help. Be specific and complete, including exact choices if asked.",
};

export function buildSystemPrompt(hintLevel: HintLevel, spoilersOk: boolean, sources: HelperSource[]): string {
  const sourceText = sources.length
    ? sources.map((s) => `- [${s.kind}] ${s.title}: ${s.detail}`).join("\n")
    : "- No matching guide entries found.";
  return [
    "You are the quest helper inside Witcher Quest Wise, an unofficial fan-made Witcher 3 tracker.",
    "Help the player with quests, monsters, Gwent, builds, endings and exploration.",
    HINT_RULES[hintLevel],
    spoilersOk
      ? "The player allows spoilers."
      : "The player does NOT want spoilers. Never reveal ending outcomes, deaths, betrayals or twists. If a full answer would spoil, warn first and keep it vague.",
    "Ground your answer in these guide entries from the app when they are relevant, and mention which entry you used:",
    sourceText,
    "If the guide entries do not cover the question, say so honestly instead of inventing quest steps.",
    "Keep answers short and practical. Plain language, no fluff.",
  ].join("\n");
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function askHelper(opts: {
  provider: AiProvider;
  apiKey: string;
  model: string;
  hintLevel: HintLevel;
  spoilersOk: boolean;
  history: ChatMessage[];
  question: string;
}): Promise<{ answer: string; sources: HelperSource[] }> {
  const sources = findSources(opts.question);
  const res = await fetch(PROVIDERS[opts.provider].url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${opts.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: opts.model.trim() || PROVIDERS[opts.provider].defaultModel,
      messages: [
        { role: "system", content: buildSystemPrompt(opts.hintLevel, opts.spoilersOk, sources) },
        ...opts.history.slice(-8),
        { role: "user", content: opts.question },
      ],
      temperature: 0.4,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Provider returned ${res.status}. ${text.slice(0, 200)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const answer = data.choices?.[0]?.message?.content?.trim();
  if (!answer) throw new Error("The provider sent back an empty answer. Try again or pick another model.");
  return { answer, sources };
}
