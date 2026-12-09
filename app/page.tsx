import { CTABand } from "@/components/cta-band";
import { Hero } from "@/components/hero";
import { Insights } from "@/components/insights";
import { PracticeIndex } from "@/components/practice-index";
import { Process } from "@/components/process";
import { Record } from "@/components/record";
import { Situations } from "@/components/situations";

/**
 * Home page, set as a short document:
 *   Hero          — brand line, what we do, and the annotated excerpt of law
 *   1 Situations  — "Where are you starting from?" (the main route in)
 *   2 Practices   — every service, by regime and regulator
 *   3 Process     — how an engagement runs, and what you receive (#approach)
 *   4 Record      — track record and statement of intent
 *   5 Insights    — recent articles
 *   CTABand       — next step
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Situations />
      <PracticeIndex />
      <Process />
      <Record />
      <Insights limit={3} />
      <CTABand />
    </main>
  );
}
