import { ChevronDown } from "lucide-react";

const TESTS = [
  {
    id: "Test 01",
    scenario: "Phone dropped from pocket while walking",
    conditions: "Speed: 0 km/h · G-Force: 4.5G",
    result: "IGNORED (False positive prevented)",
    tone: "border-safe/50 bg-safe/10 text-safe",
  },
  {
    id: "Test 02",
    scenario: "High-speed two-wheeler skid in zero-internet rural zone",
    conditions: "Speed: 78 km/h · G-Force: 6.8G · 4G: OFF",
    result: "AUTONOMOUS OFFLINE SMS DISPATCHED in 15s",
    tone: "border-emergency/50 bg-emergency/10 text-emergency",
  },
  {
    id: "Test 03",
    scenario: "Severe collision causing immediate battery/phone destruction",
    conditions: "Speed: 85 km/h · G-Force: 8.2G · Signal: LOST",
    result: "DEAD-MAN'S CLOUD HEARTBEAT TRIGGERED in 30s",
    tone: "border-warning/50 bg-warning/10 text-warning",
  },
];

export function TestLogs() {
  return (
    <details className="group rounded-2xl border bg-card shadow-panel">
      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-display text-base font-semibold tracking-wide">
            PoC Realistic Validation & Test Logs
          </span>
          <span className="block text-xs text-muted-foreground">3 verified test cases</span>
        </span>
        <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="overflow-x-auto border-t p-4">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 pb-2 font-medium">
                Test
              </th>
              <th scope="col" className="px-3 pb-2 font-medium">
                Scenario
              </th>
              <th scope="col" className="px-3 pb-2 font-medium">
                Conditions
              </th>
              <th scope="col" className="px-3 pb-2 font-medium">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {TESTS.map((t) => (
              <tr key={t.id} className="border-t align-top">
                <th scope="row" className="whitespace-nowrap px-3 py-3 font-mono font-medium">
                  {t.id}
                </th>
                <td className="px-3 py-3">{t.scenario}</td>
                <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                  {t.conditions}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-block rounded-md border px-2 py-1 text-xs font-semibold ${t.tone}`}
                  >
                    {t.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
