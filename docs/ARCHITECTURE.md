# EvidenceAtlas: System Architecture & Workflow Reference

## 1. System Overview

EvidenceAtlas is architected as an academic research workspace combining scholarly discovery, epistemic conflict analysis, iterative citation mapping, and systematic literature review workflows.

```
┌─────────────────────────────────────────────────────────────┐
│                   EvidenceAtlas Client (SPA)                │
│  [Discovery] [Conflict Radar] [AI Synthesis] [Citation Map] │
│  [Literature Review & Screening Matrix] [Research Alerts]   │
└──────────────────────────────┬──────────────────────────────┘
                               │ REST / JSON (HTTP 1.1)
┌──────────────────────────────▼──────────────────────────────┐
│                    EvidenceAtlas Backend                    │
│  - Multi-Runtime Server: .NET C# / Node.js / Python / PS    │
│  - Conflict & Gap Radar Engine                              │
│  - Grounded Evidence Synthesizer (Gemini / Heuristic)       │
│  - Citation & Lineage Network Builder                       │
│  - ACID JSON Database Store (data/database.json)            │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
┌──────────────▼──────────────┐┌──────────────▼───────────────┐
│     Scholarly Providers     ││       Billing & Security     │
│ - OpenAlex API              ││ - Stripe Checkout API        │
│ - Semantic Scholar API      ││ - Server-Side Webhook Verify │
│ - Curated Benchmark Dataset ││ - Privacy & GDPR Erasure     │
└─────────────────────────────┘└──────────────────────────────┘
```

## 2. Scholarly Data Adapters & Legal Compliance

1. **Google Scholar Scrape Prohibition**: EvidenceAtlas does not scrape Google Scholar or bypass access controls.
2. **OpenAlex API**: Primary source for metadata, abstracts (inverted index reconstruction), citations, referenced works, and Open Access status.
3. **Semantic Scholar API**: Secondary source for citation counts, TLDRs, and author networks.
4. **Curated High-Fidelity Benchmark Dataset**:
   - Pre-loaded with genuine peer-reviewed studies across 4 major research domains (Metabolic Health, Cognitive Science / Education, Genetic Engineering / CRISPR, Deep Learning Architectures).
   - Serves as an instant testbed when offline or when external API keys are not supplied.
5. **Legitimate Access Only**: Direct DOI links to publishers and verified Unpaywall / Open Access URLs.

## 3. Epistemic Principles of the Conflict & Gap Radar

1. **No Black-Box Scoring**: Decomposed into constituent factual attributes (study design, sample size, preregistration, peer review, citation frequency).
2. **Grounded Epistemic Anchoring**: Every claim, position, and conflict attribution is grounded directly in retrieved, visible scientific evidence with clickable passage excerpts.
3. **Divergence Attribution**: Resolves conflicting outcomes across four axes:
   - Study Design & Control Rigor
   - Population & Cohort Characteristics
   - Measurement Instruments & Endpoints
   - Temporal & Dose Exposure
4. **Candidate Gap Epistemic Humility**: Designates literature voids as **“Candidate Gaps (Requires Researcher Verification)”** rather than asserting unverified novelty.
