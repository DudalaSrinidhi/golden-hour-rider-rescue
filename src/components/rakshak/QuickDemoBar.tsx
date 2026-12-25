import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface DemoNote {
  text: string;
  tone: "safe" | "alert" | "neutral";
}

interface Props {
  note: DemoNote | null;
  onFalseAlarm: () => void;
  onSevereCrash: () => void;
  onPhoneCrushed: () => void;
  onResetAll: () => void;
}

const TONE: Record<DemoNote["tone"], string> = {
  safe: "border-safe/50 bg-safe/10 text-safe",
  alert: "border-emergency/50 bg-emergency/10 text-emergency",
  neutral: "border-border bg-background/60 text-muted-foreground",
};

export function QuickDemoBar({
  note,
  onFalseAlarm,
  onSevereCrash,
  onPhoneCrushed,
  onResetAll,
}: Props) {
  return (
    <section
      aria-labelledby="demo-bar-title"
      className="rounded-2xl border bg-card p-4 shadow-panel"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <h2
          id="demo-bar-title"
          className="shrink-0 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground"
        >
          Quick Demo Bar
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-auto min-h-9 whitespace-normal py-2 text-left"
            onClick={onFalseAlarm}
          >
            Test False Alarm (Pocket Drop at 0 km/h)
          </Button>
          <Button
            size="sm"
            className="h-auto min-h-9 whitespace-normal bg-emergency py-2 text-left text-emergency-foreground hover:bg-emergency/90"
            onClick={onSevereCrash}
          >
            Preset 1: Severe Bike Crash (Offline SMS)
          </Button>
          <Button
            size="sm"
            className="h-auto min-h-9 whitespace-normal bg-warning py-2 text-left text-warning-foreground hover:bg-warning/90"
            onClick={onPhoneCrushed}
          >
            Preset 2: Phone Crushed (Dead-Man's Switch)
          </Button>
          <Button variant="ghost" size="sm" className="min-h-9" onClick={onResetAll}>
            <RotateCcw className="size-4" /> Reset All
          </Button>
        </div>
      </div>
      {note && (
        <p
          role="status"
          data-testid="demo-note"
          className={`mt-3 rounded-lg border px-3 py-2 text-sm font-medium ${TONE[note.tone]}`}
        >
          {note.text}
        </p>
      )}
    </section>
  );
}
