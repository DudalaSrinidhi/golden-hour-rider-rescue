import { useEffect, useState } from "react";
import { Activity, RotateCcw, Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { BLOOD_GROUPS, type BloodGroup, type CrashInputs } from "@/lib/rescue";

export type Phase = "monitoring" | "countdown" | "dispatched";

interface Props {
  inputs: CrashInputs;
  onChange: (next: CrashInputs) => void;
  phase: Phase;
  notice: string | null;
  onCrash: () => void;
  onDestroyed: () => void;
  onReset: () => void;
}

export function ControlPanel({
  inputs,
  onChange,
  phase,
  notice,
  onCrash,
  onDestroyed,
  onReset,
}: Props) {
  // The switch renders only in the browser: its hidden input differs from the server's HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      aria-labelledby="control-panel-title"
      className="rounded-2xl border bg-card p-6 shadow-panel"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
          <Activity className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 id="control-panel-title" className="font-display text-lg font-semibold tracking-wide">
            Crash Physics Control Panel
          </h2>
          <p className="text-xs text-muted-foreground">
            Set the conditions, then trigger an event.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div className="space-y-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
            <Label htmlFor="speed">Vehicle Speed before impact (km/h)</Label>
            <span className="font-mono text-sm text-primary" data-testid="speed-value">
              {inputs.speed}
            </span>
          </div>
          {mounted ? (
            <Slider
              id="speed"
              aria-label="Vehicle Speed before impact (km/h)"
              min={0}
              max={120}
              step={1}
              value={[inputs.speed]}
              onValueChange={(v) => onChange({ ...inputs, speed: v[0] ?? inputs.speed })}
            />
          ) : (
            <div className="h-5" />
          )}
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
            <Label htmlFor="gforce">Impact G-Force (G)</Label>
            <span className="font-mono text-sm text-primary" data-testid="gforce-value">
              {inputs.gForce.toFixed(1)}
            </span>
          </div>
          {mounted ? (
            <Slider
              id="gforce"
              aria-label="Impact G-Force (G)"
              min={1}
              max={10}
              step={0.1}
              value={[inputs.gForce]}
              onValueChange={(v) => onChange({ ...inputs, gForce: v[0] ?? inputs.gForce })}
            />
          ) : (
            <div className="h-5" />
          )}
        </div>

        <div className="rounded-xl border bg-background/60 p-4">
          <div className="flex items-center justify-between gap-3">
            <Label
              htmlFor="network"
              className={inputs.online ? "text-muted-foreground" : "text-warning"}
            >
              Offline / No Signal Mode
            </Label>
            {mounted ? (
              <Switch
                id="network"
                aria-label="Mobile Internet (4G/5G)"
                checked={inputs.online}
                onCheckedChange={(online) => onChange({ ...inputs, online })}
              />
            ) : (
              <span className="h-5 w-9 shrink-0" />
            )}
            <Label
              htmlFor="network"
              className={
                inputs.online ? "text-right text-safe" : "text-right text-muted-foreground"
              }
            >
              Mobile Internet (4G/5G)
            </Label>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="blood">Rider Blood Group</Label>
          {mounted ? (
            <Select
              value={inputs.bloodGroup}
              onValueChange={(v) => onChange({ ...inputs, bloodGroup: v as BloodGroup })}
            >
              <SelectTrigger id="blood" className="w-full" aria-label="Rider Blood Group">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {BLOOD_GROUPS.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <div className="flex h-9 items-center rounded-md border px-3 text-sm">
              {inputs.bloodGroup}
            </div>
          )}
        </div>

        <div className="space-y-3 pt-1">
          <Button
            onClick={onCrash}
            disabled={phase !== "monitoring"}
            className="h-12 w-full bg-emergency text-emergency-foreground hover:bg-emergency/90"
          >
            <Zap className="size-4" />
            Simulate Crash Impact
          </Button>
          <Button
            onClick={onDestroyed}
            disabled={phase === "dispatched"}
            className="h-auto min-h-12 w-full whitespace-normal bg-warning py-2 text-warning-foreground hover:bg-warning/90"
          >
            <Smartphone className="size-4 shrink-0" />
            Simulate Phone Destroyed / Cloud Heartbeat Lost
          </Button>
          {phase === "dispatched" && (
            <Button variant="outline" onClick={onReset} className="h-11 w-full">
              <RotateCcw className="size-4" />
              Reset simulation
            </Button>
          )}
        </div>

        <p role="status" className="min-h-5 text-xs text-muted-foreground">
          {notice ?? "A crash is detected only above 4.0 G and 40 km/h."}
        </p>
      </div>
    </section>
  );
}
