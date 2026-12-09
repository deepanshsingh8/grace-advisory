import type { Metadata } from "next";
import { CTABand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import { Schedule } from "@/components/schedule";
import { byRegion } from "@/lib/region";

export const metadata: Metadata = {
  ...byRegion({
    au: {
      title: "Our Team — AFSL & AML Compliance Experts | Risk Management",
      description:
        "Meet our AFSL compliance experts and AML/CTF compliance professionals. A trusted financial risk management team supporting regulatory compliance.",
    },
    nz: {
      title: "Our Team — FMA Licensing & AML/CFT Compliance Experts",
      description:
        "Meet our licensing and AML/CFT compliance professionals. A trusted financial risk management team supporting regulatory compliance in New Zealand.",
    },
  }),
  alternates: { canonical: "/our-team" },
};

const PRINCIPLES: { title: string; body: string }[] = [
  {
    title: "Deep industry knowledge",
    body: "We stay current with regulatory updates and industry trends — our clients get today's thinking, not last year's.",
  },
  {
    title: "Collaborative approach",
    body: "We work with your team, not around them — tailoring solutions to your business, not to a template.",
  },
  {
    title: "Continuous improvement",
    body: "We invest in our own development so every engagement benefits from the latest skills and expertise.",
  },
];

const TRACK_RECORD: readonly string[] = [
  "Regulatory compliance maintained across complex financial and insurance portfolios.",
  "A track record of growth through risk-mitigation strategy and strategic planning.",
  "Deep involvement in navigating regulatory change and smooth compliance transitions.",
];

export default function OurTeamPage() {
  return (
    <main>
      <PageHero
        title="Experienced. Senior-led. Quietly excellent."
        lede="Years of combined expertise across financial services, risk management and regulatory compliance — delivered with integrity and care."
      />

      <DocSection
        id="principles"
        n="1"
        title="Each member brings perspective and depth — for an integrated approach to governance and finance."
      >
        <Schedule items={PRINCIPLES} />
      </DocSection>

      <DocSection
        id="record"
        n="2"
        title="Reputation built on results."
        lede="Integrity, expertise and outcomes — backed by years of successful client partnerships in a challenging regulatory environment."
        className="bg-paper-2 border-y border-rule"
      >
        <ul className="list-none p-0 m-0 max-w-[48rem] border-t border-ink">
          {TRACK_RECORD.map((t) => (
            <li key={t} className="border-b border-rule py-4 grid grid-cols-[1.25rem_1fr] text-ink-2 leading-[1.6]">
              <span aria-hidden className="text-gold-ink">–</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </DocSection>

      <CTABand />
    </main>
  );
}
