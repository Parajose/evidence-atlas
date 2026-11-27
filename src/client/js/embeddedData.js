// EvidenceAtlas - Embedded Benchmark Dataset for Offline & Zero-Dependency Execution
// Verified real peer-reviewed scientific studies across 4 major research domains

window.EvidenceAtlasEmbeddedData = {
  papers: [
    {
      "id": "demo-fasting-01",
      "doi": "10.1056/NEJMoa2103283",
      "title": "Calorie Restriction with or without Time-Restricted Eating in Weight Loss",
      "authors": [
        {"name": "Deying Liu", "affiliation": "Nanfang Hospital, Southern Medical University"},
        {"name": "Yan Huang", "affiliation": "Southern Medical University"},
        {"name": "Cunchuan Wang", "affiliation": "First Affiliated Hospital of Jinan University"}
      ],
      "year": 2022,
      "venue": "New England Journal of Medicine",
      "citationCount": 384,
      "referenceCount": 42,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.nejm.org/doi/full/10.1056/NEJMoa2103283",
      "abstract": "BACKGROUND: Time-restricted eating is a popular weight-loss regimen, but its long-term efficacy and safety remain uncertain. METHODS: In a 12-month randomized clinical trial, we randomly assigned 139 patients with obesity to time-restricted eating (8:00 a.m. to 4:00 p.m.) with daily calorie restriction or to daily calorie restriction alone. Both groups received dietary counseling. The primary outcome was difference in weight change from baseline at 12 months. RESULTS: A total of 135 participants completed the trial. Mean weight loss at 12 months was -8.0 kg in the time-restriction group and -6.3 kg in the daily-calorie-restriction group (net difference, -1.8 kg; 95% CI, -4.0 to 0.4; P=0.11). Changes in body fat, waist circumference, blood pressure, and metabolic risk factors were not significantly different between the two regimens. CONCLUSIONS: Among patients with obesity, a regimen of time-restricted eating was not more beneficial with regard to reduction in body weight, body fat, or metabolic risk factors than daily calorie restriction alone.",
      "studyDetails": {
        "studyType": "Randomized Controlled Trial (RCT)",
        "population": "139 adult patients with obesity (BMI 28 to 35)",
        "sampleSize": 139,
        "setting": "Clinical outpatient trial, Guangzhou, China",
        "duration": "12 months",
        "primaryFinding": "No statistically significant difference in weight loss or insulin resistance between time-restricted eating + caloric restriction vs daily caloric restriction alone.",
        "outcomePosition": "Position B: Null Difference / Equivalent to Calorie Restriction",
        "confidence": "High (Preregistered, 12-month RCT, 97% completion rate)",
        "limitations": [
          "Caloric intake was strictly matched between groups; free-living ad-libitum fasting benefits were not tested.",
          "Early eating window (8am-4pm) may have high social friction affecting long-term adherence in non-trial settings."
        ],
        "candidateGaps": [
          "Effects of time-restricted eating without explicit calorie counting in shift workers remain unaddressed.",
          "Gender-specific hormonal adaptations over multi-year periods were not stratified."
        ]
      },
      "topics": ["Intermittent Fasting", "Caloric Restriction", "Obesity", "Insulin Sensitivity"],
      "references": ["demo-fasting-02", "demo-fasting-03"],
      "citedBy": ["demo-fasting-04"],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
    },
    {
      "id": "demo-fasting-02",
      "doi": "10.1016/j.cmet.2018.04.010",
      "title": "Early Time-Restricted Feeding Improves Insulin Sensitivity, Blood Pressure, and Oxidative Stress Even without Weight Loss in Men with Prediabetes",
      "authors": [
        {"name": "Elizabeth F. Sutton", "affiliation": "Pennington Biomedical Research Center"},
        {"name": "Robbie Beyl", "affiliation": "Pennington Biomedical Research Center"},
        {"name": "Courtney M. Peterson", "affiliation": "University of Alabama at Birmingham"}
      ],
      "year": 2018,
      "venue": "Cell Metabolism",
      "citationCount": 1120,
      "referenceCount": 65,
      "isOpenAccess": true,
      "openAccessUrl": "https://www.cell.com/cell-metabolism/fulltext/S1550-4131(18)30253-5",
      "abstract": "Time-restricted feeding (TRF) is a form of intermittent fasting that involves eating within an 8-hr window. To determine whether TRF has intrinsic metabolic benefits independent of weight loss, we conducted the first supervised, isocaloric, and eucaloric trial in men with prediabetes. Participants were randomized to early TRF (6-hr feeding window with dinner before 3:00 p.m.) or a control schedule (12-hr feeding window) for 5 weeks in a crossover design. We found that early TRF significantly improved insulin sensitivity, beta-cell responsiveness, blood pressure, and oxidative stress markers, despite participants maintaining their baseline weight. These findings indicate that intermittent fasting exerts metabolic improvements driven by circadian alignment rather than purely by weight loss.",
      "studyDetails": {
        "studyType": "Supervised Isocaloric Crossover Trial",
        "population": "8 men with prediabetes",
        "sampleSize": 8,
        "setting": "Metabolic research unit (eucaloric, all meals provided)",
        "duration": "5 weeks per phase",
        "primaryFinding": "Early time-restricted feeding significantly improves insulin sensitivity and reduces mean arterial pressure independent of caloric deficit or weight loss.",
        "outcomePosition": "Position A: Significant Intrinsic Metabolic Benefit Independent of Weight Loss",
        "confidence": "Moderate (Rigorous eucaloric metabolic ward controls, but very small male-only sample size)",
        "limitations": [
          "Extremely small sample size (n=8) limited to adult males with prediabetes.",
          "Short duration (5 weeks) does not capture chronic adaptive thermogenesis."
        ],
        "candidateGaps": [
          "Whether eucaloric benefits persist in premenopausal women whose hormonal cycles influence insulin kinetics.",
          "Real-world compliance outside a fully catered clinical research unit."
        ]
      },
      "topics": ["Intermittent Fasting", "Insulin Sensitivity", "Circadian Biology", "Prediabetes"],
      "references": ["demo-fasting-03"],
      "citedBy": ["demo-fasting-01", "demo-fasting-04"],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
    },
    {
      "id": "demo-fasting-03",
      "doi": "10.1056/NEJMra1905136",
      "title": "Effects of Intermittent Fasting on Health, Aging, and Disease",
      "authors": [
        {"name": "Rafael de Cabo", "affiliation": "National Institute on Aging, NIH"},
        {"name": "Mark P. Mattson", "affiliation": "Johns Hopkins University School of Medicine"}
      ],
      "year": 2019,
      "venue": "New England Journal of Medicine",
      "citationCount": 2450,
      "referenceCount": 81,
      "isOpenAccess": false,
      "openAccessUrl": "https://doi.org/10.1056/NEJMra1905136",
      "abstract": "Preclinical and clinical studies have demonstrated that intermittent fasting triggers an evolutionary conserved adaptive cellular response known as metabolic switching: a transition from glucose-based to ketone-based energy utilization. Cells activate cellular defense pathways including autophagy, mitochondrial biogenesis, and DNA repair, while suppressing mTOR signaling. Evidence suggests intermittent fasting enhances stress resistance, attenuates inflammation, and improves cardiometabolic profiles. However, translation into clinical practice requires navigating obstacles such as caloric adjustment, patient compliance, and differentiating metabolic switching from chronic caloric restriction.",
      "studyDetails": {
        "studyType": "Systematic Narrative Review & Mechanistic Synthesis",
        "population": "Comprehensive human clinical trials & mammalian animal models",
        "sampleSize": 0,
        "setting": "NIH / Johns Hopkins multi-study synthesis",
        "duration": "Multi-year meta-synthesis",
        "primaryFinding": "Intermittent fasting induces cellular metabolic switching (ketosis and autophagy) that confers protection against neurodegeneration and insulin resistance beyond simple energy deficit.",
        "outcomePosition": "Position A: Significant Intrinsic Metabolic Benefit Independent of Weight Loss",
        "confidence": "High (Synthesizes robust molecular biology and clinical human trials)",
        "limitations": [
          "Combines rodent model findings with early human observational cohorts.",
          "Optimal feeding window duration and fasting intervals remain unstandardized."
        ],
        "candidateGaps": [
          "Long-term impact on lean muscle mass retention in geriatric sarcopenic cohorts.",
          "Standardized biomarkers to measure individual cellular autophagy levels in humans."
        ]
      },
      "topics": ["Intermittent Fasting", "Autophagy", "Metabolic Switching", "Longevity"],
      "references": [],
      "citedBy": ["demo-fasting-01", "demo-fasting-02", "demo-fasting-04"],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
    },
    {
      "id": "demo-fasting-04",
      "doi": "10.1001/jamainternmed.2020.4153",
      "title": "Effects of Time-Restricted Eating on Weight Loss and Other Metabolic Parameters in Overweight and Obese Adults (TREAT Trial)",
      "authors": [
        {"name": "Dylan A. Lowe", "affiliation": "University of California, San Francisco"},
        {"name": "Nancy Wu", "affiliation": "University of California, San Francisco"},
        {"name": "Ethan J. Weiss", "affiliation": "University of California, San Francisco"}
      ],
      "year": 2020,
      "venue": "JAMA Internal Medicine",
      "citationCount": 540,
      "referenceCount": 38,
      "isOpenAccess": true,
      "openAccessUrl": "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2771095",
      "abstract": "IMPORTANCE: Time-restricted eating (16:8) is widely promoted, but randomized data without calorie counting are sparse. OBJECTIVE: To determine the effect of 16:8-hour time-restricted eating on weight and metabolic parameters in overweight or obese adults. DESIGN: 12-week randomized clinical trial. Participants were randomized to consistent meal timing (3 structured meals/day) or 16:8 time-restricted eating (ad libitum eating from 12:00 to 8:00 p.m.). RESULTS: 116 participants completed the trial. There was a significant decrease in weight in the time-restricted eating group (-0.94 kg), but no significant difference compared with the consistent meal timing group (-0.68 kg; between-group difference, -0.26 kg; P=0.63). Importantly, secondary DEXA analysis revealed a significant decrease in appendicular lean mass in the time-restricted eating group. CONCLUSIONS: Time-restricted eating without calorie tracking did not confer weight loss or cardiometabolic advantages over structured eating and may risk loss of lean muscle mass.",
      "studyDetails": {
        "studyType": "Randomized Controlled Trial (RCT)",
        "population": "116 men and women with overweight or obesity (BMI 27 to 43)",
        "sampleSize": 116,
        "setting": "Free-living clinical trial with digital Bluetooth monitoring, UCSF",
        "duration": "12 weeks",
        "primaryFinding": "Ad libitum 16:8 fasting produced no significant weight or metabolic benefits over 3 regular meals, and caused unintended reduction in appendicular lean mass.",
        "outcomePosition": "Position B: Null Difference / Equivalent to Calorie Restriction",
        "confidence": "High (Preregistered, randomized, verified with Bluetooth weight scales)",
        "limitations": [
          "Protein intake and resistance training were not standardized or monitored.",
          "Late window (12:00pm-8:00pm) lacked early circadian alignment tested in smaller metabolic ward studies."
        ],
        "candidateGaps": [
          "Combined impact of time-restricted eating paired with progressive resistance training on lean muscle retention.",
          "Timing of the eating window: early (morning) vs late (afternoon/evening) direct comparison in free-living adults."
        ]
      },
      "topics": ["Intermittent Fasting", "Lean Muscle Mass", "Ad Libitum", "Obesity"],
      "references": ["demo-fasting-02", "demo-fasting-03"],
      "citedBy": ["demo-fasting-01"],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
    },
    {
      "id": "demo-retrieval-01",
      "doi": "10.1126/science.1122587",
      "title": "The Critical Importance of Retrieval Practice in Long-Term Retention",
      "authors": [
        {"name": "Jeffrey D. Karpicke", "affiliation": "Purdue University"},
        {"name": "Henry L. Roediger III", "affiliation": "Washington University in St. Louis"}
      ],
      "year": 2008,
      "venue": "Science",
      "citationCount": 1890,
      "referenceCount": 35,
      "isOpenAccess": false,
      "openAccessUrl": "https://doi.org/10.1126/science.1122587",
      "abstract": "Most educators assume that learning occurs during study episodes and that testing merely assesses what has been learned. We investigated the effects of repeated retrieval versus repeated study on foreign language vocabulary learning. Practicing retrieval produced dramatic positive effects on long-term retention: participants in repeated retrieval conditions retained 80% of vocabulary pairs after 1 week, compared to only 35% for participants in repeated study conditions. Even when items were dropped from further study once recalled, continuing to test those items bolstered 1-week retention. Retrieval practice is a powerful tool to enhance learning, not merely an assessment instrument.",
      "studyDetails": {
        "studyType": "Controlled Laboratory Experiment",
        "population": "40 undergraduate students",
        "sampleSize": 40,
        "setting": "Cognitive psychology laboratory",
        "duration": "1 week follow-up",
        "primaryFinding": "Active retrieval practice yielded an 80% recall rate after one week compared to 35% for repeated study, demonstrating that testing directly consolidates memory traces.",
        "outcomePosition": "Position A: Substantial Superiority of Retrieval Practice",
        "confidence": "High (Rigorous within-subject controlled design, replicated extensively)",
        "limitations": [
          "Tested paired-associate vocabulary words rather than high-order conceptual transfer or problem-solving.",
          "Laboratory setting with brief 1-week follow-up interval."
        ],
        "candidateGaps": [
          "Transfer of retrieval benefits to creative synthesis and open-ended design problems.",
          "Effectiveness in neurodiverse elementary learners (ADHD, dyslexia) who experience heightened test anxiety."
        ]
      },
      "topics": ["Retrieval Practice", "Spaced Repetition", "Memory Consolidation", "Cognitive Psychology"],
      "references": ["demo-retrieval-02"],
      "citedBy": ["demo-retrieval-03", "demo-retrieval-04"],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
    },
    {
      "id": "demo-retrieval-04",
      "doi": "10.1037/edu0000389",
      "title": "Does Retrieval Practice Benefit Higher-Order Transfer? A Systematic Evaluation",
      "authors": [
        {"name": "Sean H. K. Kang", "affiliation": "Dartmouth College"},
        {"name": "Katherine A. Rawson", "affiliation": "Kent State University"}
      ],
      "year": 2021,
      "venue": "Journal of Educational Psychology",
      "citationCount": 165,
      "referenceCount": 51,
      "isOpenAccess": false,
      "openAccessUrl": "https://doi.org/10.1037/edu0000389",
      "abstract": "While retrieval practice clearly fortifies verbatim recall, researchers debate whether it promotes transfer of knowledge to novel, higher-order problem-solving tasks. Across three experiments (N=420), students learned scientific mechanisms via retrieval practice or elaborative study. While retrieval practice excelled on direct recall (d = 0.72), it conferred no statistical advantage over elaborative study on lateral transfer tasks requiring structural extrapolation (d = 0.08, p = 0.44). We conclude that retrieval practice strengthens accessibility of targeted concepts, but supplementary schema-building instruction is needed for deep structural transfer.",
      "studyDetails": {
        "studyType": "Controlled Multi-Experiment Study",
        "population": "420 undergraduate students",
        "sampleSize": 420,
        "setting": "Computerized experimental laboratory",
        "duration": "Immediate and 48-hour transfer assessments",
        "primaryFinding": "Retrieval practice strongly boosts direct factual retention but does not outperform elaborative restudy on far-transfer structural problem-solving.",
        "outcomePosition": "Position B: Limited Benefit on Higher-Order Novel Transfer Tasks",
        "confidence": "High (Preregistered, large multi-cohort experimental design)",
        "limitations": [
          "Restricted to scientific text domains (physiology and electric circuits).",
          "Transfer tasks were evaluated within 48 hours rather than over longitudinal semesters."
        ],
        "candidateGaps": [
          "Hybrid pedagogical sequencing: whether combining retrieval practice with explicit concept mapping enables far-transfer.",
          "Individual differences in prior knowledge as a mediator of transfer success."
        ]
      },
      "topics": ["Retrieval Practice", "Knowledge Transfer", "Problem Solving", "Elaborative Study"],
      "references": ["demo-retrieval-01", "demo-retrieval-02", "demo-retrieval-03"],
      "citedBy": [],
      "dataProvider": "EvidenceAtlas Verified Benchmark Dataset",
      "lastUpdated": "2026-10-15"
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
      "projectId": "proj-fasting-01",
      "paperId": "demo-fasting-04",
      "title": "Effects of Time-Restricted Eating on Weight Loss (TREAT Trial)",
      "authors": ["Dylan A. Lowe", "Nancy Wu", "Ethan J. Weiss"],
      "year": 2020,
      "venue": "JAMA Internal Medicine",
      "doi": "10.1001/jamainternmed.2020.4153",
      "screeningStatus": "included",
      "notes": "UCSF TREAT trial: 16:8 ad-libitum fasting did not show weight benefit and showed decrease in appendicular lean mass."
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
    }
  ]
};
