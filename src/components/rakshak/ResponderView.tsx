import { BellRing, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOCATION, severityFor, type Sos } from "@/lib/rescue";

interface Props {
  sos: Sos | null;
  accepted: boolean;
  onAccept: () => void;
}

const FIRST_AID = [
  "Make the scene safe. Stop traffic and switch off the engine.",
  "Do not remove the helmet or move the rider unless there is fire.",
  "Check breathing. Press firmly on any heavy bleeding.",
  "Stay with the rider until the 108 ambulance arrives.",
];

export function ResponderView({ sos, accepted, onAccept }: Props) {
  if (!sos) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border bg-card p-10 text-center shadow-panel">
        <ShieldCheck className="mx-auto size-10 text-safe" />
        <h2 className="mt-4 font-display text-2xl font-semibold">No active alerts</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Village first responders are on standby. Trigger a crash in the Rider Mobile App to send
          an alert here.
        </p>
      </div>
    );
  }

  const { inputs } = sos;
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <section className="rounded-2xl border border-emergency/50 bg-card p-6 shadow-panel">
        <div className="flex items-center gap-3 text-emergency">
          <BellRing className="size-6 shrink-0 motion-safe:animate-pulse" />
          <h2 className="font-display text-2xl font-bold tracking-wide">CRASH NEARBY</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          A rider needs help. You are one of the closest trained volunteers.
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-xl border bg-background/60 p-4">
          <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="font-medium">
              {LOCATION.road}, {LOCATION.stretch}
            </p>
            <p className="font-mono text-sm text-muted-foreground">
              {LOCATION.lat}, {LOCATION.lng}
            </p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Severity", severityFor(inputs.gForce)],
            ["Impact", `${inputs.gForce.toFixed(1)} G`],
            ["Speed", `${inputs.speed} km/h`],
            ["Blood group", inputs.bloodGroup],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border bg-background/60 p-3">
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">{k}</dt>
              <dd className="mt-1 font-display text-xl font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 break-all rounded-lg bg-background p-3 font-mono text-xs text-safe">
          {sos.packet}
        </p>

        {accepted ? (
          <p
            role="status"
            className="mt-5 flex items-center gap-2 rounded-xl border border-safe/40 bg-safe/10 p-4 text-sm font-medium text-safe"
          >
            <CheckCircle2 className="size-5 shrink-0" />
            You are responding. 108 dispatch has been told you are on the way.
          </p>
        ) : (
          <Button
            onClick={onAccept}
            className="mt-5 h-14 w-full bg-safe font-display text-base font-bold tracking-wide text-safe-foreground hover:bg-safe/90"
          >
            I AM RESPONDING
          </Button>
        )}
      </section>

      <section className="rounded-2xl border bg-card p-6 shadow-panel">
        <h3 className="font-display text-lg font-semibold tracking-wide">Before the ambulance</h3>
        <ol className="mt-4 space-y-3">
          {FIRST_AID.map((step, i) => (
            <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
              <span className="grid size-7 place-items-center rounded-full bg-primary/15 font-mono text-xs text-primary">
                {i + 1}
              </span>
              <span className="pt-0.5 text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
