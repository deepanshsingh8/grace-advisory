import { InsightCard, type Post } from "@/components/insight-card";
import { InsightsBrowser } from "@/components/insights-browser";
import { SectionHead } from "@/components/section";
import { IMG } from "@/lib/imagery";
import { byRegion } from "@/lib/region";

/** Order is editorial: the first three appear on the home page. */
const AU_POSTS: Post[] = [
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "How to Apply for an Australian Credit Licence (ACL): A Practical Guide",
    excerpt: "Who needs an ACL, which authorisations to choose, what ASIC expects in the application — and what starts on day one.",
    href: "/blog/how-to-apply-for-an-australian-credit-licence",
    cover: IMG.pillar_credit,
    coverAlt: "Modern office interior — the setting for a well-run credit business.",
  },
  {
    cat: "AML/CTF Reforms", date: "30 Apr 2026",
    title: "Tranche 2 Compliance Explained: What Has Changed Under AUSTRAC Reform?",
    excerpt: "From 1 July 2026, ~90,000 newly regulated firms — lawyers, accountants, real estate, trust providers, dealers — come under AML/CTF. What changed, and what to do.",
    href: "/blog/tranche-2-aml-ctf-reforms-australia-2026",
    cover: IMG.insight_tranche2,
    coverAlt: "Architectural facade — a metaphor for new structural compliance obligations.",
  },
  {
    cat: "AFSL", date: "30 Apr 2026",
    title: "Complete Guide to Applying for an AFSL in Australia (Step-by-Step)",
    excerpt: "Eight steps from scoping services to deploying compliance — with realistic timelines (4–8 months) and ASIC fees.",
    href: "/blog/australian-financial-services-licence-afsl-application-guide",
    cover: IMG.insight_afsl,
    coverAlt: "Hands signing a contract — the AFSL application process.",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "ACL vs AFSL: Which Licence Does Your Business Need?",
    excerpt: "Credit or financial services? How the two ASIC licences differ, when you need both, and what they share.",
    href: "/blog/acl-vs-afsl-which-licence-do-you-need",
    cover: IMG.insight_reforms,
    coverAlt: "Modern office building — two regulatory regimes side by side.",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Responsible Manager Requirements for an Australian Credit Licence",
    excerpt: "What RG 206 expects of Responsible Managers — experience, qualifications, fit and proper — and the common pitfalls.",
    href: "/blog/responsible-manager-requirements-credit-licence",
    cover: IMG.pillar_afsl,
    coverAlt: "Pen on document — evidencing a Responsible Manager's experience.",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Ongoing Obligations for Australian Credit Licensees",
    excerpt: "General conduct obligations, breach reporting, dispute resolution and the annual compliance certificate — after the licence is granted.",
    href: "/blog/ongoing-obligations-australian-credit-licensees",
    cover: IMG.approach_frame,
    coverAlt: "Empty boardroom — governance that continues after licensing.",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Responsible Lending Obligations Explained for Lenders and Brokers",
    excerpt: "Reasonable inquiries, verification and unsuitability assessments — plus the best interests duty for mortgage brokers.",
    href: "/blog/responsible-lending-obligations-explained",
    cover: IMG.pillar_aml,
    coverAlt: "Signing a contract — responsible lending before the signature.",
  },
  {
    cat: "AML/CTF Reforms", date: "30 Apr 2026",
    title: "AML/CTF Reforms 2026: A Complete Guide for Australian Businesses",
    excerpt: "A practical guide — what's in scope, what your program needs, and the actions to take now.",
    href: "/blog/aml-ctf-reforms-2026-australian-business-guide",
    cover: IMG.insight_reforms,
    coverAlt: "Modern office building — institutional landscape under reform.",
  },
];

const NZ_POSTS: Post[] = [
  {
    cat: "AML/CFT", date: "12 Nov 2026",
    title: "AML/CFT in New Zealand: A Practical Guide for Reporting Entities",
    excerpt: "Who the AML/CFT Act captures, what your risk assessment and programme must cover, and how reporting to the FIU through goAML works.",
    href: "/blog/aml-cft-guide-new-zealand-reporting-entities",
    cover: IMG.insight_tranche2,
    coverAlt: "Architectural facade — a metaphor for the structure of AML/CFT obligations.",
  },
  {
    cat: "Licensing", date: "12 Nov 2026",
    title: "Getting a Financial Advice Provider Licence in New Zealand (Step-by-Step)",
    excerpt: "From scoping your advice model to FSPR registration, dispute resolution and the FMA application — and what comes after the licence.",
    href: "/blog/financial-advice-provider-licence-new-zealand-guide",
    cover: IMG.insight_afsl,
    coverAlt: "Hands signing a contract — the licence application process.",
  },
  {
    cat: "Licensing", date: "12 Nov 2026",
    title: "FSPR Registration and Dispute Resolution Schemes Explained",
    excerpt: "Who must register on the Financial Service Providers Register, what registration does (and doesn't) mean, and choosing a dispute resolution scheme.",
    href: "/blog/fspr-registration-dispute-resolution-schemes-explained",
    cover: IMG.insight_reforms,
    coverAlt: "Modern office building — the institutional landscape of financial services.",
  },
];

const POSTS = byRegion({ au: AU_POSTS, nz: NZ_POSTS });

/** `limit` shows only the first N posts (the home page shows three). */
export function Insights({ limit }: { limit?: number } = {}) {
  const posts = limit ? POSTS.slice(0, limit) : POSTS;
  return (
    <section id="insights" className="relative section-pad bg-[var(--color-ivory-50)]">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(700px 400px at 0% 30%, rgba(244,210,122,0.10), transparent 60%)," +
            "radial-gradient(800px 500px at 100% 70%, rgba(30,42,86,0.05), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow="From the Practice"
          title={<>Notes on the regulation<br/>that shapes your business.</>}
        />

        {limit ? (
          <div className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((p) => (
              <InsightCard key={p.href} post={p} />
            ))}
          </div>
        ) : (
          // Full index (the Insights page): category filter + search.
          <InsightsBrowser posts={posts} />
        )}
      </div>
    </section>
  );
}
