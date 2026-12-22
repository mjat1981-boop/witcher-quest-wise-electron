import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { QuestSection as QuestSectionType } from "@/data/questData";
import { QuestItem } from "./QuestItem";

interface QuestSectionProps {
  section: QuestSectionType;
  completed: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerMode?: boolean;
  forceOpen?: boolean;
}

export function QuestSection({ section, completed, onToggle, spoilerMode = false, forceOpen = false }: QuestSectionProps) {
  const storageKey = `witcher-section-open-${section.id}`;
  const [isOpen, setIsOpen] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) return saved === "1";
    } catch { /* ignore */ }
    const total = section.quests.length;
    const done = section.quests.filter((q) => completed[q.id]).length;
    return !(total > 0 && done === total);
  });
  useEffect(() => {
    try { localStorage.setItem(storageKey, isOpen ? "1" : "0"); } catch { /* ignore */ }
  }, [storageKey, isOpen]);
  const open = forceOpen || isOpen;
  const total = section.quests.length;
  const done = section.quests.filter((q) => completed[q.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!open)} aria-expanded={open}
        className="w-full flex items-center justify-between py-3 px-1 border-b border-border hover:border-primary/50 transition-colors group"
      >
        <div className="flex items-center gap-3">
          {open ? (
            <ChevronDown className="h-5 w-5 text-primary" />
          ) : (
            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          )}
          <h3 className="font-heading text-xl font-semibold text-foreground">
            {section.title}
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-sm font-heading text-muted-foreground min-w-[60px] text-right">
            {done}/{total}
          </span>
        </div>
      </button>
      {open && (
        <div className="mt-3 space-y-2">
          {section.quests.map((quest) => (
            <QuestItem
              key={quest.id}
              quest={quest}
              isCompleted={!!completed[quest.id]}
              onToggle={onToggle}
              spoilerMode={spoilerMode}
            />
          ))}
        </div>
      )}
    </div>
  );
}
