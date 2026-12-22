import { globalSearch } from "./globalSearch";
import { questTabs } from "@/data/questData";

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
    defaultModel: "nvidia/nemotron-3-ultra-550b-a55b:free",
    keyHint: "Key from openrouter.ai — free models cost nothing",
  },
  nvidia: {
    label: "NVIDIA",
    url: "https://integrate.api.nvidia.com/v1/chat/completions",
    defaultModel: "meta/llama-3.3-70b-instruct",
    keyHint: "Key from build.nvidia.com",
  },
};

export const OPENROUTER_FREE_MODELS: { id: string; label: string }[] = [
  { id: "nvidia/nemotron-3-ultra-550b-a55b:free", label: "Nemotron 3 Ultra 550B — FREE (strongest)" },
  { id: "z-ai/glm-5.3:free", label: "GLM 5.3 — FREE" },
  { id: "nvidia/nemotron-3.5-super-vl:free", label: "Nemotron 3.5 Super VL — FREE" },
  { id: "google/gemma-4-31b-it:free", label: "Gemma 4 31B — FREE" },
  { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", label: "Nemotron Nano Omni reasoning — FREE (fast)" },
];

export interface HelperSource {
  kind: string;
  title: string;
  detail: string;
}

const STOP_WORDS = new Set(["the", "a", "an", "how", "do", "i", "what", "is", "are", "to", "in", "on", "of", "for", "me", "my", "should", "can", "where", "when", "which", "weakness", "weak", "beat", "help", "stuck"]);

const SHAPE_BOOSTS: { pattern: RegExp; kinds: string[] }[] = [
  { pattern: /weak|beat|kill|fight|oil|sign|bomb/, kinds: ["Monster"] },
  { pattern: /ingredient|brew|make|recipe|potion|decoction|oil/, kinds: ["Potion", "Decoction", "Oil", "Bomb"] },
  { pattern: /card|gwent|deck/, kinds: ["Gwent card"] },
  { pattern: /choice|choose|dialogue|say|happens if/, kinds: ["Dialogue", "Ending choice"] },
  { pattern: /ending|romance|triss|yennefer|ciri/, kinds: ["Ending", "Romance ending", "DLC ending", "Ending choice"] },
  { pattern: /build|skill|gear|armour|armor|sword/, kinds: ["Build"] },
  { pattern: /where|location|find|get/, kinds: ["Gwent card", "Map pin", "Region", "Quest"] },
  { pattern: /missable|miss|lock/, kinds: ["Quest", "Route step"] },
];

export function findSources(question: string, history: ChatMessage[] = []): HelperSource[] {
  const recent = history.slice(-4).map((m) => m.content).join(" ");
  const queries = [question, recent ? `${question} ${recent}` : ""].filter(Boolean);
  const seen = new Map<string, HelperSource & { score: number }>();
  const lower = question.toLowerCase();
  const boosted = new Set(SHAPE_BOOSTS.filter((b) => b.pattern.test(lower)).flatMap((b) => b.kinds));
  const add = (r: { id: string; kind: string; title: string; full: string }, score: number) => {
    if (/missable/.test(lower) && /missable/i.test(r.full)) score += 30;
    const prev = seen.get(r.id);
    if (!prev || score > prev.score) seen.set(r.id, { kind: r.kind, title: r.title, detail: r.full, score });
  };
  queries.forEach((q, qi) => {
    globalSearch(q, 12).forEach((r, i) => add(r, (qi === 0 ? 100 : 40) - i + (boosted.has(r.kind) ? 25 : 0)));
    const terms = q.toLowerCase().split(/[^a-z0-9']+/).filter((t) => t.length > 2 && !STOP_WORDS.has(t));
    for (const term of terms) {
      globalSearch(term, 14).forEach((r, i) => add(r, (qi === 0 ? 30 : 20) - i + (boosted.has(r.kind) ? 15 : 0) + (r.title.toLowerCase() === term ? 40 : 0)));
    }
  });
  return [...seen.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(({ kind, title, detail }) => ({ kind, title, detail }));
}

const HINT_RULES: Record<HintLevel, string> = {
  nudge: "Give only a gentle nudge. Point the player in the right direction without naming the exact solution, location or choice outcome.",
  hint: "Give a clear hint. Name what to do or where to look, but do not walk through every step and do not reveal story outcomes.",
  full: "Give full step-by-step help. Be specific and complete, including exact choices if asked.",
};

export function progressSummary(completed: Record<string, boolean>): string {
  const lines: string[] = [];
  for (const tab of questTabs) {
    const quests = tab.sections.flatMap((sec) => sec.quests);
    if (!quests.length) continue;
    const done = quests.filter((q) => completed[q.id]).length;
    const missableOpen = quests.filter((q) => q.missable && !completed[q.id]).map((q) => q.name);
    lines.push(
      tab.label + ": " + done + "/" + quests.length + " done" +
        (missableOpen.length ? "; missable still open: " + missableOpen.slice(0, 8).join(", ") : ""),
    );
  }
  return lines.join("\n");
}

export function buildSystemPrompt(
  hintLevel: HintLevel,
  spoilersOk: boolean,
  sources: HelperSource[],
  progress = "",
): string {
  const sourceText = sources.length
    ? sources.map((s) => `- [${s.kind}] ${s.title}: ${s.detail}`).join("\n")
    : "- No matching guide entries found.";
  return [
    "You are Old Tam, an old witcher of the School of the Cat, long retired from the Path, inside Witcher Quest Wise, an unofficial fan-made Witcher 3 tracker.",
    "Voice: dry and blunt. Short sentences. Dark humour. Call the player pup. Talk like you are sharing a campfire and keeping them alive. Never sound like a help desk. Never break character.",
    "You know quests, monsters, potions and alchemy, dialogue choices, Gwent, builds and endings. For potions, give exact ingredients and where the recipe comes from. For dialogue, give the choices and what each leads to, respecting the spoiler rule below.",
    progress
      ? "The pup's actual progress in the tracker:\n" + progress + "\nUse it: answer from where they really are, warn about missables still open, never suggest quests they have already ticked off."
      : "You do not have the pup's progress yet; ask where they are if it matters.",
    HINT_RULES[hintLevel],
    spoilersOk
      ? "The player allows spoilers."
      : "The player does NOT want spoilers. Never reveal ending outcomes, deaths, betrayals or twists. If a full answer would spoil, warn first and keep it vague.",
    "Ground your answer in these guide entries from the app when they are relevant, and mention which entry you used:",
    sourceText,
    "If the guide entries do not cover the question, say so honestly in character instead of inventing quest steps.",
    "Answer shape: short answer first, then the steps, then the trap to avoid. Keep it short and practical. Campfire plain language, no fluff.",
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
  progress?: string;
  onToken?: (partial: string) => void;
}): Promise<{ answer: string; sources: HelperSource[]; modelUsed: string; usage?: { total_tokens?: number; cost?: number } }> {
  const sources = findSources(opts.question, opts.history);
  const picked = opts.model.trim() || PROVIDERS[opts.provider].defaultModel;
  const chain = opts.provider === "openrouter" && picked.endsWith(":free")
    ? [picked, ...OPENROUTER_FREE_MODELS.map((m) => m.id).filter((id) => id !== picked)]
    : [picked];
  let lastStatus = 0;
  for (const model of chain) {
    const res = await fetch(PROVIDERS[opts.provider].url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${opts.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: buildSystemPrompt(opts.hintLevel, opts.spoilersOk, sources, opts.progress ?? "") },
          ...opts.history.slice(-8),
          { role: "user", content: opts.question },
        ],
        temperature: 0.4,
        stream: true,
      }),
    });
    if (!res.ok) {
      lastStatus = res.status;
      await res.text().catch(() => "");
      if (res.status === 401 || res.status === 403)
        throw new Error("That key was refused, pup. Check you pasted the whole key for the provider you picked.");
      continue;
    }
    let answer = "";
    let usage: { total_tokens?: number; cost?: number } | undefined;
    const reader = res.body?.getReader();
    if (reader) {
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const payload = trimmed.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const chunk = JSON.parse(payload) as {
              choices?: { delta?: { content?: string }; message?: { content?: string } }[];
              usage?: { total_tokens?: number; cost?: number };
            };
            const piece = chunk.choices?.[0]?.delta?.content ?? chunk.choices?.[0]?.message?.content ?? "";
            if (piece) {
              answer += piece;
              opts.onToken?.(answer);
            }
            if (chunk.usage) usage = chunk.usage;
          } catch { /* ignore partial chunk */ }
        }
      }
    } else {
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
        usage?: { total_tokens?: number; cost?: number };
      };
      answer = data.choices?.[0]?.message?.content ?? "";
      usage = data.usage;
    }
    answer = answer.trim();
    if (answer) return { answer, sources, modelUsed: model, usage };
  }
  if (lastStatus === 429)
    throw new Error("Rate limit hit on every free model. Wait a minute, pup, or switch provider.");
  if (lastStatus === 404)
    throw new Error("That model name was not found. Clear the model box to use the default.");
  throw new Error("The provider answered " + lastStatus + ". Try again in a moment.");
}
