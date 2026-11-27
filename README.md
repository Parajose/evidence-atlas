# EvidenceAtlas ⚛

> **The Dependable Academic Research Platform for Evidence Synthesis, Conflict Discovery, and Literature Reviews.**

EvidenceAtlas combines the strengths of leading scholarly discovery tools into one cohesive, distraction-free workspace. It is engineered for students, researchers, faculty, and clinical teams who need to evaluate scientific literature rigorously, identify why study outcomes diverge, map citation lineages, and systematically screen papers for literature reviews.

---

## 🌟 The Special Feature: Evidence Conflict & Gap Radar

Unlike tools that collapse complex research questions into an opaque scalar score or simple percentage, EvidenceAtlas provides deep epistemic clarity through the **Evidence Conflict & Gap Radar**:

- **Major Positions Classification**: Groups retrieved studies into empirical positions (e.g., *Position A: Statistically Significant Benefit* vs. *Position B: Null / Equivalent to Control* vs. *Mixed / Moderated*).
- **Divergence Attribution Across 4 Methodological Axes**:
  1. **Study Design & Control Rigor**: Explains differences between tightly controlled metabolic ward/laboratory trials and ad-libitum free-living trials.
  2. **Population & Cohort Characteristics**: Contrasts target clinical cohorts (e.g., prediabetes, clinical obesity) against heterogeneous general cohorts.
  3. **Measurement Instruments & Endpoints**: Highlights discrepancies between proximal biomarker assays and distal whole-system functional outcomes.
  4. **Temporal & Dose Exposure**: Tracks how short-term interventions differ from multi-month or annual evaluations.
- **Candidate Gap Identification**: Explicitly identifies unexamined combinations and under-explored populations, labeled with epistemic humility as **“Candidate Gap (Requires Researcher Verification)”** rather than claiming unverified novelty.
- **Passage-Grounded Epistemic Anchoring**: Every claim links directly to the clickable verbatim source abstract passage.

---

## 🚀 Core Features

1. **Natural-Language & Keyword Search**:
   - Query by complex research question or specific keywords.
   - Filters for publication date, study design (RCT, Meta-analysis, Cohort, In Vitro), and Open Access status.
   - Provider attribution and last-updated metadata.
2. **Multi-Provider Scholarly Integration & Deduplication**:
   - Adapters for **OpenAlex API** and **Semantic Scholar API**.
   - Curated high-fidelity benchmark dataset covering Metabolic Health, Cognitive Psychology, Genome Editing, and LLM Sequence Modeling.
   - Automated DOI and normalized title deduplication.
3. **Evidence-Grounded AI Assistant**:
   - Synthesizes strictly from retrieved visible evidence.
   - Attaches clickable citations `[Author, Year]` to every claim.
   - Verbatim passage popover.
   - Explicit scope disclaimer: never misrepresents search results as a PRISMA systematic review without a documented search protocol.
4. **Paper Snapshots & Side-by-Side Comparison**:
   - Rapid snapshot pills: Study Design, Sample Size ($n$), Target Population, Primary Finding, Reported Limitations, and DOI links.
   - Side-by-side comparison matrix for 2 or more selected studies.
   - Explicit "Unavailable" markings for missing metadata rather than hallucinating.
5. **Interactive Citation & Topic Maps**:
   - Visual 2D force-directed network graph (Seed Paper, Citations, References, Topic Clusters).
   - **Accessible List View**: Full keyboard navigation and screen-reader accessible hierarchical lineage breakdown.
   - Seed paper hopping and multi-hop expansion.
6. **Literature Review Workspace & Screening Matrix**:
   - Project management: Title, Research Question, Screening Decisions ("To review", "Included", "Excluded" with custom exclusion reason).
   - Structured Literature Review Outline generator.
   - Synthesis Matrix table comparing included studies.
   - One-click exports to **BibTeX** (`.bib`), **RIS** (`.ris`), and **CSV** (`.csv`).
7. **Research Topic Alerts & Monitors**:
   - In-app notification alerts when newly indexed papers match saved queries.
   - User-controlled monitoring frequency (daily, weekly, paused).
8. **Subscription & Transparent 7-Day Free Trial**:
   - 7-day free trial of Researcher Premium ($15 USD / month afterwards).
   - Transparent disclosures: trial duration, renewal date, and cancellation policy.
   - Stripe Checkout integration with working development test mode.

---

## 🛠 Tech Stack & Architecture

