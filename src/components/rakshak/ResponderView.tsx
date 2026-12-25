import { useEffect, useState } from "react";
import {
  Bike,
  CheckCircle2,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Navigation,
  Radar,
  Square,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fillAlert, localText, type LangId, type Language } from "@/lib/languages";
import { LOCATION, severityFor, type Sos } from "@/lib/rescue";
import { CUES, type CueId } from "@/lib/voice";

interface Props {
  sos: Sos | null;
  reached: boolean;
  onReached: () => void;
  onLoadSample: () => void;
  langId: LangId;
  cues: CueId[];
}

const RESPONDER = "Sri Sai Highway Dhaba & HP Petrol Pump";
const DISTANCE = "1.4 km";

export function ResponderView({ sos, reached, onReached, onLoadSample, langId, cues }: Props) {
  const [speaking, setSpeaking] = useState<LangId | null>(null);
  const [audioNote, setAudioNote] = useState<string | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const local = localText(langId);
  const english = localText("en");
  const hasLocal = local.shown.id !== "en";
  const guideLangs: { lang: Language; steps: string[] }[] = [
    { lang: english.shown, steps: english.text.steps },
    ...(hasLocal ? [{ lang: local.shown, steps: local.text.steps }] : []),
  ];

  const toggleAudio = ({ lang, steps }: (typeof guideLangs)[number]) => {
    const synth = window.speechSynthesis;
    if (!synth) {
      setAudioNote("This browser cannot play the audio guide. Please read the steps below.");
      return;
    }
    synth.cancel();
    if (speaking === lang.id) {
      setSpeaking(null);
      return;
    }
    const prefix = lang.speech.split("-")[0] ?? "";
    const voices = synth.getVoices();
    if (voices.length > 0 && !voices.some((v) => v.lang.toLowerCase().startsWith(prefix))) {
      setAudioNote(`This device has no ${lang.name} voice installed. Please read the steps below.`);
      setSpeaking(null);
      return;
    }
    setAudioNote(null);
    const u = new SpeechSynthesisUtterance(steps.map((s, i) => `${i + 1}. ${s}`).join(" "));
    u.lang = lang.speech;
    u.rate = 0.9;
    u.onend = () => setSpeaking((cur) => (cur === lang.id ? null : cur));
    u.onerror = () => setSpeaking((cur) => (cur === lang.id ? null : cur));
    setSpeaking(lang.id);
    synth.speak(u);
  };

  if (!sos) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border bg-card p-10 text-center shadow-panel">
        <Radar className="mx-auto size-10 text-safe" />
        <h2 className="mt-4 font-display text-2xl font-semibold">
          Standby — Monitoring 3 km Radius along NH-65
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {RESPONDER} is registered as a local first responder. A crash dispatched from the Rider
          Mobile App appears here automatically.
        </p>
        <Button onClick={onLoadSample} variant="outline" className="mt-6">
          Load Sample Crash Alert
        </Button>
      </div>
    );
  }

  const { inputs } = sos;
  const time = new Date(sos.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const localAlert = fillAlert(local.text.alert, {
    dist: DISTANCE,
    road: LOCATION.road,
    blood: inputs.bloodGroup,
  });
  const dir = local.shown.rtl ? "rtl" : "ltr";
  const localName =
    local.shown.id === local.requested.id
      ? local.shown.name
      : `${local.shown.name} (no checked ${local.requested.name} translation yet)`;
  const alertText = `Bike crash ${DISTANCE} from you on ${LOCATION.road}, ${LOCATION.stretch}. Impact ${inputs.gForce.toFixed(1)} G at ${inputs.speed} km/h (${severityFor(inputs.gForce)} severity). Rider blood group ${inputs.bloodGroup}. 108 ambulance informed. Please go now.`;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5 shadow-panel">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
            Registered local responder
          </p>
          <h2 className="font-display text-xl font-bold tracking-wide">
            {RESPONDER} ({DISTANCE} from crash)
          </h2>
        </div>
        <span
          role="status"
          data-testid="responder-status"
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
            reached
              ? "bg-safe text-safe-foreground"
              : "bg-emergency text-emergency-foreground motion-safe:animate-pulse"
          }`}
        >
          {reached ? "First Aid On-Scene" : "Crash Alert Received"}
        </span>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="space-y-6">
          <section
            aria-labelledby="alerts-heading"
            className="rounded-2xl border bg-card p-6 shadow-panel"
          >
            <h3 id="alerts-heading" className="font-display text-lg font-semibold tracking-wide">
              Incoming SMS & WhatsApp alert
            </h3>

            <div className="mt-4 rounded-xl border bg-background/60 p-4">
              <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-2 font-medium text-foreground">
                  <MessageSquareText className="size-4 text-primary" /> SMS · RKSHAK
                </span>
                <span>{time}</span>
              </div>
              <div className="mt-3 rounded-2xl rounded-tl-sm bg-muted p-3 text-sm">
                {hasLocal && (
                  <p
                    lang={local.shown.id}
                    dir={dir}
                    className="mb-2 text-base"
                    data-testid="local-alert"
                  >
                    {localAlert}
                  </p>
                )}
                <p className={hasLocal ? "text-muted-foreground" : ""}>
                  RAKSHAK-NET ALERT: {alertText}
                </p>
              </div>
              <p className="mt-2 break-all rounded-lg bg-background p-2 font-mono text-xs text-safe">
                {sos.packet}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-safe/30 bg-safe/5 p-4">
              <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-2 font-medium text-foreground">
                  <MessageCircle className="size-4 text-safe" /> WhatsApp · Rakshak-Net Alerts
                </span>
                <span>{time}</span>
              </div>
              <div className="mt-3 rounded-2xl rounded-tl-sm bg-safe/15 p-3 text-sm">
                <p className="font-semibold">🚨 CRASH NEARBY — {DISTANCE} from you</p>
                {hasLocal && (
                  <p lang={local.shown.id} dir={dir} className="mt-1 text-base">
                    {localAlert}
                  </p>
                )}
                <p className={`mt-1 ${hasLocal ? "text-muted-foreground" : ""}`}>{alertText}</p>
                <p className="mt-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" /> Location pin: {LOCATION.lat},{" "}
                  {LOCATION.lng}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-muted-foreground" data-testid="alert-language">
              Local language for this region: {localName}.
            </p>
            {cues.length > 0 && (
              <div
                className="mt-3 rounded-xl border border-emergency/50 bg-emergency/10 p-3 text-sm"
                data-testid="rider-voice-report"
              >
                <p className="font-semibold text-emergency">Rider said by voice</p>
                <p className="mt-1">{cues.map((c) => CUES[c].label).join(" · ")}</p>
              </div>
            )}
          </section>

          <section
            aria-labelledby="nav-heading"
            className="rounded-2xl border bg-card p-6 shadow-panel"
          >
            <h3
              id="nav-heading"
              className="flex items-center gap-2 font-display text-lg font-semibold tracking-wide"
            >
              <Navigation className="size-5 shrink-0 text-primary" /> Navigate to Crash Spot
            </h3>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-background/60 p-3">
                <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Distance
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{DISTANCE}</dd>
              </div>
              <div className="rounded-xl border bg-background/60 p-3">
                <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Estimated arrival
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold">
                  3 mins <Bike className="size-5 shrink-0 text-muted-foreground" />
                </dd>
                <dd className="text-xs text-muted-foreground">by bike</dd>
              </div>
            </dl>
            <div className="mt-3 flex items-start gap-3 rounded-xl border bg-background/60 p-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-emergency" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  Highway landmark
                </p>
                <p className="font-medium">
                  {LOCATION.road} (Hyderabad–Vijayawada highway), {LOCATION.stretch}
                </p>
                <p className="font-mono text-sm text-muted-foreground">
                  {LOCATION.lat}, {LOCATION.lng}
                </p>
              </div>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="aid-heading"
          className="rounded-2xl border-2 border-warning/60 bg-warning/10 p-6 shadow-panel"
        >
          <h3
            id="aid-heading"
            className="font-display text-2xl font-bold tracking-wide text-warning"
          >
            Critical First-Aid Audio & Visual Guide
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            English{hasLocal && ` & ${local.shown.native}`}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {guideLangs.map((g) => (
              <Button
                key={g.lang.id}
                variant="outline"
                onClick={() => toggleAudio(g)}
                aria-pressed={speaking === g.lang.id}
              >
                {speaking === g.lang.id ? (
                  <Square className="size-4" />
                ) : (
                  <Volume2 className="size-4" />
                )}
                {speaking === g.lang.id ? "Stop audio" : `Play audio in ${g.lang.native}`}
              </Button>
            ))}
          </div>
          {audioNote && <p className="mt-2 text-sm text-warning">{audioNote}</p>}

          <ol className="mt-5 space-y-4">
            {english.text.steps.map((step, i) => {
              const urgent = cues.filter((c) => CUES[c].step === i);
              return (
                <li
                  key={step}
                  className={`grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border bg-card p-4 ${
                    urgent.length > 0 ? "border-emergency ring-2 ring-emergency/50" : ""
                  }`}
                >
                  <span className="grid size-10 place-items-center rounded-full bg-warning font-display text-lg font-bold text-background">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                      Step {i + 1}
                    </p>
                    {urgent.length > 0 && (
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emergency">
                        Do this first — rider reported:{" "}
                        {urgent.map((c) => CUES[c].label).join(", ")}
                      </p>
                    )}
                    <p className="mt-1 text-base font-semibold">{step}</p>
                    {hasLocal && (
                      <p
                        lang={local.shown.id}
                        dir={dir}
                        className="mt-2 text-base text-muted-foreground"
                      >
                        {local.text.steps[i]}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {reached ? (
            <p className="mt-6 flex items-center gap-2 rounded-xl border border-safe/40 bg-safe/10 p-4 text-sm font-medium text-safe">
              <CheckCircle2 className="size-5 shrink-0" />
              First aid is on-scene. 108 dispatch has been told you are with the victim.
            </p>
          ) : (
            <Button
              onClick={onReached}
              className="mt-6 h-14 w-full bg-safe font-display text-base font-bold tracking-wide text-safe-foreground hover:bg-safe/90"
            >
              I Have Reached the Victim
            </Button>
          )}
        </section>
      </div>
    </div>
  );
}
