import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import {
  Ambulance,
  CheckCircle2,
  Cross,
  Fuel,
  Hospital,
  Radio,
  Siren,
  TriangleAlert,
} from "lucide-react";
import { localText, type LangId } from "@/lib/languages";
import { CUES, type CueId } from "@/lib/voice";
import { LOCATION, formatClock, severityFor, triggerLabel, type Sos } from "@/lib/rescue";

interface Props {
  sos: Sos | null;
  responderAccepted: boolean;
  langId: LangId;
  cues: CueId[];
}

const GOLDEN_HOUR = 60 * 60;
const AMBULANCE_ETA_MIN = 14;

type Status = "skipped" | "selected" | "backup";

const HOSPITALS: {
  name: string;
  short: string;
  km: string;
  icu: string;
  ct: boolean;
  blood: "none" | "match";
  status: Status;
  x: number;
}[] = [
  {
    name: "Choutuppal Rural PHC",
    short: "PHC",
    km: "3.2 km",
    icu: "0",
    ct: false,
    blood: "none",
    status: "skipped",
    x: 350,
  },
  {
    name: "Sunrise Trauma & Ortho Center",
    short: "Sunrise",
    km: "11.5 km",
    icu: "3 Available",
    ct: true,
    blood: "match",
    status: "selected",
    x: 455,
  },
  {
    name: "Kamineni Tertiary Hospital",
    short: "Kamineni",
    km: "24.0 km",
    icu: "5 Available",
    ct: true,
    blood: "match",
    status: "backup",
    x: 565,
  },
];

const STATUS: Record<Status, { label: string; badge: string; pin: string }> = {
  skipped: {
    label: "SKIPPED (Not Trauma-Ready)",
    badge: "border-muted-foreground/40 bg-muted text-muted-foreground",
    pin: "fill-muted-foreground",
  },
  selected: {
    label: "SELECTED & NOTIFIED",
    badge: "border-safe bg-safe text-safe-foreground",
    pin: "fill-safe",
  },
  backup: {
    label: "BACKUP",
    badge: "border-primary/50 bg-primary/15 text-primary",
    pin: "fill-primary",
  },
};