- **Frontend**: Clean Single Page Application (HTML5, modular ES6+ JavaScript, custom CSS design system). Zero bundler or compilation required.
- **Backend Options (Multi-Runtime Support)**:
  - **Native Windows (.NET Framework C#)**: Standalone binary `bin/EvidenceAtlas.exe` compiled via `csc.exe` with zero external dependencies.
  - **Windows PowerShell**: `src/server/serve.ps1` runs natively out of the box on Windows.
  - **Node.js**: `src/server/server.js` using pure standard library (`http`, `https`, `fs`, `url`, `crypto`). Zero npm install needed.
  - **Python 3**: `src/server/server.py` using `http.server`. Zero pip dependencies needed.
- **Database**: ACID JSON-based persistent storage (`data/database.json`) modeling Users, Projects, Saved Papers, Screening decisions, Synthesis matrices, Alerts, and Subscriptions.
- **Scholarly Adapters**: Modular provider architecture (`src/server/adapters`) for OpenAlex, Semantic Scholar, and Curated Benchmarks.

---

## 💻 Quick Start & Local Setup

### Option 1: Native Windows Executable (.NET)
```cmd
# 1. Compile the server (uses built-in Windows csc.exe compiler)
build.bat

# 2. Run the server
bin\EvidenceAtlas.exe 8080

# 3. Open in your browser
http://localhost:8080/
```

### Option 2: Windows PowerShell
```powershell
powershell -ExecutionPolicy Bypass -File src\server\serve.ps1 -Port 3000
```

### Option 3: Node.js (Cross-Platform)
```bash
node src/server/server.js
# Or with npm:
npm start
```

### Option 4: Python 3 (Cross-Platform)
```bash
python src/server/server.py
```

### Option 5: Direct File Execution (Zero Server Required)
EvidenceAtlas contains an offline resilience engine with embedded verified benchmark data. You can open `src/client/index.html` directly in any web browser!

---

## ⚙ Environment Variables (.env)

Copy `.env.example` to `.env` to configure your scholarly APIs and payment credentials:

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | Local HTTP server port | `3000` |
| `PRODUCT_NAME` | Configurable product branding name | `"EvidenceAtlas"` |
| `OPENALEX_EMAIL` | Email for OpenAlex Polite Pool access | `researcher@example.edu` |
| `SEMANTIC_SCHOLAR_API_KEY` | Optional API key for Semantic Scholar | `""` |
| `GEMINI_API_KEY` | Optional Google Gemini API key for AI synthesis | `""` |
| `STRIPE_PUBLIC_KEY` | Stripe Publishable Key | `pk_test_...` |
| `STRIPE_SECRET_KEY` | Stripe Secret Key | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Stripe Webhook Signing Secret | `whsec_...` |

> **Note:** If API keys are omitted, EvidenceAtlas operates in **Verified Demo Mode**, providing full access to all features using the authentic benchmark dataset.

---

## 💳 Stripe Test Setup & Development Mode

1. **Development Simulation Mode**:
   When `STRIPE_SECRET_KEY` is not provided in `.env`, EvidenceAtlas runs an automatic test simulator. Clicking **"Simulate Stripe Checkout"** generates a verified test checkout session, simulates the server-side webhook, and activates the 7-day trial immediately.
2. **Production / Live Stripe Integration**:
   - Add your Stripe keys to `.env`.
   - Configure your Stripe webhook to point to `POST /api/billing/webhook` listening for `checkout.session.completed` and `customer.subscription.updated`.
   - Centralized pricing limits and trial durations can be adjusted in [`config/plans.json`](file:///config/plans.json).

---

## 🔒 Security & Data Privacy

- **Private by Default**: All user projects, notes, and screening statuses are restricted by user ID.
- **Server-Side Authorization**: Project retrieval and mutation require session authentication.
- **No Card Storage**: Credit cards are handled entirely by Stripe Checkout and Customer Portal.
- **Data Minimization & GDPR**: Built-in account deletion endpoint wipes all associated projects, annotations, and alerts upon request.

---

## 📁 Repository Structure

```
evidence-atlas/
├── config/
│   └── plans.json               # Centralized pricing & plan tier limits
├── data/
│   ├── curated_demo_dataset.json# Peer-reviewed benchmark papers across 4 domains
│   └── database.json            # Persistent user, project, and alert storage
├── docs/
│   ├── ARCHITECTURE.md          # System architecture & provider adapters
│   ├── WORKFLOW_ANALYSIS.md     # Comparative analysis: Consensus, Scholar, Rabbit, Litmaps
│   └── RADAR_METHODOLOGY.md     # Mathematical & epistemic formula for Conflict Radar
├── src/
│   ├── server/
│   │   ├── Server.cs            # Standalone .NET C# HTTP server (TcpListener)
│   │   ├── server.js            # Standard library Node.js server
│   │   ├── server.py            # Standard library Python server
│   │   └── serve.ps1            # Native PowerShell HTTP server
│   └── client/
│       ├── index.html           # Main SPA entry point
│       ├── css/                 # Design system, components, and radar styles
│       └── js/                  # SPA router, API client, and UI components
├── .env.example                 # Environment configuration template
├── .gitignore                   # Git exclusions for secrets, databases, and build artifacts
├── build.bat                    # Windows build script (.NET csc.exe compiler)
├── run.bat                      # Auto-detecting multi-runtime launcher
├── LICENSE                      # MIT License
└── package.json                 # Node/npm scripts
```

---

## 👤 Author & License

- **Author**: [Joseph Tetteh (Parajose)](https://github.com/Parajose)
- **License**: MIT License - see the [LICENSE](file:///LICENSE) file for details.
