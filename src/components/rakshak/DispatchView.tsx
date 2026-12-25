import { useEffect, useState } from "react";
import { Ambulance, Droplet, Hospital, Radio } from "lucide-react";
import { LOCATION, formatClock, severityFor, type Sos } from "@/lib/rescue";

interface Props {
  sos: Sos | null;
  responderAccepted: boolean;
}

const GOLDEN_HOUR = 60 * 60;

export function DispatchView({ sos, responderAccepted }: Props) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!sos) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [sos]);

  if (!sos) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border bg-card p-10 text-center shadow-panel">
        <Radio className="mx-auto size-10 text-primary" />
        <h2 className="mt-4 font-display text-2xl font-semibold">Console idle</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          No incoming SOS packets. Incidents appear here the moment a rider's alert is dispatched.
        </p>
      </div>
    );
  }

  const { inputs } = sos;
  const elapsed = now === null ? 0 : Math.max(0, (now - sos.at) / 1000);
  const severity = severityFor(inputs.gForce);
  const fields = sos.packet.split("|");

  const timeline = [
    "SOS packet received and decoded",
    "Crash location locked",
    responderAccepted ? "First aid on-scene · local responder with the victim" : "Local first responders alerted",
    "Nearest 108 ambulance dispatched",
    `Trauma centre pre-alerted · ${inputs.bloodGroup} blood requested`,
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section className="rounded-2xl border bg-card p-6 shadow-panel">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Active incident
            </p>
            <h2 className="truncate font-display text-2xl font-bold tracking-wide">
              {LOCATION.road} · {LOCATION.stretch}
            </h2>
            <p className="font-mono text-sm text-muted-foreground">
              {LOCATION.lat}, {LOCATION.lng}
            </p>
          </div>
          <span className="rounded-full bg-emergency px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emergency-foreground">
            {severity}
          </span>
        </div>

        <div className="mt-5 rounded-xl border border-warning/40 bg-warning/10 p-4">
          <p className="text-[11px] uppercase tracking-widest text-warning">Golden hour remaining</p>
          <p
            className="font-display text-5xl font-bold tabular-nums text-warning"
            data-testid="golden-hour"
          >
            {formatClock(GOLDEN_HOUR - elapsed)}
          </p>
        </div>

        <h3 className="mt-6 text-[11px] uppercase tracking-widest text-muted-foreground">
          Decoded packet
        </h3>
        <p className="mt-2 break-all rounded-lg bg-background p-3 font-mono text-xs text-safe">
          {sos.packet}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {fields.map((f) => (
            <span key={f} className="rounded-md border bg-background/60 px-2 py-1 font-mono text-xs">
              {f}
            </span>
          ))}
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border bg-background/60 p-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              <Ambulance className="size-4 text-primary" /> Ambulance
            </dt>
            <dd className="mt-1 font-medium">108 Unit · en route</dd>
            <dd className="text-xs text-muted-foreground">Sample ETA 9 min</dd>
          </div>
          <div className="rounded-xl border bg-background/60 p-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              <Hospital className="size-4 text-primary" /> Trauma centre
            </dt>
            <dd className="mt-1 font-medium">Nearest centre alerted</dd>
            <dd className="text-xs text-muted-foreground">Team on standby</dd>
          </div>
          <div className="rounded-xl border bg-background/60 p-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
              <Droplet className="size-4 text-emergency" /> Blood
            </dt>
            <dd className="mt-1 font-medium">{inputs.bloodGroup} requested</dd>
            <dd className="text-xs text-muted-foreground">From rider's Medical ID</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border bg-card p-6 shadow-panel">
        <h3 className="font-display text-lg font-semibold tracking-wide">Response timeline</h3>
        <ol className="mt-4 space-y-4">
          {timeline.map((t) => (
            <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
              <span className="mt-1.5 size-2.5 rounded-full bg-safe" />
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <dl className="mt-6 space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Impact</dt>
            <dd className="font-mono">{inputs.gForce.toFixed(1)} G</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Speed before impact</dt>
            <dd className="font-mono">{inputs.speed} km/h</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Trigger</dt>
            <dd>{sos.trigger === "destroyed" ? "Cloud heartbeat lost" : "Countdown expired"}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
