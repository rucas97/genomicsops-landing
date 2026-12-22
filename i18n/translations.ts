export type Locale = "en";

export type LocaleMeta = {
  code: Locale;
  label: string;
  dir: "ltr" | "rtl";
};

export const LOCALES: LocaleMeta[] = [
  { code: "en", label: "English", dir: "ltr" },
];

export type NamedItem = { title: string; body: string };
export type QAItem = { q: string; a: string };

export type Translation = {
  nav: { features: string; tour: string; faq: string; download: string };
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stats: { acmg: string; cnv: string; mane: string; offline: string };
  publication: { label: string; title: string; description: string; validation: string; linkLabel: string };
  features: {
    label: string;
    title: string;
    subtitle: string;
    items: NamedItem[];
  };
  tour: {
    label: string;
    title: string;
    subtitle: string;
    steps: NamedItem[];
  };
  personas: { label: string; title: string; items: NamedItem[] };
  faq: { label: string; title: string; items: QAItem[] };
  docs: {
    label: string;
    title: string;
    subtitle: string;
    openPdf: string;
    items: NamedItem[];
  };
  cta: {
    title: string;
    body: string;
    button: string;
    requirements: string;
  };
  footer: {
    tagline: string;
    productLabel: string;
    docsLabel: string;
    contactLabel: string;
    download: string;
    features: string;
    faq: string;
    gettingStarted: string;
    catalog: string;
    sla: string;
    copyright: string;
    ruo: string;
  };
};

