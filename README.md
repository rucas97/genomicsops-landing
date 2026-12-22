# GenomicsOps Website

Source repository for the GenomicsOps project website:

**https://genomicsops.dpdns.org/**

The site presents GenomicsOps, an offline-first Windows desktop workbench for research-use genomic variant interpretation, including its features, documentation, release information, and research publication.

## Publication

Anvaripour, R. (2026). *GenomicsOps: an offline-first desktop application for ACMG/AMP variant classification with a strength-aware combining engine and hash-chained auditing.* **Array** (Elsevier).

- **DOI:** https://doi.org/10.1016/j.array.2026.101706
- **Validation repository:** https://github.com/rucas97/genomicsops-validation
- **Release downloads:** https://github.com/rucas97/genomicsops-releases/releases

## Development

This is a Next.js application. Install dependencies and run the local development server using the scripts defined in `package.json`.

```bash
npm install
npm run dev
```

## Scope and research-use notice

The website describes the core GenomicsOps desktop workbench. Its published evaluation reports 95.8% agreement (12,115/12,644 variants) with ClinGen Evidence Repository curator classifications using curator-supplied criteria. This is a combining-engine agreement result, not end-to-end diagnostic accuracy.

GenomicsOps is Research Use Only (RUO), not cleared or approved for clinical diagnosis, treatment, or patient management.
