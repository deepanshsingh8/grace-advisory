import { DocSection } from "@/components/section";
import { byRegion } from "@/lib/region";

interface Step {
  title: string;
  body: string;
  /** What the client has in hand at the end of the step. */
  receive: string;
}

const AU_STEPS: Step[] = [
  {
    title: "Discovery",
    body: "A 30-minute scoping call. We learn your business model, your regulatory perimeter and the obligations you need to meet.",
    receive: "A clear view of which obligations apply to you.",
  },
  {
    title: "Scope",
    body: "A written engagement letter setting out deliverables, timeline and fee. No hourly billing.",
    receive: "A fixed fee, agreed before work starts.",
  },
  {
    title: "Build",
    body: "We do the work — your AML/CTF Program, AFSL or credit licence application, policies or independent review — alongside your team.",
    receive: "The application, program, policies or report.",
  },
  {
    title: "Embed",
    body: "Implementation support, role-based training and a clean handover. Success is what your team can run on its own.",
    receive: "A trained team and a framework it can operate.",
  },
  {
    title: "Sustain",
    body: "Move to a monthly retainer for monitoring, regulator liaison and program upkeep — or come back for the next piece of work.",
    receive: "Ongoing oversight, if and when you want it.",
  },
];

const STEPS: Step[] = byRegion({
  au: AU_STEPS,
  nz: AU_STEPS.map((s) =>
    s.title === "Build"
      ? { ...s, body: "We do the work — your AML/CFT programme, licence application, policies or independent audit — alongside your team.", receive: "The application, programme, policies or audit report." }
      : s.title === "Sustain"
        ? { ...s, body: "Move to a monthly retainer for monitoring, regulator liaison and programme upkeep — or come back for the next piece of work." }
        : s,
  ),
});

/**
 * How an engagement runs. Set as a schedule: step, what happens, and what
 * the client receives — the deliverable column is the part people scan for.
 * Anchored as #approach (the old /about page redirects here).
 */
export function Process() {
  return (
    <DocSection
      id="approach"
      n="3"
      note="Fixed fees, agreed in writing before any work starts."
      title="How an engagement runs"
      lede="Five stages from the first call to ongoing support, with the same senior people throughout."
    >
      <div className="border-t border-ink">
        <div className="hidden md:grid grid-cols-[3rem_minmax(0,1fr)_minmax(0,17rem)] gap-x-8 py-3 border-b border-rule t-meta">
          <span aria-hidden />
          <span>Stage</span>
          <span>You receive</span>
        </div>
        <ol className="list-none p-0 m-0">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,17rem)] gap-x-4 md:gap-x-8 gap-y-3 py-6 border-b border-rule"
            >
              <span className="t-num pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="t-h3 m-0">{s.title}</h3>
                <p className="mt-2 mb-0 text-ink-2 max-w-[52ch]">{s.body}</p>
              </div>
              <p className="col-start-2 md:col-start-auto m-0 md:pt-1 text-[0.9375rem] leading-[1.5] text-ink">
                <span className="md:hidden t-meta block mb-0.5">You receive</span>
                {s.receive}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </DocSection>
  );
}
