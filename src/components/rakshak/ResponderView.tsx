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
import { LOCATION, severityFor, type Sos } from "@/lib/rescue";

interface Props {
  sos: Sos | null;
  reached: boolean;
  onReached: () => void;
  onLoadSample: () => void;
}

const RESPONDER = "Sri Sai Highway Dhaba & HP Petrol Pump";
const DISTANCE = "1.4 km";

type Lang = "en" | "te";

const LANGS: { id: Lang; label: string; voice: string }[] = [
  { id: "en", label: "English", voice: "en-IN" },
  { id: "te", label: "తెలుగు", voice: "te-IN" },
];

const FIRST_AID: Record<Lang, string>[] = [
  {
    en: "DO NOT remove the rider's helmet (risk of spinal paralysis).",
    te: "రైడర్ హెల్మెట్‌ను తీయవద్దు (వెన్నెముక పక్షవాతం వచ్చే ప్రమాదం ఉంది).",
  },
  {
    en: "Check breathing and apply firm cloth pressure to active bleeding.",
    te: "శ్వాస ఆడుతోందో లేదో చూడండి, రక్తం కారుతున్న చోట గుడ్డతో గట్టిగా నొక్కి పట్టండి.",
  },
  {
    en: "Keep crowd back and turn on hazard lights / flashlight to warn oncoming trucks.",
    te: "జనాన్ని దూరంగా ఉంచండి, ఎదురుగా వచ్చే లారీలను హెచ్చరించడానికి హజార్డ్ లైట్లు / టార్చ్ వెలిగించండి.",
  },
];

export function ResponderView({ sos, reached, onReached, onLoadSample }: Props) {
  const [speaking, setSpeaking] = useState<Lang | null>(null);
  const [audioNote, setAudioNote] = useState<string | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const toggleAudio = (lang: (typeof LANGS)[number]) => {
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
    setAudioNote(null);
    const text = FIRST_AID.map((s, i) => `${i + 1}. ${s[lang.id]}`).join(" ");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang.voice;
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
              <p className="mt-3 rounded-2xl rounded-tl-sm bg-muted p-3 text-sm">
                RAKSHAK-NET ALERT: {alertText}
              </p>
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
                <p className="mt-1">{alertText}</p>
                <p className="mt-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" /> Location pin: {LOCATION.lat},{" "}
                  {LOCATION.lng}
                </p>
              </div>
            </div>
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
          <p className="mt-1 text-sm text-muted-foreground">English & తెలుగు</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {LANGS.map((lang) => (
              <Button
                key={lang.id}
                variant="outline"
                onClick={() => toggleAudio(lang)}
                aria-pressed={speaking === lang.id}
              >
                {speaking === lang.id ? <Square className="size-4" /> : <Volume2 className="size-4" />}
                {speaking === lang.id ? "Stop audio" : `Play audio in ${lang.label}`}
              </Button>
            ))}
          </div>
          {audioNote && <p className="mt-2 text-sm text-warning">{audioNote}</p>}

          <ol className="mt-5 space-y-4">
            {FIRST_AID.map((step, i) => (
              <li
                key={step.en}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border bg-card p-4"
              >
                <span className="grid size-10 place-items-center rounded-full bg-warning font-display text-lg font-bold text-background">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    Step {i + 1}
                  </p>
                  <p className="mt-1 text-base font-semibold">{step.en}</p>
                  <p lang="te" className="mt-2 text-base text-muted-foreground">
                    {step.te}
                  </p>
                </div>
              </li>
            ))}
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
