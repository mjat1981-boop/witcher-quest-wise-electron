import { Download, RotateCcw, Upload } from "lucide-react";
import { useRef } from "react";
import witcherHero from "@/assets/witcher-hero.jpg";

interface GuideHeaderProps {
  totalDone: number;
  totalItems: number;
  onReset: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export function GuideHeader({ totalDone, totalItems, onReset, onExport, onImport }: GuideHeaderProps) {
  const importRef = useRef<HTMLInputElement>(null);
  const pct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <div className="relative overflow-hidden rounded-xl mb-8">
      <img
        src={witcherHero}
        alt="The Witcher 3 Wild Hunt dark fantasy landscape"
        className="w-full h-48 sm:h-64 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary text-glow">
              Witcher Quest Wise
            </h1>
            <p className="text-muted-foreground text-lg mt-1 font-body">
              The Witcher 3: Wild Hunt — Complete Guide
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={onExport} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors text-sm font-heading">
              <Download className="h-4 w-4" /> Export
            </button>
            <button onClick={() => importRef.current?.click()} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors text-sm font-heading">
              <Upload className="h-4 w-4" /> Import
            </button>
            <input
              ref={importRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onImport(file);
                event.target.value = "";
              }}
            />
            <button
              onClick={() => {
                if (window.confirm("Reset ALL progress, including quests, Gwent, decks, route and map? Export a backup first if you might want it back.")) {
                  onReset();
                }
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors text-sm font-heading"
            >
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-muted-foreground font-heading">Overall Progress</span>
            <span className="text-primary font-heading font-semibold">
              {pct}% — {totalDone}/{totalItems}
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
