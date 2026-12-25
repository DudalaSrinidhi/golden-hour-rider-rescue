import { useEffect, useRef, useState } from "react";

export type VoiceStatus = "idle" | "listening" | "blocked" | "unsupported" | "error";

interface RecognitionEvent {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
}

type RecognitionCtor = new () => Recognition;

/** Listens on the device microphone while `active`, reporting each phrase the browser recognises. */
export function useVoiceListener(active: boolean, lang: string, onHeard: (text: string) => void) {
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [transcript, setTranscript] = useState("");
  const heard = useRef(onHeard);
  useEffect(() => {
    heard.current = onHeard;
  });

  useEffect(() => {
    if (!active) {
      setStatus("idle");
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: RecognitionCtor;
      webkitSpeechRecognition?: RecognitionCtor;
    };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setStatus("unsupported");
      return;
    }

    let stopped = false;
    let useLang = lang;
    let rec: Recognition | null = null;
    let retry: ReturnType<typeof setTimeout> | undefined;
    setTranscript("");

    const begin = () => {
      const r = new Ctor();
      rec = r;
      r.lang = useLang;
      r.continuous = true;
      r.interimResults = true;
      r.onresult = (e) => {
        let text = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          text += `${e.results[i]?.[0]?.transcript ?? ""} `;
        }
        text = text.trim();
        if (!text || stopped) return;
        setTranscript(text);
        heard.current(text);
      };
      r.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          stopped = true;
          setStatus("blocked");
        } else if (e.error === "language-not-supported" && useLang !== "en-IN") {
          useLang = "en-IN";
        } else if (e.error !== "no-speech" && e.error !== "aborted") {
          stopped = true;
          setStatus("error");
        }
      };
      // Browsers end a session after a pause, so keep reopening it while active.
      r.onend = () => {
        if (!stopped) retry = setTimeout(begin, 300);
      };
      try {
        r.start();
        setStatus("listening");
      } catch {
        stopped = true;
        setStatus("error");
      }
    };
    begin();

    return () => {
      stopped = true;
      clearTimeout(retry);
      rec?.abort();
    };
  }, [active, lang]);

  return { status, transcript };
}
