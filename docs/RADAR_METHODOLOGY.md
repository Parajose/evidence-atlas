# Evidence Conflict & Gap Radar: Epistemic Methodology

The **Evidence Conflict and Gap Radar** is the signature epistemic feature of EvidenceAtlas. Rather than reducing complex scientific inquiries to an opaque score, the Radar provides a multi-dimensional, transparent breakdown of how scientific findings converge and diverge.

---

## 1. Core Principles

1. **No Black-Box Scoring**: Scientific rigor cannot be captured by an unexplained scalar value. Any indicator shown is decomposed into its constituent factual attributes (study design, sample size, preregistration, peer review, citation frequency).
2. **Grounded Epistemic Anchoring**: Every claim, position, and conflict attribution is grounded directly in retrieved, visible scientific evidence. Users can click any claim to view the exact supporting passage from the publication abstract.
3. **Transparent Divergence Attribution**: Scientific disagreements usually stem from structural differences in how studies were executed. The Radar categorizes divergences into four primary axes:
   - **Methodological Design Differences** (e.g. Randomized Controlled Trials vs Observational Cohorts vs In Vitro assays).
   - **Sample & Population Heterogeneity** (e.g. Clinical patients with prediabetes vs healthy young athletic adults; animal vs human models).
   - **Measurement Instruments & Controls** (e.g. Isocaloric metabolic ward meal delivery vs ad-libitum self-reported app tracking; verbatim memory recall vs far-transfer problem solving).
   - **Temporal / Era Shifts** (e.g. Pre-guideline protocols vs modern high-fidelity assay technologies).
4. **Candidate Gap Epistemic Humility**: No automated tool can guarantee that an unanswered scientific question is completely novel. The Radar explicitly designates identified literature voids as **“Candidate Gaps (Requires Researcher Verification)”**.

---

## 2. Multi-Dimensional Extraction Pipeline

```
[ Search Query / Topic ]
           │
           ▼
[ Multi-Provider Retrieval & Deduplication ]
           │
           ▼
[ Evidence Extraction & Passage Indexing ]
 ├── Study Type Extraction (RCT, Meta-analysis, Cohort, In Vitro)
 ├── Sample Size & Cohort Details (n, population characteristics)
 ├── Stated Limitations (from author disclosures)
 └── Primary Outcome Extraction (directional finding)
           │
           ▼
[ Position Clustering Engine ]
 ├── Position A: Statistically significant primary effect / positive outcome
 ├── Position B: Null / negligible effect / equivalent to control
 └── Position Mixed / Context-Dependent: Dependent on specific mediators
           │
           ▼
[ Conflict Resolution Analysis ]
 └── Cross-tabulates Position A vs Position B across Study Type, Sample, Controls
           │
           ▼
[ Candidate Gap Synthesis ]
 └── Detects unexamined cohorts, underpowered sub-groups, or unstandardized metrics
```

---

## 3. Evidence Strength Indicator Formula

Where an evidence strength indicator is presented, it is computed via an explicit, documented heuristic:

$$\text{Evidence Strength Score} = w_{\text{design}} \cdot S_{\text{design}} + w_{\text{sample}} \cdot S_{\text{sample}} + w_{\text{consensus}} \cdot S_{\text{consensus}}$$

Where:
- $S_{\text{design}}$: Study Design Tier (Meta-analysis / Systematic Review = 1.0, Large Preregistered RCT = 0.85, Observational Cohort = 0.60, In Vitro / Preclinical = 0.40).
- $S_{\text{sample}}$: Sample Scale & Power ($\log_{10}(n)$ normalized, capped at 1.0).
- $S_{\text{consensus}}$: Degree of empirical agreement among retrieved independent studies.
- Caveat Notice: *Calculated across retrieved sample only. Does not replace PRISMA systematic review assessment.*
