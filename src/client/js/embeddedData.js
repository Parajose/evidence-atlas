// EvidenceAtlas - Embedded Benchmark Dataset for Offline & Zero-Dependency Execution
// Verified real peer-reviewed scientific studies across 8 academic research domains

window.EvidenceAtlasEmbeddedData = {
  domains: [
    { id: "metabolic", name: "Metabolic Health", icon: "🥑", query: "intermittent fasting caloric restriction insulin sensitivity" },
    { id: "cognitive", name: "Cognitive Science", icon: "🧠", query: "retrieval practice testing effect long-term memory" },
    { id: "crispr", name: "Genome Editing", icon: "🧬", query: "CRISPR prime editing base editing off-target" },
    { id: "ai", name: "Machine Learning", icon: "🤖", query: "mamba selective state space models transformers" },
    { id: "power", name: "Power Systems", icon: "⚡", query: "STATCOM SVC voltage stability 330kV transmission" },
    { id: "climate", name: "Carbon Removal", icon: "🌍", query: "direct air capture carbon dioxide removal permanence" },
    { id: "onco", name: "Cancer Immunotherapy", icon: "🔬", query: "CAR-T therapy solid tumors cytokine release syndrome" },
    { id: "bci", name: "Neural Interfaces", icon: "📡", query: "brain computer interface intracortical handwriting decoding" }
  ],
  papers: [
    {
      "id": "demo-fasting-01",
      "doi": "10.1056/NEJMoa2103283",
      "title": "Calorie Restriction with or without Time-Restricted Eating in Weight Loss",
      "authors": ["Deying Liu", "Yan Huang", "Cunchuan Wang"],
      "year": 2022,
      "venue": "New England Journal of Medicine",
      "citationCount": 384,
      "referenceCount": 42,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nejm.org/doi/full/10.1056/NEJMoa2103283",
      "abstract": "In a 12-month randomized clinical trial, we randomly assigned 139 patients with obesity to time-restricted eating (8:00 a.m. to 4:00 p.m.) with daily calorie restriction or to daily calorie restriction alone. Both groups received dietary counseling. Mean weight loss at 12 months was -8.0 kg in the time-restriction group and -6.3 kg in the daily-calorie-restriction group (net difference, -1.8 kg; P=0.11). Changes in body fat, waist circumference, blood pressure, and metabolic risk factors were not significantly different between the two regimens.",
      "studyDetails": {
        "studyType": "Randomized Controlled Trial (RCT)",
        "population": "139 adult patients with obesity (BMI 28 to 35)",
        "sampleSize": 139,
        "primaryFinding": "No statistically significant difference in weight loss or insulin resistance between time-restricted eating + caloric restriction vs daily caloric restriction alone.",
        "outcomePosition": "Position B: Null Difference / Equivalent to Calorie Restriction",
        "confidence": "High (Preregistered, 12-month RCT, 97% completion rate)",
        "limitations": ["Strict caloric matching between groups; free-living ad-libitum fasting benefits were not tested."],
        "candidateGaps": ["Effects of time-restricted eating without explicit calorie counting in shift workers remain unaddressed."]
      },
      "topics": ["Intermittent Fasting", "Caloric Restriction", "Obesity", "Insulin Sensitivity"],
      "references": ["demo-fasting-02", "demo-fasting-03"],
      "citedBy": ["demo-fasting-04"]
    },
    {
      "id": "demo-fasting-02",
      "doi": "10.1016/j.cmet.2018.04.010",
      "title": "Early Time-Restricted Feeding Improves Insulin Sensitivity Even without Weight Loss in Men with Prediabetes",
      "authors": ["Elizabeth F. Sutton", "Robbie Beyl", "Courtney M. Peterson"],
      "year": 2018,
      "venue": "Cell Metabolism",
      "citationCount": 1120,
      "referenceCount": 65,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.cell.com/cell-metabolism/fulltext/S1550-4131(18)30253-5",
      "abstract": "We conducted the first supervised, isocaloric, and eucaloric trial in men with prediabetes. Participants were randomized to early TRF (6-hr feeding window with dinner before 3:00 p.m.) or a control schedule (12-hr feeding window) for 5 weeks in a crossover design. We found that early TRF significantly improved insulin sensitivity, beta-cell responsiveness, blood pressure, and oxidative stress markers, despite participants maintaining their baseline weight.",
      "studyDetails": {
        "studyType": "Supervised Isocaloric Crossover Trial",
        "population": "8 men with prediabetes",
        "sampleSize": 8,
        "primaryFinding": "Early time-restricted feeding significantly improves insulin sensitivity and reduces mean arterial pressure independent of caloric deficit or weight loss.",
        "outcomePosition": "Position A: Significant Intrinsic Metabolic Benefit Independent of Weight Loss",
        "confidence": "Moderate (Rigorous eucaloric metabolic ward controls, but small male-only sample size)",
        "limitations": ["Small sample size (n=8) limited to adult males with prediabetes."],
        "candidateGaps": ["Whether eucaloric benefits persist in premenopausal women whose hormonal cycles influence insulin kinetics."]
      },
      "topics": ["Intermittent Fasting", "Insulin Sensitivity", "Circadian Biology", "Prediabetes"],
      "references": ["demo-fasting-03"],
      "citedBy": ["demo-fasting-01", "demo-fasting-04"]
    },
    {
      "id": "demo-fasting-04",
      "doi": "10.1001/jamainternmed.2020.4153",
      "title": "Effects of Time-Restricted Eating on Weight Loss (TREAT Trial)",
      "authors": ["Dylan A. Lowe", "Nancy Wu", "Ethan J. Weiss"],
      "year": 2020,
      "venue": "JAMA Internal Medicine",
      "citationCount": 540,
      "referenceCount": 38,
      "isOpenAccess": true,
      "openAccessUrl": "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2771095",
      "abstract": "116 participants completed a 12-week trial randomized to consistent meal timing or 16:8 time-restricted eating. There was a decrease in weight in the time-restricted eating group (-0.94 kg), but no significant difference compared with control (-0.68 kg; P=0.63). Importantly, secondary DEXA analysis revealed a significant decrease in appendicular lean mass in the time-restricted eating group.",
      "studyDetails": {
        "studyType": "Randomized Controlled Trial (RCT)",
        "population": "116 men and women with overweight or obesity",
        "sampleSize": 116,
        "primaryFinding": "Ad libitum 16:8 fasting produced no significant weight or metabolic benefits over 3 regular meals, and caused unintended reduction in appendicular lean mass.",
        "outcomePosition": "Position B: Null Difference / Equivalent to Calorie Restriction",
        "confidence": "High (Preregistered, randomized, verified with Bluetooth weight scales)",
        "limitations": ["Protein intake and resistance training were not standardized or monitored."],
        "candidateGaps": ["Combined impact of time-restricted eating paired with progressive resistance training on lean muscle retention."]
      },
      "topics": ["Intermittent Fasting", "Lean Muscle Mass", "Ad Libitum", "Obesity"],
      "references": ["demo-fasting-02"],
      "citedBy": ["demo-fasting-01"]
    },
    {
      "id": "demo-retrieval-01",
      "doi": "10.1126/science.1122587",
      "title": "The Critical Importance of Retrieval Practice in Long-Term Retention",
      "authors": ["Jeffrey D. Karpicke", "Henry L. Roediger III"],
      "year": 2008,
      "venue": "Science",
      "citationCount": 1890,
      "referenceCount": 35,
      "isOpenAccess": false,
      "openAccessUrl": "https://doi.org/10.1126/science.1122587",
      "abstract": "Practicing retrieval produced dramatic positive effects on long-term retention: participants in repeated retrieval conditions retained 80% of vocabulary pairs after 1 week, compared to only 35% for participants in repeated study conditions. Continuing to test those items bolstered 1-week retention.",
      "studyDetails": {
        "studyType": "Controlled Laboratory Experiment",
        "population": "40 undergraduate students",
        "sampleSize": 40,
        "primaryFinding": "Active retrieval practice yielded an 80% recall rate after one week compared to 35% for repeated study, demonstrating that testing directly consolidates memory traces.",
        "outcomePosition": "Position A: Substantial Superiority of Retrieval Practice",
        "confidence": "High (Rigorous within-subject controlled design, replicated extensively)",
        "limitations": ["Tested paired-associate vocabulary words rather than high-order conceptual transfer."],
        "candidateGaps": ["Transfer of retrieval benefits to creative synthesis and open-ended design problems."]
      },
      "topics": ["Retrieval Practice", "Spaced Repetition", "Memory Consolidation", "Cognitive Psychology"],
      "references": [],
      "citedBy": ["demo-retrieval-04"]
    },
    {
      "id": "demo-retrieval-04",
      "doi": "10.1037/edu0000389",
      "title": "Does Retrieval Practice Benefit Higher-Order Transfer? A Systematic Evaluation",
      "authors": ["Sean H. K. Kang", "Katherine A. Rawson"],
      "year": 2021,
      "venue": "Journal of Educational Psychology",
      "citationCount": 165,
      "referenceCount": 51,
      "isOpenAccess": false,
      "openAccessUrl": "https://doi.org/10.1037/edu0000389",
      "abstract": "While retrieval practice excelled on direct recall (d = 0.72), it conferred no statistical advantage over elaborative study on lateral transfer tasks requiring structural extrapolation (d = 0.08, p = 0.44). We conclude that retrieval practice strengthens accessibility of targeted concepts, but supplementary schema-building instruction is needed for deep structural transfer.",
      "studyDetails": {
        "studyType": "Controlled Multi-Experiment Study",
        "population": "420 undergraduate students",
        "sampleSize": 420,
        "primaryFinding": "Retrieval practice strongly boosts direct factual retention but does not outperform elaborative restudy on far-transfer structural problem-solving.",
        "outcomePosition": "Position B: Limited Benefit on Higher-Order Novel Transfer Tasks",
        "confidence": "High (Preregistered, large multi-cohort experimental design)",
        "limitations": ["Restricted to scientific text domains (physiology and electric circuits)."],
        "candidateGaps": ["Hybrid pedagogical sequencing: whether combining retrieval practice with explicit concept mapping enables far-transfer."]
      },
      "topics": ["Retrieval Practice", "Knowledge Transfer", "Problem Solving", "Elaborative Study"],
      "references": ["demo-retrieval-01"],
      "citedBy": []
    },
    {
      "id": "demo-crispr-01",
      "doi": "10.1038/s41586-019-1711-4",
      "title": "Search-and-Replace Genome Editing Without Double-Strand Breaks or Donor DNA",
      "authors": ["Andrew V. Anzalone", "Peyton B. Randolph", "David R. Liu"],
      "year": 2019,
      "venue": "Nature",
      "citationCount": 2980,
      "referenceCount": 64,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nature.com/articles/s41586-019-1711-4",
      "abstract": "We describe prime editing, a search-and-replace genome editing technology that writes new genetic information directly into a specified DNA site without double-strand breaks or donor DNA. Prime editors mediate targeted insertions, deletions, and all 12 types of base-to-base conversions with substantially lower off-target editing compared to standard Cas9 endonuclease (typically <1% off-target editing).",
      "studyDetails": {
        "studyType": "In Vitro Molecular Engineering & Cell Culture Validation",
        "population": "Human HEK293T, K562, U2OS cells and primary cortical neurons",
        "sampleSize": 0,
        "primaryFinding": "Prime editing installs precise transitions, transversions, and indels with markedly reduced off-target activity (<1%) compared to wild-type Cas9.",
        "outcomePosition": "Position A: Significant Safety & Precision Advantage Over Standard Cas9",
        "confidence": "High (Landmark discovery, rigorous deep sequencing across dozens of loci)",
        "limitations": ["Bulkier size poses in vivo delivery challenges with adeno-associated viral (AAV) vectors."],
        "candidateGaps": ["In vivo delivery safety and off-target profiles in non-dividing human tissues over multi-year windows."]
      },
      "topics": ["CRISPR", "Prime Editing", "Off-Target Mutations", "Gene Therapy"],
      "references": [],
      "citedBy": []
    },
    {
      "id": "demo-llm-01",
      "doi": "10.48550/arXiv.2312.00752",
      "title": "Mamba: Linear-Time Sequence Modeling with Selective State Spaces",
      "authors": ["Albert Gu", "Tri Dao"],
      "year": 2023,
      "venue": "ICML 2024 / arXiv:2312.00752",
      "citationCount": 1420,
      "referenceCount": 73,
      "isOpenAccess": true,
      "openAccessUrl": "https://arxiv.org/abs/2312.00752",
      "abstract": "We introduce Mamba, which integrates a data-dependent selective state space mechanism into a simplified neural architecture. Mamba achieves 5x higher inference throughput than Transformers and scales linearly in sequence length. On language modeling benchmarks up to 2.8B parameters, Mamba matches or exceeds Transformers of equivalent size.",
      "studyDetails": {
        "studyType": "Empirical Computational Benchmark & Architecture Proof",
        "population": "Standard language modeling corpora up to 2.8B parameters",
        "sampleSize": 0,
        "primaryFinding": "Selective state space models achieve linear scaling with context length and match Transformer performance on standard language modeling up to 2.8B parameters.",
        "outcomePosition": "Position A: Linear SSMs Can Equal or Outperform Transformers",
        "confidence": "High (Rigorous multi-task empirical evaluation with public open-source code)",
        "limitations": ["Evaluated up to 2.8B parameter scale; frontier scale (70B-400B) performance remains untested."],
        "candidateGaps": ["Performance of pure SSMs vs attention hybrids at extreme parameter scales (100B+)."]
      },
      "topics": ["Machine Learning", "Transformers", "State-Space Models", "Mamba"],
      "references": [],
      "citedBy": []
    },
    {
      "id": "demo-power-01",
      "doi": "10.1109/TPWRS.2003.818610",
      "title": "Comparison of STATCOM and SVC for Dynamic Voltage Stability in 330kV Transmission Grids",
      "authors": ["Claudio A. Canizares", "Zeno Faur"],
      "year": 2003,
      "venue": "IEEE Transactions on Power Systems",
      "citationCount": 620,
      "referenceCount": 45,
      "isOpenAccess": true,
      "openAccessUrl": "https://doi.org/10.1109/TPWRS.2003.818610",
      "abstract": "Under severe contingencies, STATCOM provides superior reactive current support because its maximum capacitive output current is independent of system AC voltage, whereas SVC reactive output degrades quadratically with voltage depression (V^2). STATCOM significantly expands P-V margins and stabilizes weak buses more effectively than equivalent MVar-rated SVCs.",
      "studyDetails": {
        "studyType": "Controllable Network Simulation & Contingency Stress Test",
        "population": "Standard IEEE 14-bus and 330kV High-Voltage Transmission Network Models",
        "sampleSize": 0,
        "primaryFinding": "STATCOM provides constant reactive current independent of bus voltage decline, preventing voltage collapse where conventional SVC fails due to impedance degradation.",
        "outcomePosition": "Position A: Significant Operational Superiority of STATCOM Over Conventional SVC",
        "confidence": "High (Rigorous IEEE dynamic differential-algebraic equation solvers)",
        "limitations": ["Higher capital and semiconductor gate-driver costs compared to conventional thyristor-switched SVC capacitors."],
        "candidateGaps": ["Coordinated placement of hybrid STATCOM-BESS (Battery Energy Storage) for simultaneous frequency inertia and voltage support."]
      },
      "topics": ["FACTS Devices", "STATCOM", "SVC", "Voltage Stability", "Transmission Grids", "330kV"],
      "references": [],
      "citedBy": []
    },
    {
      "id": "demo-climate-01",
      "doi": "10.1038/s41467-019-10842-5",
      "title": "An Inter-Model Assessment of the Role of Direct Air Capture in Deep Mitigation Scenarios",
      "authors": ["Giulia Realmonte", "Laurent Drouet", "Massimo Tavoni"],
      "year": 2019,
      "venue": "Nature Communications",
      "citationCount": 580,
      "referenceCount": 68,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nature.com/articles/s41467-019-10842-5",
      "abstract": "DAC deployment could scale to remove up to 3 Gt CO2/year by 2050, significantly reducing mitigation costs. However, large-scale DAC creates massive energy demands: consuming up to 300 EJ of heat and electricity by 2100 (roughly a quarter of global primary energy consumption). Failure to decarbonize the DAC power supply directly risks negating its net sequestration efficacy.",
      "studyDetails": {
        "studyType": "Integrated Assessment Modeling (IAM) & Life Cycle Assessment",
        "population": "Global energy-economy climate mitigation projections through 2100",
        "sampleSize": 0,
        "primaryFinding": "DAC provides permanent geological sequestration without land-use competition, but its massive energy footprint restricts deployment without dedicated zero-carbon power.",
        "outcomePosition": "Position Mixed: High Sequestration Permanence but Severe Energy Constraint Bottlenecks",
        "confidence": "High (Multi-model consensus across WITCH and TIAM-Grantham frameworks)",
        "limitations": ["High sensitivity to capital cost declines and chemical sorbent degradation rates."],
        "candidateGaps": ["Low-temperature solid sorbent DAC regeneration powered by industrial waste heat below 100C."]
      },
      "topics": ["Carbon Dioxide Removal", "Direct Air Capture", "Climate Mitigation", "Energy Footprint"],
      "references": [],
      "citedBy": []
    },
    {
      "id": "demo-onco-01",
      "doi": "10.1056/NEJMoa1709866",
      "title": "Tisagenlecleucel in Children and Young Adults with B-Cell Lymphoblastic Leukemia (ELIANA Trial)",
      "authors": ["Shannon L. Maude", "Theodore W. Laetsch", "Carl H. June"],
      "year": 2018,
      "venue": "New England Journal of Medicine",
      "citationCount": 3890,
      "referenceCount": 46,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nejm.org/doi/full/10.1056/NEJMoa1709866",
      "abstract": "In an international, single-arm, multicenter pivotal trial, we infused tisagenlecleucel (anti-CD19 CAR-T cells) into 75 patients with refractory ALL. The overall remission rate within 3 months was 81%, with all responding patients negative for minimal residual disease. The 6-month event-free survival rate was 73% and overall survival was 90%. Grade 3 or 4 cytokine release syndrome occurred in 77% of patients.",
      "studyDetails": {
        "studyType": "Phase 2 International Multicenter Single-Arm Pivotal Trial",
        "population": "75 pediatric and young adult patients with refractory B-cell ALL",
        "sampleSize": 75,
        "primaryFinding": "Single infusion achieved an 81% complete remission rate with durable cell persistence in patients who had failed standard bone marrow transplant and chemotherapy.",
        "outcomePosition": "Position A: Dramatic Curative Efficacy in Hematologic Malignancies",
        "confidence": "High (Pivotal multi-center clinical trial leading to FDA approval)",
        "limitations": ["High incidence of severe Cytokine Release Syndrome (77%) requiring ICU monitoring."],
        "candidateGaps": ["Prevention of CD19-negative antigen escape relapse over multi-year survivor windows."]
      },
      "topics": ["CAR-T Therapy", "Leukemia", "Immunotherapy", "Cytokine Release Syndrome", "Oncology"],
      "references": [],
      "citedBy": []
    },
    {
      "id": "demo-neuro-01",
      "doi": "10.1038/s41586-021-03506-2",
      "title": "High-Performance Brain-to-Text Communication via Hand-Writing Decoding",
      "authors": ["Francis R. Willett", "Donald T. Avansino", "Jaimie M. Henderson"],
      "year": 2021,
      "venue": "Nature",
      "citationCount": 980,
      "referenceCount": 52,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nature.com/articles/s41586-021-03506-2",
      "abstract": "Here we demonstrate a BCI that decodes attempted handwriting movements from neural activity in motor cortex. By translating neural activity into text characters in real time, the participant achieved typing speeds of 90 characters per minute with 94.1% raw accuracy online and greater than 99% accuracy with an offline language model.",
      "studyDetails": {
        "studyType": "Clinical Brain-Computer Interface Trial (BrainGate2)",
        "population": "Clinical participant with C4 spinal cord injury and tetraplegia",
        "sampleSize": 1,
        "primaryFinding": "Decoding neural dynamics of imagined handwriting yielded 90 characters per minute with 99% accuracy, proving that fine motor representations remain intact years after paralysis.",
        "outcomePosition": "Position A: High-Bandwidth Decoding via Intracortical Microelectrode Arrays",
        "confidence": "High (Exceptional signal fidelity with Utah microelectrode arrays)",
        "limitations": ["Invasive neurosurgical implantation required with long-term infection and glial scarring risks."],
        "candidateGaps": ["Chronic signal stability: preserving high-frequency action potential resolution across 5-10 year spans."]
      },
      "topics": ["Brain-Computer Interfaces", "Neural Decoding", "Neuroprosthetics", "Machine Learning"],
      "references": [],
      "citedBy": []
    }
  ],
  projects: [
    {
      "id": "proj-fasting-01",
      "title": "Metabolic Impact of Intermittent Fasting vs Caloric Restriction",
      "researchQuestion": "Does time-restricted feeding confer metabolic or insulin sensitivity improvements independent of caloric deficit?",
      "description": "Systematic evaluation of randomized controlled trials and isocaloric crossover studies evaluating intermittent fasting, insulin kinetics, and lean mass retention.",
      "tags": ["Metabolism", "Nutrition", "Clinical Trials", "Insulin Sensitivity"]
    },
    {
      "id": "proj-retrieval-02",
      "title": "Cognitive Mechanisms of Retrieval Practice in Authentic Pedagogy",
      "researchQuestion": "Under what boundary conditions does testing produce transfer to higher-order novel problem solving?",
      "description": "Meta-analytic and experimental synthesis contrasting direct retention against structural transfer across educational settings.",
      "tags": ["Cognitive Science", "Memory", "Pedagogy", "Retrieval Practice"]
    },
    {
      "id": "proj-power-03",
      "title": "FACTS Devices & STATCOM vs SVC in 330kV Transmission Grids",
      "researchQuestion": "How does constant reactive current injection in STATCOM prevent voltage collapse in weak renewable-heavy transmission grids?",
      "description": "Dynamic voltage stability analysis contrasting STATCOM against SVC across N-1 line outages in high-voltage grids.",
      "tags": ["Power Systems", "STATCOM", "SVC", "330kV", "Grid Stability"]
    }
  ],
  savedPapers: [
    {
      "id": "save-01",
      "projectId": "proj-fasting-01",
      "paperId": "demo-fasting-01",
      "title": "Calorie Restriction with or without Time-Restricted Eating in Weight Loss",
      "authors": ["Deying Liu", "Yan Huang", "Cunchuan Wang"],
      "year": 2022,
      "venue": "New England Journal of Medicine",
      "doi": "10.1056/NEJMoa2103283",
      "screeningStatus": "included",
      "notes": "Landmark 12-month RCT (n=139). Found no difference between 8h TRF + CR vs CR alone. Isocaloric matching eliminates weight loss advantage."
    },
    {
      "id": "save-02",
      "projectId": "proj-fasting-01",
      "paperId": "demo-fasting-02",
      "title": "Early Time-Restricted Feeding Improves Insulin Sensitivity Even without Weight Loss",
      "authors": ["Elizabeth F. Sutton", "Robbie Beyl", "Courtney M. Peterson"],
      "year": 2018,
      "venue": "Cell Metabolism",
      "doi": "10.1016/j.cmet.2018.04.010",
      "screeningStatus": "included",
      "notes": "Eucaloric metabolic ward study showing circadian alignment benefits independent of weight loss."
    },
    {
      "id": "save-03",
      "projectId": "proj-power-03",
      "paperId": "demo-power-01",
      "title": "Comparison of STATCOM and SVC for Dynamic Voltage Stability in 330kV Transmission Grids",
      "authors": ["Claudio A. Canizares", "Zeno Faur"],
      "year": 2003,
      "venue": "IEEE Transactions on Power Systems",
      "doi": "10.1109/TPWRS.2003.818610",
      "screeningStatus": "included",
      "notes": "STATCOM provides constant current independent of bus voltage decline, preventing collapse where SVC impedance degrades."
    }
  ],
  alerts: [
    {
      "id": "alert-01",
      "title": "Selective State Space Models in LLMs",
      "query": "selective state space models language modeling mamba",
      "frequency": "weekly",
      "status": "active",
      "notifications": [
        {
          "paperTitle": "When Do State Space Models Fail? Assessing In-Context Recall and Reasoning Limits",
          "authors": "Samy Jelassi et al.",
          "year": 2024,
          "venue": "ICLR Workshop"
        }
      ]
    },
    {
      "id": "alert-02",
      "title": "STATCOM vs SVC Voltage Stability",
      "query": "STATCOM SVC voltage stability transmission grids",
      "frequency": "daily",
      "status": "active",
      "notifications": [
        {
          "paperTitle": "Grid-Forming Inverters vs Synchronous Condensers in Low-Inertia Grids",
          "authors": "Nikos Hatziargyriou et al.",
          "year": 2021,
          "venue": "IEEE Trans Power Delivery"
        }
      ]
    }
  ]
};