const en: Translation = {
  nav: { features: "Features", tour: "Product tour", faq: "FAQ", download: "Download" },
  hero: {
    badge: "Research use only",
    h1: "Variant interpretation you can audit.",
    subtitle: "A Windows desktop workbench for genomics labs. Runs offline with local ClinVar, gnomAD, and MANE. Every ACMG criterion is transparent, every classification is reproducible, and your data never leaves the machine.",
    ctaPrimary: "Download for Windows",
    ctaSecondary: "See the product",
  },
  stats: {
    acmg: "Combining-engine agreement with ClinGen curator classifications (12,644 variants)",
    cnv: "CNV scoring on a 23-event ClinGen corpus",
    mane: "MANE Select transcripts bundled offline",
    offline: "Network calls required for core annotation",
  },
  publication: {
    label: "Peer-reviewed publication",
    title: "GenomicsOps is published in Array (Elsevier).",
    description: "An independently developed, offline-first Windows application for ACMG/AMP variant classification, featuring strength-aware evidence combining, ClinGen VCEP routing, local genomic reference data, and SHA-256 hash-chained audit trails.",
    validation: "Agreement between the combining engine and ClinGen Evidence Repository curator classifications, using curator-supplied criteria. This evaluates classification-combining agreement, not end-to-end diagnostic accuracy.",
    linkLabel: "Read the open-access article",
  },
  features: {
    label: "Capabilities",
    title: "Everything a genomics lab needs. Offline.",
    subtitle: "Built for labs that process PHI, work air-gapped, or simply refuse to send variant data to someone else's servers.",
    items: [
      { title: "Transparent ACMG", body: "Every classification shows exactly which criteria fired, the evidence behind each one, and what would change the call. No black-box scoring." },
      { title: "CNV and structural variants", body: "Deletions, duplications, and inversions scored against the ClinGen / Riggs 2020 framework. Sections 1-3 are automated; 4-5 are curator-controlled." },
      { title: "Family and trio inheritance", body: "Import proband and parents. Inheritance patterns are computed per variant and feed ACMG criteria automatically." },
      { title: "Cohort analysis", body: "Group samples, run PCA clustering, gene enrichment, and shared variant analysis. Everything runs locally on the same SQLite database." },
      { title: "Nextflow pipeline runner", body: "Bundled nf-core catalog (sarek, rnaseq, demo) wrapped in Docker. Runs without a system Nextflow install." },
      { title: "Reports and exports", body: "PDF with per-variant ACMG evidence. FHIR R4 DiagnosticReport plus Observations. HL7 v2 ORU^R01. Custom JSON for LIMS integration." },
    ],
  },
  tour: {
    label: "Product tour",
    title: "From install to first classification in fifteen minutes.",
    subtitle: "No cloud accounts. No reference downloads on first run. Point it at your existing ClinVar and gnomAD databases and it works.",
    steps: [
      { title: "Point it at your reference data", body: "First-run setup asks where your local ClinVar and gnomAD databases live. No cloud accounts. No credentials. No upload." },
      { title: "See the whole sample at a glance", body: "Variant count, quality metrics, top pathogenic findings, and MANE Select transcript for every variant." },
      { title: "Work the variant list", body: "Filter by gene, consequence, classification. Search live. Every row opens the full ACMG panel without losing your place." },
      { title: "Offline license activation", body: "Signed tokens bound to your machine fingerprint. Copy the fingerprint, send it, paste back the token. No phone-home." },
    ],
  },
  personas: {
    label: "Who it's for",
    title: "Built for labs that own their data.",
    items: [
      { title: "Academic genomics labs", body: "Run the full interpretation pipeline on a workstation, without depending on external services or IT-provisioned cloud accounts." },
      { title: "Bioinformatics core facilities", body: "Give every PI a self-service workbench. Same ACMG engine, same audit trail, no per-seat cloud cost." },
      { title: "Biotech R&D teams", body: "Keep candidate variant data on-prem. Every classification is reproducible, hash-stamped, and exportable to your LIMS." },
      { title: "Clinical labs (research use)", body: "Evaluate the ACMG engine against your own curated corpus before adopting it for research pipelines." },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Common questions",
    items: [
      { q: "Is it a clinical tool?", a: "No. GenomicsOps is Research Use Only. It is not intended for clinical diagnosis, treatment, or patient management. Classifications follow ACMG/AMP 2015 guidelines applied automatically and must be verified by a qualified clinical scientist before any clinical use." },
      { q: "Does it work offline?", a: "Yes. The desktop build runs entirely on your machine using local SQLite databases for ClinVar, gnomAD, and the NCBI MANE reference. Only optional enrichment (Ensembl VEP, PubMed) uses network, and both can be disabled." },
      { q: "How accurate is the ACMG classification?", a: "On 12,644 variants from the ClinGen Evidence Repository, the combining engine showed 95.8% agreement with curator classifications using curator-supplied criteria. This measures classification-combining agreement, not end-to-end diagnostic accuracy. Subgroup agreement was 97.9% for pathogenic, 98.8% for benign, and 91.6% for VUS." },
      { q: "What operating systems are supported?", a: "Windows 10 (build 19045 or later) and Windows 11, x64. macOS and Linux are on the roadmap but not yet available." },
      { q: "How does licensing work?", a: "Licenses are cryptographically signed tokens bound to a machine fingerprint. Activation is fully offline: copy your fingerprint from the License page, send it to us, and paste back the signed token." },
      { q: "Can I use it with PHI?", a: "The app is designed for research use with de-identified data. If you process PHI, ensure full-disk encryption is enabled, restrict OS user accounts, and follow your institution's IRB and HIPAA policies." },
    ],
  },
  docs: {
    label: "Documentation",
    title: "Everything a buyer asks for, before they ask.",
    subtitle: "No email capture, no gated PDFs. Read or download any of these before you install.",
    openPdf: "Open PDF",
    items: [
      { title: "Product catalog", body: "One-page overview of capabilities, validation numbers, and system requirements. Good for forwarding to a PI or lab manager." },
      { title: "Getting started guide", body: "Step-by-step install and first-run walkthrough. Covers VCF import, annotation, ACMG review, reporting, and troubleshooting." },
      { title: "Service level agreement", body: "Support channels, response time commitments, update policy, and data handling terms for commercial licenses." },
    ],
  },
  cta: {
    title: "Try it on your own variants.",
    body: "Free to evaluate. Runs on any Windows workstation. No account, no upload, no cloud dependency.",
    button: "Download for Windows",
    requirements: "Windows 10 (19045+) or Windows 11 · x64 · ~220 MB",
  },
  footer: {
    tagline: "Variant interpretation workbench for research genomics. Windows desktop. Offline-first.",
    productLabel: "Product",
    docsLabel: "Documentation",
    contactLabel: "Contact",
    download: "Download",
    features: "Features",
    faq: "FAQ",
    gettingStarted: "Getting started",
    catalog: "Product catalog",
    sla: "SLA",
    copyright: "© 2026 GenomicsOps. All rights reserved.",
    ruo: "Research Use Only · Not for clinical diagnostic use",
  },
};


export const TRANSLATIONS: Record<Locale, Translation> = { en };
