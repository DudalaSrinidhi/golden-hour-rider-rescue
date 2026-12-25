import { describe, expect, it } from "vitest";
import {
  LANGUAGES,
  REGIONS,
  languageById,
  listenLanguage,
  localText,
  regionForCoords,
} from "@/lib/languages";
import { classifySpeech } from "@/lib/voice";

describe("region and local language", () => {
  it("covers the 22 scheduled languages plus English", () => {
    expect(LANGUAGES).toHaveLength(23);
  });

  it("identifies the region from GPS and picks its local language", () => {
    expect(regionForCoords(17.25, 78.89)).toMatchObject({ name: "Telangana", lang: "te" });
    expect(regionForCoords(9.93, 78.12)).toMatchObject({ name: "Tamil Nadu", lang: "ta" });
    expect(regionForCoords(26.85, 80.95)).toMatchObject({ name: "Uttar Pradesh", lang: "hi" });
  });

  it("gives every region a known language", () => {
    for (const r of REGIONS) expect(languageById(r.lang).id).toBe(r.lang);
  });

  it("has a complete alert and three first-aid steps for every language", () => {
    for (const l of LANGUAGES) {
      const { text } = localText(l.id);
      for (const v of ["{dist}", "{road}", "{blood}"]) expect(text.alert).toContain(v);
      expect(text.steps.every((s) => s.length > 0)).toBe(true);
    }
  });

  it("falls back to a related language when a translation is missing", () => {
    expect(localText("ks").shown.id).toBe("ur");
    expect(listenLanguage("or").id).toBe("en");
    expect(listenLanguage("te").listen).toBe("te-IN");
  });
});

describe("voice commands", () => {
  it("cancels on 'I am okay' in English and local languages", () => {
    expect(classifySpeech("I'm okay").intent).toBe("cancel");
    expect(classifySpeech("నేను బాగున్నాను").intent).toBe("cancel");
    expect(classifySpeech("मैं ठीक हूं").intent).toBe("cancel");
    expect(classifySpeech("cancel").intent).toBe("cancel");
  });

  it("never cancels when the rider says they are not okay", () => {
    expect(classifySpeech("I am not okay").intent).toBe("help");
    expect(classifySpeech("मैं ठीक नहीं हूं").intent).not.toBe("cancel");
  });

  it("dispatches on a call for help and notes the injury", () => {
    expect(classifySpeech("Help, I am bleeding")).toEqual({ intent: "help", cues: ["bleeding"] });
    expect(classifySpeech("बचाओ सांस नहीं आ रही")).toEqual({ intent: "help", cues: ["breathing"] });
    expect(classifySpeech("I can't breathe, my leg is stuck").cues).toEqual([
      "breathing",
      "trapped",
    ]);
  });

  it("ignores unrelated speech", () => {
    expect(classifySpeech("what a nice road")).toEqual({ intent: null, cues: [] });
  });
});
