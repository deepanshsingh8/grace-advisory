import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import { Schedule } from "@/components/schedule";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Graduate Training Program — Compliance Training & Legal Register",
  description:
    "Graduate training focused on compliance and legal registers. Practical, industry-led education for regulatory and risk management roles.",
  alternates: { canonical: "/graduate-training" },
};

const PILLARS: { title: string; body: string }[] = [
  { title: "Industry-specific training", body: "A deep dive into market trends, operations and the best practices regulators expect." },
  { title: "Hands-on experience", body: "Apply your learning in practical scenarios with mentorship from senior professionals." },
  { title: "Career development", body: "Job-search strategy — from a sharper CV to confident, considered interviews." },
  { title: "Networking opportunities", body: "Connect with industry leaders and professionals who can guide your career." },
];

export default function GradPage() {
  return (
    <main>
      <PageHero
        title="Kickstart your career with practical experience."
        lede="Landing your first opportunity is hard without experience. Our program bridges that gap with end-to-end training and real-world insight."
      />

      <DocSection
        id="offer"
        n="1"
        title="The skills, knowledge and confidence to navigate a competitive job market."
      >
        <Schedule items={PILLARS} />
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/contact" className="btn btn-primary">
            Apply to the program
            <ArrowRight className="arrow" />
          </Link>
          <Link href="/our-team" className="btn-ghost">
            Meet the team
          </Link>
        </div>
      </DocSection>

      <CTABand />
    </main>
  );
}
