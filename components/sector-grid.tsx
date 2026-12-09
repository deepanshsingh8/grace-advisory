import { SectionHead } from "@/components/section";
import { byRegion } from "@/lib/region";

interface Sector {
  name: string;
  body: string;
}

const AU_SECTORS: Sector[] = [
  { name: "Accounting",              body: "Wide reach and a gatekeeper role — accountants feature in every phase of ML/TF." },
  { name: "Financial services",      body: "Heightened ML/TF exposure. The Act sets clear obligations to detect and deter." },
  { name: "Law",                     body: "Wide reach and a gatekeeper role — lawyers feature in every phase of ML/TF." },
  { name: "Real estate",             body: "FIU research indicates real estate is the ML asset of choice." },
  { name: "Virtual assets & crypto", body: "Pseudo-anonymous, wide-reach services — VASPs attract heightened scrutiny." },
  { name: "Other captured sectors",  body: "Easy-access industries that lend themselves to ML/TF — now in scope under Tranche 2." },
];

const NZ_SECTORS: Sector[] = [
  { name: "Accounting",              body: "Wide reach and a gatekeeper role — accountants have been reporting entities since Phase 2." },
  { name: "Financial services",      body: "Heightened ML/TF exposure. The Act sets clear obligations to detect, deter and report." },
  { name: "Law",                     body: "Wide reach and a gatekeeper role — lawyers and conveyancers are captured for key activities." },
  { name: "Real estate",             body: "Property is a recurring channel for laundering proceeds — agents carry full AML/CFT duties." },
  { name: "Virtual assets & crypto", body: "Pseudo-anonymous, wide-reach services — VASPs attract heightened scrutiny." },
  { name: "Other captured sectors",  body: "Trust and company service providers, high-value dealers and other easy-access industries." },
];

const SECTORS = byRegion({ au: AU_SECTORS, nz: NZ_SECTORS });

const HEAD = byRegion({
  au: {
    title: "Sectors we advise",
    lede: "From financial services and law to real estate and virtual assets — we work across every sector captured by Australia’s AML/CTF regime.",
  },
  nz: {
    title: "Sectors we advise",
    lede: "From financial services and law to real estate and virtual assets — we work across the sectors captured by New Zealand’s AML/CFT regime.",
  },
});

/**
 * Sectors we serve — set as a two-column schedule (sector · why it's
 * captured) rather than a grid of icon cards: the reader is scanning for
 * their own industry, so the names line up down one edge.
 */
export function SectorGrid() {
  return (
    <section id="sectors" aria-labelledby="sectors-heading" className="section-pad border-t border-rule">
      <div className="wrap">
        <SectionHead eyebrow="Reporting entities" title={HEAD.title} lede={HEAD.lede} id="sectors-heading" />
        <div className="doc-grid">
          <div aria-hidden className="hidden lg:block" />
          <dl className="m-0 max-w-[52rem] border-t border-ink">
            {SECTORS.map((s) => (
              <div key={s.name} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-8 border-b border-rule py-5">
                <dt className="font-serif text-[1.2rem] leading-snug text-ink">{s.name}</dt>
                <dd className="m-0 text-ink-2 leading-[1.6]">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
