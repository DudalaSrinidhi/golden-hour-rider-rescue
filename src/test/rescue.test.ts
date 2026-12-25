import { describe, expect, it } from "vitest";
import { buildSosPacket, severityFor, shouldTriggerCrash, triggerLabel } from "@/lib/rescue";

describe("crash detection", () => {
  it("triggers only when G-Force > 4.0 and speed > 40", () => {
    expect(shouldTriggerCrash({ gForce: 6.5, speed: 75 })).toBe(true);
    expect(shouldTriggerCrash({ gForce: 4.0, speed: 75 })).toBe(false);
    expect(shouldTriggerCrash({ gForce: 6.5, speed: 40 })).toBe(false);
    expect(shouldTriggerCrash({ gForce: 4.1, speed: 41 })).toBe(true);
  });

  it("ignores a pocket drop at zero vehicle speed", () => {
    expect(shouldTriggerCrash({ gForce: 4.5, speed: 0 })).toBe(false);
  });
});

describe("SOS packet", () => {
  it("matches the offline SMS format", () => {
    expect(
      buildSosPacket({ gForce: 6.5, speed: 75, online: false, bloodGroup: "O+" }, "timer"),
    ).toBe("SOS|NH65|17.25N,78.89E|G:6.5|SPD:75|BG:O+|MODE:OFFLINE_SMS");
  });

  it("stays within one 160-character SMS", () => {
    const p = buildSosPacket({ gForce: 10, speed: 120, online: true, bloodGroup: "AB+" }, "destroyed");
    expect(p.length).toBeLessThanOrEqual(160);
  });
});

describe("dispatch telemetry", () => {
  it("rates injury severity as High or Moderate", () => {
    expect(severityFor(6.5)).toBe("High");
    expect(severityFor(4.5)).toBe("Moderate");
  });

  it("names the trigger type", () => {
    expect(triggerLabel({ online: false }, "timer")).toBe("Autonomous Offline SMS");
    expect(triggerLabel({ online: true }, "destroyed")).toBe("Dead-Man's Cloud Heartbeat");
  });
});
