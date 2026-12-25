import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { ControlPanel, type Phase } from "@/components/rakshak/ControlPanel";
import { DispatchView } from "@/components/rakshak/DispatchView";
import { PhoneFrame } from "@/components/rakshak/PhoneFrame";
import { QuickDemoBar, type DemoNote } from "@/components/rakshak/QuickDemoBar";
import { ResponderView } from "@/components/rakshak/ResponderView";
import { TestLogs } from "@/components/rakshak/TestLogs";
import { useVoiceListener } from "@/hooks/use-voice-listener";
import {
  languageById,
  listenLanguage,
  regionById,
  regionForCoords,
  type LangId,
} from "@/lib/languages";
import { classifySpeech, type CueId } from "@/lib/voice";
import {
  COUNTDOWN_SECONDS,
  LOCATION,
  buildSosPacket,
  shouldTriggerCrash,
  type CrashInputs,
  type Sos,
  type Trigger,
} from "@/lib/rescue";

const TITLE = "Rakshak-Net: Rural Golden-Hour Rescue System";
const DESCRIPTION =
  "Simulate a highway crash and watch Rakshak-Net alert local first responders and 108 trauma dispatch, even with no signal.";

const DEFAULT_INPUTS: CrashInputs = { speed: 75, gForce: 6.5, online: false, bloodGroup: "O+" };

// The region is identified from the crash GPS; its main language is the default for alerts.
const DETECTED_REGION = regionForCoords(LOCATION.latDeg, LOCATION.lngDeg);

