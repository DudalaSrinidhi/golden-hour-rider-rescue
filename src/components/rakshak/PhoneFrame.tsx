import { HeartPulse, MapPin, Mic, Radio, ShieldCheck, Signal, SignalZero } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOCATION, SMS_LIMIT, type CrashInputs, type Sos } from "@/lib/rescue";
import type { Phase } from "./ControlPanel";

interface Props {
  inputs: CrashInputs;
  phase: Phase;
  seconds: number;
  sos: Sos | null;
  onCancel: () => void;
}

export function PhoneFrame({ inputs, phase, seconds, sos, onCancel }: Props) {
  return (
    <div className="relative mx-auto w-[320px] shrink-0">
      <div className="rounded-[3rem] border border-border bg-phone p-3 shadow-phone">
        <div
          data-testid="phone-screen"
          data-phase={phase}
          className={`relative flex h-[640px] flex-col overflow-hidden rounded-[2.4rem] ${
            phase === "countdown" ? "animate-emergency-flash bg-emergency" : "bg-background"
          }`}
        >
          <div className="absolute left-1/2 top-2 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-phone" />
          <div className="flex items-center justify-between px-7 pt-3 font-mono text-[11px] text-muted-foreground">
            <span className={phase === "countdown" ? "text-emergency-foreground" : ""}>RAKSHAK</span>
            <span
              className={`flex items-center gap-1 ${phase === "countdown" ? "text-emergency-foreground" : ""}`}
            >
              {inputs.online ? <Signal className="size-3" /> : <SignalZero className="size-3" />}
              {inputs.online ? "4G/5G" : "No signal"}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-6 pt-6">
            {phase === "monitoring" && <Monitoring inputs={inputs} />}
            {phase === "countdown" && <Countdown seconds={seconds} onCancel={onCancel} />}
            {phase === "dispatched" && sos && <Dispatched sos={sos} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Monitoring({ inputs }: { inputs: CrashInputs }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 rounded-full border border-safe/40 bg-safe/10 px-3 py-2 text-xs font-medium text-safe">
        <span className="size-2 shrink-0 animate-pulse rounded-full bg-safe" />
        Monitoring Active — Highway Mode
      </div>

      <div className="rounded-2xl border bg-card p-4 text-center">
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Current speed</p>
        <p className="font-display text-6xl font-bold leading-none tracking-tight">
          {inputs.speed}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">km/h</p>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
          <MapPin className="size-3.5 text-primary" /> GPS lock
        </div>
        <p className="mt-2 font-mono text-sm">
          {LOCATION.lat}, {LOCATION.lng}
        </p>
        <p className="text-xs text-muted-foreground">
          {LOCATION.road}, {LOCATION.stretch}
        </p>
      </div>

      <div className="rounded-2xl border border-emergency/40 bg-linear-to-br from-emergency/20 to-card p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-emergency">
            <HeartPulse className="size-4" /> Emergency Medical ID
          </span>
          <ShieldCheck className="size-4 text-muted-foreground" />
        </div>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold">Arjun Reddy</p>
            <p className="text-xs text-muted-foreground">Age 27 · Two-wheeler rider</p>
          </div>
          <div className="rounded-lg bg-emergency px-3 py-1 text-center text-emergency-foreground">
            <p className="text-[9px] uppercase tracking-wider">Blood</p>
            <p className="font-display text-xl font-bold leading-none" data-testid="id-blood">
              {inputs.bloodGroup}
            </p>
          </div>
        </div>
        <dl className="mt-3 space-y-1 text-xs">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Allergies</dt>
            <dd>None known</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Emergency contact</dt>
            <dd className="whitespace-nowrap font-mono">+91 98XXX XX210</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Countdown({ seconds, onCancel }: { seconds: number; onCancel: () => void }) {
  return (
    <div className="flex h-full flex-col items-center text-center text-emergency-foreground">
      <p className="font-display text-xl font-bold uppercase tracking-widest">Crash detected</p>
      <p className="mt-1 text-xs opacity-90">Sending SOS automatically in</p>

      <div className="relative my-6 grid size-44 place-items-center">
        <span className="absolute inset-0 rounded-full border-4 border-emergency-foreground/70 motion-safe:animate-ping" />
        <span className="absolute inset-3 rounded-full bg-emergency-foreground/15" />
        <span
          role="timer"
          aria-live="off"
          data-testid="countdown"
          className="relative font-display text-8xl font-bold leading-none tabular-nums"
        >
          {seconds}
        </span>
      </div>

      <Button
        onClick={onCancel}
        className="relative z-10 h-20 w-full rounded-2xl bg-safe font-display text-lg font-bold tracking-wide text-safe-foreground shadow-lg hover:bg-safe/90"
      >
        I AM OKAY (CANCEL)
      </Button>

      <div className="mt-auto flex items-center gap-2 rounded-full bg-background/30 px-4 py-2 text-xs">
        <Mic className="size-4 motion-safe:animate-pulse" />
        Listening for voice cancel...
      </div>
    </div>
  );
}

function Dispatched({ sos }: { sos: Sos }) {
  const destroyed = sos.trigger === "destroyed";
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-emergency/50 bg-emergency/15 p-4 text-center">
        <Radio className="mx-auto size-8 text-emergency motion-safe:animate-pulse" />
        <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-wide text-emergency">
          SOS DISPATCHED AUTONOMOUSLY
        </h3>
        <p className="mt-2 text-xs text-muted-foreground">
          {destroyed
            ? "Phone heartbeat lost. The cloud sent the alert from the last known position."
            : sos.inputs.online
              ? "No response from rider. Alert sent over mobile internet."
              : "No response from rider. Alert sent as an offline SMS."}
        </p>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
          <span>SMS packet</span>
          <span className="font-mono">
            {sos.packet.length}/{SMS_LIMIT}
          </span>
        </div>
        <p
          data-testid="sos-packet"
          className="mt-2 break-all rounded-lg bg-background p-3 font-mono text-xs leading-relaxed text-safe"
        >
          {sos.packet}
        </p>
      </div>

      <ul className="space-y-2 text-xs">
        {["Local first responders alerted", "108 trauma dispatch notified", "Medical ID shared"].map(
          (t) => (
            <li key={t} className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2">
              <span className="size-2 shrink-0 rounded-full bg-safe" />
              {t}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
