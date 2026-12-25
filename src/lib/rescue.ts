export const BLOOD_GROUPS = ["O+", "O-", "A+", "B+", "AB+"] as const;
export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export interface CrashInputs {
  speed: number;
  gForce: number;
  online: boolean;
  bloodGroup: BloodGroup;
}

export type Trigger = "timer" | "destroyed";

export interface Sos {
  packet: string;
  inputs: CrashInputs;
  trigger: Trigger;
  at: number;
}

export const LOCATION = {
  road: "NH-65",
  roadCode: "NH65",
  stretch: "Choutuppal Stretch, Telangana",
  lat: "17.25N",
  lng: "78.89E",
  latDeg: 17.25,
  lngDeg: 78.89,
};

export const COUNTDOWN_SECONDS = 15;
export const G_FORCE_THRESHOLD = 4.0;
export const SPEED_THRESHOLD = 40;
export const SMS_LIMIT = 160;

/** A crash is detected only above both thresholds. */
export function shouldTriggerCrash(inputs: Pick<CrashInputs, "speed" | "gForce">): boolean {
  return inputs.gForce > G_FORCE_THRESHOLD && inputs.speed > SPEED_THRESHOLD;
}

export function packetMode(inputs: Pick<CrashInputs, "online">, trigger: Trigger): string {
  if (trigger === "destroyed") return "HEARTBEAT_LOST";
  return inputs.online ? "ONLINE_4G" : "OFFLINE_SMS";
}

export function buildSosPacket(inputs: CrashInputs, trigger: Trigger): string {
  return [
    "SOS",
    LOCATION.roadCode,
    `${LOCATION.lat},${LOCATION.lng}`,
    `G:${inputs.gForce.toFixed(1)}`,
    `SPD:${Math.round(inputs.speed)}`,
    `BG:${inputs.bloodGroup}`,
    `MODE:${packetMode(inputs, trigger)}`,
  ]
    .join("|")
    .slice(0, SMS_LIMIT);
}

export type Severity = "High" | "Moderate";
export const HIGH_SEVERITY_G = 6.0;

/** Calculated injury severity from the impact force. */
export function severityFor(gForce: number): Severity {
  return gForce >= HIGH_SEVERITY_G ? "High" : "Moderate";
}

/** How the SOS left the phone, as shown to 108 dispatch. */
export function triggerLabel(inputs: Pick<CrashInputs, "online">, trigger: Trigger): string {
  if (trigger === "destroyed") return "Dead-Man's Cloud Heartbeat";
  return inputs.online ? "Autonomous 4G/5G Data Alert" : "Autonomous Offline SMS";
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
