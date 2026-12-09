/**
 * Plain-English glosses for regulators and regulatory references.
 *
 * Shown by <Gloss> when a visitor hovers, focuses or taps a term. One line
 * each, written for someone who has never dealt with the regulator.
 *
 * Regulatory copy: have these reviewed before publishing (see README →
 * Editorial rules). Keep them descriptive; never promise an outcome.
 */
export const GLOSSARY = {
  ASIC: {
    expansion: "Australian Securities & Investments Commission",
    gloss: "Grants and supervises Australian financial services licences (AFSL) and Australian credit licences (ACL).",
  },
  AUSTRAC: {
    expansion: "Australian Transaction Reports and Analysis Centre",
    gloss: "Australia's AML/CTF regulator and financial intelligence agency.",
  },
  "RG 105": {
    expansion: "ASIC Regulatory Guide 105",
    gloss: "How an AFS licensee shows it has the competence to provide its services, including through its Responsible Managers.",
  },
  "RG 206": {
    expansion: "ASIC Regulatory Guide 206",
    gloss: "The competence and training standards for credit licensees, their Responsible Managers and representatives.",
  },
  FMA: {
    expansion: "Financial Markets Authority",
    gloss: "New Zealand's conduct regulator. Licenses financial advice providers and market services.",
  },
} as const;

export type GlossTerm = keyof typeof GLOSSARY;
