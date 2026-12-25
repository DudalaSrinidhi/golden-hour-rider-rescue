/** Works out what the rider said from the microphone transcript. */

export type VoiceIntent = "cancel" | "help" | null;
export type CueId = "bleeding" | "breathing" | "trapped" | "pain";

/** `step` is the first-aid step (0-based) the cue makes urgent, when there is one. */
export const CUES: Record<CueId, { label: string; step: number | null }> = {
  bleeding: { label: "Bleeding", step: 1 },
  breathing: { label: "Breathing trouble", step: 1 },
  trapped: { label: "Trapped / cannot move", step: null },
  pain: { label: "Severe pain", step: null },
};

// Whole phrases only, so "I am not okay" never cancels an alert.
const CANCEL = [
  "i am okay",
  "im okay",
  "i am ok",
  "im ok",
  "i am fine",
  "im fine",
  "i am alright",
  "cancel",
  "मैं ठीक हूँ",
  "ठीक हूँ",
  "मी ठीक आहे",
  "म ठिक छु",
  "ठिक छु",
  "ठीक छु",
  "నేను బాగున్నాను",
  "బాగున్నాను",
  "బాగానే ఉన్నాను",
  "நான் நலமாக இருக்கிறேன்",
  "நலமாக இருக்கிறேன்",
  "நல்லா இருக்கேன்",
  "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ",
  "ಚೆನ್ನಾಗಿದ್ದೇನೆ",
  "ಚೆನ್ನಾಗಿದ್ದೀನಿ",
  "എനിക്ക് കുഴപ്പമില്ല",
  "കുഴപ്പമില്ല",
  "আমি ঠিক আছি",
  "ঠিক আছি",
  "હું ઠીક છું",
  "ઠીક છું",
  "ਮੈਂ ਠੀਕ ਹਾਂ",
  "ਠੀਕ ਹਾਂ",
  "میں ٹھیک ہوں",
  "ٹھیک ہوں",
];

const HELP = [
  "help",
  "ambulance",
  "save me",
  "not okay",
  "not ok",
  "not fine",
  "बचाओ",
  "मदद",
  "एम्बुलेंस",
  "मदत",
  "वाचवा",
  "मद्दत",
  "बचाउ",
  "సహాయం",
  "కాపాడండి",
  "అంబులెన్స్",
  "உதவி",
  "காப்பாற்றுங்கள்",
  "ஆம்புலன்ஸ்",
  "ಸಹಾಯ",
  "ಕಾಪಾಡಿ",
  "ಆಂಬ್ಯುಲೆನ್ಸ್",
  "സഹായ",
  "രക്ഷിക്ക",
  "ആംബുലൻസ്",
  "সাহায্য",
  "বাঁচাও",
  "অ্যাম্বুলেন্স",
  "મદદ",
  "બચાવો",
  "એમ્બ્યુલન્સ",
  "ਮਦਦ",
  "ਬਚਾਓ",
  "مدد",
  "بچاؤ",
  "ایمبولینس",
];

const CUE_WORDS: Record<CueId, string[]> = {
  bleeding: [
    "bleeding",
    "blood",
    "खून",
    "रक्त",
    "रगत",
    "రక్తం",
    "ரத்தம்",
    "இரத்தம்",
    "ರಕ್ತ",
    "രക്തം",
    "ചോര",
    "রক্ত",
    "લોહી",
    "ਖੂਨ",
    "خون",
  ],
  breathing: [
    "breathe",
    "breathing",
    "breath",
    "सांस",
    "श्वास",
    "सास",
    "ఊపిరి",
    "மூச்சு",
    "ಉಸಿರ",
    "ശ്വാസ",
    "শ্বাস",
    "શ્વાસ",
    "ਸਾਹ",
    "سانس",
  ],
  trapped: [
    "trapped",
    "stuck",
    "फंस",
    "अडक",
    "अड्क",
    "ఇరుక్కు",
    "சிக்கி",
    "ಸಿಕ್ಕಿ",
    "കുടുങ്ങി",
    "আটকে",
    "ફસા",
    "ਫਸ",
    "پھنس",
  ],
  pain: [
    "pain",
    "hurts",
    "hurting",
    "broken",
    "दर्द",
    "वेदना",
    "दुख",
    "నొప్పి",
    "வலி",
    "ನೋವು",
    "വേദന",
    "ব্যথা",
    "દુખ",
    "ਦਰਦ",
    "درد",
  ],
};

function normalise(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[\u0901]/g, "\u0902") // Hindi: ँ and ं are written interchangeably
    .replace(/\u093c/g, "") // Hindi nukta
    .replace(/[.,!?;:"।۔]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function has(text: string, phrase: string): boolean {
  const p = normalise(phrase);
  // English keywords match whole words; other scripts match word stems.
  return /^[a-z0-9 ]+$/.test(p) ? ` ${text} `.includes(` ${p} `) : text.includes(p);
}

export function classifySpeech(transcript: string): { intent: VoiceIntent; cues: CueId[] } {
  const text = normalise(transcript);
  const cues = (Object.keys(CUE_WORDS) as CueId[]).filter((id) =>
    CUE_WORDS[id].some((w) => has(text, w)),
  );
  // A call for help always wins over a cancel phrase heard in the same breath.
  const intent: VoiceIntent = HELP.some((p) => has(text, p))
    ? "help"
    : CANCEL.some((p) => has(text, p))
      ? "cancel"
      : null;
  return { intent, cues };
}
