// EvidenceAtlas - The Special Feature: Evidence Conflict & Gap Radar

const RadarView = {
  async render() {
    const selectedIds = Array.from(appState.selectedPaperIds);
    const query = appState.searchQuery || "Current Research Topic";

    let radarData = appState.activeRadarData;
    if (!radarData) {
      try {
        radarData = await API.runRadar(query, selectedIds);
        appState.activeRadarData = radarData;
      } catch (err) {
        return `
          <div class="card empty-state">
            <h3>Unable to run Conflict & Gap Radar</h3>
            <p>${err.message}</p>
            <button class="btn btn-primary" onclick="appState.setRoute('search')">Back to Search</button>
          </div>
        `;
      }
    }

    const { positions, divergenceAxes, candidateGaps, evidenceQualityIndicator, studySnapshots } = radarData;

    return `
      <section class="radar-container" aria-label="Evidence Conflict and Gap Radar">
        <!-- Hero Header -->
        <div class="radar-hero-header">
          <div class="radar-title-row">
            <span class="radar-badge">⚡ Special Feature</span>
            <span style="font-size: 0.85rem; color: #94a3b8;">
              ${radarData.totalStudiesAnalyzed} Studies Evaluated in Synthesis
            </span>
          </div>

          <h1 class="radar-hero-title">Evidence Conflict & Candidate Gap Radar</h1>
          <p class="radar-hero-subtitle">
            Epistemic breakdown of agreements, outcome divergences, methodological drivers, and candidate literature gaps for:
            <strong style="color: white;">"${this.escapeHtml(query)}"</strong>
          </p>

          <!-- Evidence Strength Indicator with Explicit Formula & Caveats -->
          <div class="evidence-strength-box">
            <div class="meter-left">
              <div class="score-circle">
                ${evidenceQualityIndicator.score}
                <span>/ 100</span>
              </div>
              <div class="meter-text">
                <h4>${evidenceQualityIndicator.tier}</h4>
                <p>${evidenceQualityIndicator.explanation}</p>
              </div>
            </div>
            <div class="meter-caveat">
              ⚠️ ${evidenceQualityIndicator.caveat}
            </div>
          </div>
        </div>

        <!-- Major Positions: Supporting vs Disagreeing vs Mixed -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
            <h2>Major Evidence Positions & Findings</h2>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Click any paper to inspect verbatim passage</span>
          </div>

          <div class="positions-grid">
            ${positions.map((pos, idx) => `
              <div class="position-card ${idx === 0 ? 'pos-a' : (idx === 1 ? 'pos-b' : 'pos-mixed')}">
                <div class="position-card-header">
                  <span class="position-tag">${pos.id.replace('-', ' ')}</span>
                  <span style="font-weight: 700; font-size: 0.85rem; color: var(--text-muted);">${pos.paperCount} Studies</span>
                </div>
                <h3 class="position-title">${pos.label}</h3>
                <p class="position-summary">${pos.summary}</p>

                <div style="margin-top: auto;">
                  <strong style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-dim);">
                    Key Supporting Works:
                  </strong>
                  <ul class="position-papers-list">
                    ${pos.papers.map(p => `
                      <li class="position-paper-item radar-paper-link" data-id="${p.id}" tabindex="0" role="button">
                        <div class="pos-paper-title">${this.escapeHtml(p.title)}</div>
                        <div class="pos-paper-authors">${this.escapeHtml(p.authors)} • ${p.venue} (${p.year})</div>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Divergence Breakdown: Why Do Studies Disagree? -->
        <div class="divergence-section">
          <h2>Why Do the Studies Report Different Outcomes?</h2>
          <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 12px;">
            Scientific divergence is rarely random. Our analysis cross-correlates findings against 4 fundamental methodological axes:
          </p>

          <div class="divergence-grid">
            ${divergenceAxes.map(ax => `
              <div class="divergence-card">
                <div class="divergence-axis-title">
                  <span>🔬</span>
                  <span>${ax.axis}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-dim); margin-bottom: 4px;">${ax.description}</p>
                <div class="divergence-obs">${ax.observation}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Candidate Gaps Section (Properly Labeled) -->
        <div class="gaps-section">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
            <h2 style="color: #92400e;">Candidate Literature Gaps & Unanswered Inquiries</h2>
            <span class="badge" style="background: #fef3c7; color: #b45309; border: 1px solid #fde68a;">
              Epistemic Humility Guarantee
            </span>
          </div>
          <p style="color: #78350f; font-size: 0.9rem; margin-bottom: 16px;">
            The questions below represent unexamined cohorts, unaddressed trade-offs, or unstandardized metrics identified in the literature.
            <strong>Important:</strong> These are labeled as <em>Candidate Gaps</em> that researchers must manually verify against broader multi-disciplinary databases before asserting absolute novelty.
          </p>

          <div class="gaps-list">
            ${candidateGaps.map(gap => `
              <div class="candidate-gap-card">
                <div class="gap-header">
                  <span class="gap-tag">⚡ ${gap.verificationStatus}</span>
                  <span style="font-size: 0.75rem; color: #b45309;">${gap.confidenceNote}</span>
                </div>
                <div class="gap-text">${this.escapeHtml(gap.text)}</div>
                <div class="gap-origin">
                  Derived from limitations in: 
                  <a href="javascript:void(0)" class="radar-paper-link" data-id="${gap.derivedFromPaperId}" style="color: #b45309; text-decoration: underline; font-weight: 500;">
                    ${this.escapeHtml(gap.derivedFromTitle)}
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Comparative Study Snapshot Matrix -->
        <div class="card" style="padding: 24px;">
          <h2>Study Design & Methodology Snapshots</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 12px;">
            Direct comparative snapshot of methodology, target cohort, reported limitations, and outcome positions:
          </p>

          <div class="matrix-table-wrap">
            <table class="matrix-table" aria-label="Comparative Study Snapshots">
              <thead>
                <tr>
                  <th style="min-width: 220px;">Paper & Authors</th>
                  <th style="min-width: 140px;">Study Design</th>
                  <th style="min-width: 130px;">Sample / Cohort</th>
                  <th style="min-width: 260px;">Primary Finding & Passage</th>
                  <th style="min-width: 200px;">Reported Limitations</th>
                </tr>
              </thead>
              <tbody>
                ${studySnapshots.map(s => `
                  <tr>
                    <td>
                      <a href="javascript:void(0)" class="radar-paper-link" data-id="${s.id}" style="font-weight: 600; color: var(--color-primary);">
                        ${this.escapeHtml(s.title)}
                      </a>
                      <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">
                        ${s.venue} (${s.year})
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-study-type">${this.escapeHtml(s.studyType)}</span>
                    </td>
                    <td>
                      <strong>${s.sampleSize !== 'Unspecified' ? `n=${s.sampleSize}` : 'N/A'}</strong>
                      <div style="font-size: 0.75rem; color: var(--text-muted);">${this.escapeHtml(s.population)}</div>
                    </td>
                    <td>
                      <div style="font-size: 0.85rem; color: var(--text-main); margin-bottom: 4px;">
                        ${this.escapeHtml(s.primaryFinding)}
                      </div>
                    </td>
                    <td>
                      <ul style="font-size: 0.78rem; padding-left: 14px; color: var(--text-muted);">
                        ${(s.limitations || []).map(lim => `<li>${this.escapeHtml(lim)}</li>`).join('')}
                      </ul>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.radar-paper-link').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        const paper = appState.searchResults.find(p => p.id === id) || (appState.activeRadarData && appState.activeRadarData.studySnapshots.find(p => p.id === id));
        if (paper) {
          PaperModal.open(paper);
        }
      });
    });
  },

  escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }
};

window.RadarView = RadarView;