// Schematic corridor: positions are in SVG units, not to scale.
const MAP_W = 640;
const MAP_H = 340;
const CRASH_X = 240;
const DHABA_X = 285;
const AMBULANCE_START_X = 70;
const roadY = (x: number) => 190 + 28 * Math.sin((x / MAP_W) * Math.PI * 1.6);
const roadPath = (from: number, to: number) =>
  Array.from({ length: 41 }, (_, i) => {
    const x = from + ((to - from) * i) / 40;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${roadY(x).toFixed(1)}`;
  }).join(" ");

function Pin({
  x,
  label,
  above,
  fill,
  Icon,
  lift = 0,
}: {
  x: number;
  label: string;
  above: boolean;
  fill: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  lift?: number;
}) {
  const y = roadY(x);
  return (
    <g>
      <circle cx={x} cy={y} r={14} className={`${fill} stroke-background`} strokeWidth={3} />
      <Icon x={x - 8} y={y - 8} width={16} height={16} className="text-background" />
      <text
        x={x}
        y={above ? y - 24 - lift : y + 38 + lift}
        textAnchor="middle"
        className="fill-foreground text-[14px] font-semibold"
      >
        {label}
      </text>
    </g>
  );
}

export function DispatchView({ sos, responderAccepted, langId, cues }: Props) {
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
  const etaMin = Math.max(0, Math.ceil((AMBULANCE_ETA_MIN * 60 - elapsed) / 60));
  const etaText = etaMin > 0 ? `ETA ${etaMin} min${etaMin === 1 ? "" : "s"}` : "On scene";
  const progress = Math.min(1, elapsed / (AMBULANCE_ETA_MIN * 60));
  const ambulanceX = AMBULANCE_START_X + (CRASH_X - 34 - AMBULANCE_START_X) * progress;
  const selected = HOSPITALS.find((h) => h.status === "selected");

  const telemetry = [
    { label: "Impact G-Force", value: `${inputs.gForce.toFixed(1)} G` },
    { label: "Calculated Injury Severity", value: severity },
    { label: "Rider Blood Group", value: inputs.bloodGroup },
    { label: "Trigger Type", value: triggerLabel(inputs, sos.trigger) },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section
        aria-label="Live crash telemetry"
        className="rounded-2xl border border-emergency/60 bg-emergency/10 p-5 shadow-panel"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-emergency">
              <Siren className="size-4 shrink-0 motion-safe:animate-pulse" /> Active crash alert ·
              live telemetry
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-wide">
              {LOCATION.road} · {LOCATION.stretch}
            </h2>
            <p className="font-mono text-sm text-muted-foreground">
              {LOCATION.lat}, {LOCATION.lng} · {inputs.speed} km/h before impact
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-widest text-warning">Golden hour left</p>
            <p
              className="font-display text-3xl font-bold tabular-nums text-warning"
              data-testid="golden-hour"
            >
              {formatClock(GOLDEN_HOUR - elapsed)}
            </p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {telemetry.map((t) => (
            <div key={t.label} className="rounded-xl border bg-card p-3">
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {t.label}
              </dt>
              <dd
                className={`mt-1 font-display text-xl font-semibold ${
                  t.value === "High"
                    ? "text-emergency"
                    : t.value === "Moderate"
                      ? "text-warning"
                      : ""
                }`}
              >
                {t.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 break-all rounded-lg bg-background p-2 font-mono text-xs text-safe">
          {sos.packet}
        </p>
        <p className="mt-3 text-sm text-muted-foreground" data-testid="dispatch-language">
          Local responder alerted in {localText(langId).shown.name}
          {cues.length > 0 && (
            <>
              {" · "}
              <span className="font-semibold text-emergency">
                Rider said by voice: {cues.map((c) => CUES[c].label).join(", ")}
              </span>
            </>
          )}
        </p>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <section
          aria-labelledby="map-heading"
          className="rounded-2xl border bg-card p-5 shadow-panel"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 id="map-heading" className="font-display text-lg font-semibold tracking-wide">
              Highway Route Map · NH-65 corridor
            </h3>
            <span className="shrink-0 text-xs text-muted-foreground">Not to scale</span>
          </div>
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            role="img"
            aria-label={`Map of the NH-65 corridor: crash pin, 108 ambulance approaching (${etaText}), local dhaba 1.4 km away and three hospitals along the route`}
            className="mt-3 h-auto w-full rounded-xl border bg-background"
          >
            <defs>
              <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" fill="none" className="stroke-border" strokeWidth={1} />
              </pattern>
            </defs>
            <rect width={MAP_W} height={MAP_H} fill="url(#map-grid)" opacity={0.5} />
            <path
              d={roadPath(0, MAP_W)}
              fill="none"
              className="stroke-muted"
              strokeWidth={22}
              strokeLinecap="round"
            />
            <path
              d={roadPath(CRASH_X, selected?.x ?? CRASH_X)}
              fill="none"
              className="stroke-safe/50"
              strokeWidth={22}
            />
            <path
              d={roadPath(0, MAP_W)}
              fill="none"
              className="stroke-muted-foreground"
              strokeWidth={2}
              strokeDasharray="10 10"
            />
            <text x={12} y={24} className="fill-muted-foreground text-[13px]">
              ← Vijayawada
            </text>
            <text
              x={MAP_W - 12}
              y={24}
              textAnchor="end"
              className="fill-muted-foreground text-[13px]"
            >
              Hyderabad →
            </text>
            <text
              x={MAP_W / 2}
              y={MAP_H - 14}
              textAnchor="middle"
              className="fill-muted-foreground text-[13px] uppercase tracking-widest"
            >
              NH-65 · {LOCATION.stretch}
            </text>

            {HOSPITALS.map((h, i) => (
              <Pin
                key={h.name}
                x={h.x}
                label={`${h.short} · ${h.km}`}
                above={i % 2 === 0}
                fill={STATUS[h.status].pin}
                Icon={h.status === "selected" ? Cross : Hospital}
              />
            ))}
            <Pin x={DHABA_X} label="Dhaba · 1.4 km" above={false} fill="fill-warning" Icon={Fuel} />

            <circle
              cx={CRASH_X}
              cy={roadY(CRASH_X)}
              r={20}
              className="origin-center fill-emergency/60 [transform-box:fill-box] motion-safe:animate-ping"
            />
            <Pin x={CRASH_X} label="CRASH" above fill="fill-emergency" Icon={TriangleAlert} />
            <Pin
              x={ambulanceX}
              label={`108 · ${etaText}`}
              above
              lift={20}
              fill="fill-primary"
              Icon={Ambulance}
            />
          </svg>

          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full bg-emergency" />
              <span>
                Crash pin · {LOCATION.lat}, {LOCATION.lng}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full bg-primary" />
              <span>
                108 Ambulance · <span data-testid="ambulance-eta">{etaText}</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full bg-warning" />
              <span>
                Local Dhaba · 1.4 km ·{" "}
                {responderAccepted ? "First aid on-scene" : "Responder alerted"}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full bg-safe" />
              <span>Selected hospital · route highlighted</span>
            </li>
          </ul>
        </section>

        <div className="space-y-6">
          <section
            aria-labelledby="triage-heading"
            className="rounded-2xl border bg-card p-5 shadow-panel"
          >
            <h3 id="triage-heading" className="font-display text-lg font-semibold tracking-wide">
              Smart Trauma Triage Comparison
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              The closest clinic is skipped when it cannot treat major trauma.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[430px] border-separate border-spacing-y-2 text-left text-sm">
                <thead className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  <tr>
                    <th scope="col" className="whitespace-nowrap px-2 font-medium">
                      Hospital
                    </th>
                    <th scope="col" className="whitespace-nowrap px-2 font-medium">
                      Distance
                    </th>
                    <th scope="col" className="whitespace-nowrap px-2 font-medium">
                      ICU Beds
                    </th>
                    <th scope="col" className="whitespace-nowrap px-2 font-medium">
                      CT Scan
                    </th>
                    <th scope="col" className="whitespace-nowrap px-2 font-medium">
                      Blood
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {HOSPITALS.map((h) => {
                    const sel = h.status === "selected";
                    const cell = `border-y px-2 py-3 align-top ${sel ? "border-safe/60 bg-safe/10" : "bg-background/60"}`;
                    return (
                      <tr
                        key={h.name}
                        className={h.status === "skipped" ? "text-muted-foreground" : ""}
                      >
                        <th scope="row" className={`${cell} rounded-l-xl border-l font-medium`}>
                          <span className="block text-foreground">{h.name}</span>
                          <span
                            className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS[h.status].badge}`}
                          >
                            {STATUS[h.status].label}
                          </span>
                        </th>
                        <td className={`${cell} whitespace-nowrap font-mono`}>{h.km}</td>
                        <td className={`${cell} whitespace-nowrap`}>{h.icu}</td>
                        <td className={cell}>{h.ct ? "Yes" : "No"}</td>
                        <td className={`${cell} rounded-r-xl border-r`}>
                          {h.blood === "match"
                            ? `${inputs.bloodGroup} match: Yes`
                            : "Blood bank: No"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section
            aria-labelledby="er-heading"
            className="rounded-2xl border border-safe/50 bg-safe/10 p-5 shadow-panel"
          >
            <h3
              id="er-heading"
              className="flex items-center gap-2 font-display text-lg font-semibold tracking-wide text-safe"
            >
              <CheckCircle2 className="size-5 shrink-0" /> Pre-Arrival ER Notification Sent
            </h3>
            <p className="mt-2 text-sm">
              Sunrise Trauma Center's ER team has been alerted to prepare{" "}
              <strong>2 units of {inputs.bloodGroup} blood</strong> and an{" "}
              <strong>ortho-trauma bay</strong> before the ambulance arrives.
            </p>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <li className="rounded-lg border bg-card px-3 py-2">
                2 units · {inputs.bloodGroup} blood
              </li>
              <li className="rounded-lg border bg-card px-3 py-2">Ortho-trauma bay reserved</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