const VIEWS = [
  { id: "rider", label: "1. Rider Mobile App" },
  { id: "responder", label: "2. Local First-Responder Alert" },
  { id: "dispatch", label: "3. 108 Trauma Dispatch" },
] as const;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { view?: string } => {
    const view = search["view"];
    return typeof view === "string" ? { view } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const view = VIEWS.find((v) => v.id === search.view)?.id ?? "rider";

  const [inputs, setInputs] = useState<CrashInputs>(DEFAULT_INPUTS);
  const [phase, setPhase] = useState<Phase>("monitoring");
  const [seconds, setSeconds] = useState(COUNTDOWN_SECONDS);
  const [sos, setSos] = useState<Sos | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [responderAccepted, setResponderAccepted] = useState(false);

  const [demoNote, setDemoNote] = useState<DemoNote | null>(null);

  const [regionId, setRegionId] = useState(DETECTED_REGION.id);
  const [langId, setLangId] = useState<LangId>(DETECTED_REGION.lang);
  const [micOn, setMicOn] = useState(false);
  const [riderCues, setRiderCues] = useState<CueId[]>([]);
  const region = regionById(regionId);
  const listen = listenLanguage(langId);
  // A destroyed phone cannot listen; otherwise the mic stays on from the countdown into the dispatch.
  const micActive =
    micOn && (phase === "countdown" || (phase === "dispatched" && sos?.trigger === "timer"));

  const dispatch = (trigger: Trigger, using: CrashInputs = inputs) => {
    setSos({ packet: buildSosPacket(using, trigger), inputs: using, trigger, at: Date.now() });
    setPhase("dispatched");
    setNotice("SOS dispatched. Open views 2 and 3 to follow the response.");
  };

  const onHeard = (text: string) => {
    const { intent, cues } = classifySpeech(text);
    if (phase === "countdown" && intent === "cancel") {
      setMicOn(false);
      setRiderCues([]);
      setPhase("monitoring");
      setNotice(`Voice cancel heard: "${text}". Alert cancelled.`);
      return;
    }
    if (cues.length > 0) setRiderCues((prev) => [...new Set([...prev, ...cues])]);
    if (phase === "countdown" && intent === "help") {
      dispatch("timer");
      setNotice(`Rider asked for help by voice: "${text}". SOS dispatched immediately.`);
    }
  };
  const voice = useVoiceListener(micActive, listen.listen ?? "en-IN", onHeard);

  useEffect(() => {
    if (phase !== "countdown") return;
    const id = setTimeout(() => {
      if (seconds <= 1) {
        setSeconds(0);
        dispatch("timer");
      } else {
        setSeconds(seconds - 1);
      }
    }, 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, seconds]);

  const onCrash = () => {
    if (!shouldTriggerCrash(inputs)) {
      setNotice("No crash detected. Impact must be above 4.0 G and speed above 40 km/h.");
      return;
    }
    setSeconds(COUNTDOWN_SECONDS);
    setRiderCues([]);
    setMicOn(true);
    setPhase("countdown");
    setNotice("Crash detected. Countdown running on the phone.");
  };

  const onCancel = () => {
    setMicOn(false);
    setRiderCues([]);
    setPhase("monitoring");
    setNotice("Rider confirmed they are okay. Alert cancelled.");
  };

  const onReset = () => {
    setPhase("monitoring");
    setSos(null);
    setResponderAccepted(false);
    setMicOn(false);
    setRiderCues([]);
    setNotice(null);
    setDemoNote(null);
  };

  const onFalseAlarm = () => {
    const text = "Impact Ignored: Zero Vehicle Speed (No False Alarm)";
    onReset();
    setInputs({ ...inputs, speed: 0, gForce: 4.5 });
    setNotice(text);
    setDemoNote({ text, tone: "safe" });
  };

  const onSevereCrash = () => {
    onReset();
    setInputs({ ...inputs, speed: 82, gForce: 7.4, online: false });
    setSeconds(COUNTDOWN_SECONDS);
    setMicOn(true);
    setPhase("countdown");
    setNotice("Crash detected. Countdown running on the phone.");
    setDemoNote({
      text: "Preset 1 running: 82 km/h, 7.4 G, offline. 15-second countdown started on the rider's phone.",
      tone: "alert",
    });
  };

  const onPhoneCrushed = () => {
    // A crushed phone is a real crash: fall back to a severe impact when the panel holds a non-crash.
    const using = shouldTriggerCrash(inputs) ? inputs : { ...inputs, speed: 85, gForce: 8.2 };
    setInputs(using);
    setResponderAccepted(false);
    dispatch("destroyed", using);
    setDemoNote({
      text: "Preset 2: phone destroyed. Cloud heartbeat lost and SOS dispatched immediately.",
      tone: "alert",
    });
  };

  const onResetAll = () => {
    onReset();
    setInputs(DEFAULT_INPUTS);
    setRegionId(DETECTED_REGION.id);
    setLangId(DETECTED_REGION.lang);
    setDemoNote({ text: "Simulation reset. Normal monitoring resumed.", tone: "neutral" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emergency text-emergency-foreground">
              <ShieldAlert className="size-5" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg font-bold tracking-wide">Rakshak-Net</h1>
              <p className="truncate text-xs text-muted-foreground">
                Rural Golden-Hour Rescue System
              </p>
            </div>
          </div>
          <nav
            aria-label="Views"
            className="flex gap-1 overflow-x-auto rounded-xl border bg-card p-1"
          >
            {VIEWS.map((v) => (
              <Link
                key={v.id}
                to="/"
                search={{ view: v.id }}
                aria-current={view === v.id ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  view === v.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {v.label}
                {sos && v.id !== "rider" && view !== v.id && (
                  <span className="absolute right-1 top-1 size-2 rounded-full bg-emergency motion-safe:animate-pulse" />
                )}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {view === "rider" && (
          <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
            <ControlPanel
              inputs={inputs}
              onChange={setInputs}
              phase={phase}
              notice={notice}
              onCrash={onCrash}
              onDestroyed={() => dispatch("destroyed")}
              onReset={onReset}
              regionId={regionId}
              langId={langId}
              detectedRegionId={DETECTED_REGION.id}
              onRegion={(id) => {
                setRegionId(id);
                setLangId(regionById(id).lang);
              }}
              onLang={setLangId}
            />
            <PhoneFrame
              inputs={inputs}
              phase={phase}
              seconds={seconds}
              sos={sos}
              onCancel={onCancel}
              region={region}
              lang={languageById(langId)}
              voice={{
                status: voice.status,
                transcript: voice.transcript,
                cues: riderCues,
                listen,
                micOn,
                onToggle: () => setMicOn((on) => !on),
              }}
            />
          </div>
        )}
        {view === "responder" && (
          <ResponderView
            sos={sos}
            reached={responderAccepted}
            onReached={() => setResponderAccepted(true)}
            onLoadSample={() => dispatch("timer")}
            langId={langId}
            cues={riderCues}
          />
        )}
        {view === "dispatch" && (
          <DispatchView
            sos={sos}
            responderAccepted={responderAccepted}
            langId={langId}
            cues={riderCues}
          />
        )}
      </main>

      <footer className="mx-auto max-w-7xl space-y-4 px-4 pb-10">
        <QuickDemoBar
          note={demoNote}
          onFalseAlarm={onFalseAlarm}
          onSevereCrash={onSevereCrash}
          onPhoneCrushed={onPhoneCrushed}
          onResetAll={onResetAll}
        />
        <TestLogs />
      </footer>
    </div>
  );
}
