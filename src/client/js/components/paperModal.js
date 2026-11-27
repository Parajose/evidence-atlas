// EvidenceAtlas - Detailed Paper Snapshot Modal Component

const PaperModal = {
  open(paper) {
    const modalEl = document.getElementById('paper-modal');
    if (!modalEl) return;

    const details = paper.studyDetails || {};
    const authors = (paper.authors || []).map(a => typeof a === 'string' ? a : `${a.name}${a.affiliation ? ` (${a.affiliation})` : ''}`).join('; ');

    const content = `
      <div class="modal-content" role="dialog" aria-labelledby="modal-paper-title">
        <div class="modal-header">
          <span class="badge badge-provider">Source: ${paper.dataProvider || 'EvidenceAtlas Benchmark Index'}</span>
          <button class="close-btn" id="close-paper-modal" aria-label="Close dialog">&times;</button>
        </div>

        <div class="modal-body">
          <h2 id="modal-paper-title" style="font-size: 1.35rem; margin-bottom: 6px; line-height: 1.35;">
            ${this.escapeHtml(paper.title)}
          </h2>

          <div style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 16px;">
            <strong>Authors:</strong> ${this.escapeHtml(authors || 'Unavailable')}
            <br/>
            <strong>Venue:</strong> ${this.escapeHtml(paper.venue || 'Unavailable')} (${paper.year || 'Unavailable'})
            • <strong>Citations:</strong> ${paper.citationCount !== undefined ? paper.citationCount : 'Unavailable'}
          </div>

          <!-- Structured Snapshot Grid -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 20px;">
            <div style="background: #f8fafc; padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-light);">
              <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-dim);">Study Design</span>
              <div style="font-weight: 600; color: var(--color-primary); font-size: 0.95rem; margin-top: 2px;">
                ${this.escapeHtml(details.studyType || 'Empirical Study')}
              </div>
            </div>

            <div style="background: #f8fafc; padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-light);">
              <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-dim);">Sample & Cohort</span>
              <div style="font-weight: 600; font-size: 0.95rem; margin-top: 2px;">
                ${details.sampleSize ? `n=${details.sampleSize}` : 'Sample size unstated'}
              </div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">${this.escapeHtml(details.population || 'Described in paper text')}</div>
            </div>

            <div style="background: #f8fafc; padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-light);">
              <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-dim);">Outcome Stance</span>
              <div style="font-weight: 600; font-size: 0.88rem; margin-top: 2px; color: ${details.outcomePosition && details.outcomePosition.includes('Position A') ? '#0d9488' : '#e11d48'};">
                ${this.escapeHtml(details.outcomePosition || 'Descriptive Evidence')}
              </div>
            </div>
          </div>

          <!-- Primary Result / Snapshot -->
          <div style="margin-bottom: 20px; background: #eff6ff; padding: 16px; border-radius: var(--radius-md); border-left: 4px solid var(--color-primary-light);">
            <h4 style="color: var(--color-primary); margin-bottom: 4px;">Primary Finding</h4>
            <p style="margin: 0; font-size: 0.92rem; color: #1e293b;">
              ${this.escapeHtml(details.primaryFinding || (paper.abstract ? paper.abstract.substring(0, 200) + '...' : 'Available in full text.'))}
            </p>
          </div>

          <!-- Reported Limitations -->
          <div style="margin-bottom: 20px;">
            <h4>Reported Limitations & Potential Confounders</h4>
            ${details.limitations && details.limitations.length > 0 ? `
              <ul style="margin-left: 18px; font-size: 0.88rem; color: var(--text-muted); margin-top: 6px;">
                ${details.limitations.map(l => `<li style="margin-bottom: 4px;">${this.escapeHtml(l)}</li>`).join('')}
              </ul>
            ` : `
              <p style="font-size: 0.85rem; color: var(--text-dim); font-style: italic;">
                Specific author limitations not indexed in open metadata record.
              </p>
            `}
          </div>

          <!-- Verbatim Abstract Passage -->
          <div>
            <h4>Abstract & Verified Passage</h4>
            <div style="background: #f8fafc; border: 1px solid var(--border-light); padding: 16px; border-radius: var(--radius-md); font-size: 0.9rem; line-height: 1.6; color: var(--text-main);">
              ${this.escapeHtml(paper.abstract)}
            </div>
          </div>
        </div>

        <div class="modal-footer">
          ${paper.doi ? `
            <a href="https://doi.org/${encodeURIComponent(paper.doi)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              Open via DOI Resolver ↗
            </a>
          ` : ''}
          ${paper.openAccessUrl ? `
            <a href="${paper.openAccessUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
              View Verified Open Access Copy ↗
            </a>
          ` : ''}
          <button class="btn btn-primary" id="btn-modal-save-to-project">
            + Save to Project
          </button>
        </div>
      </div>
    `;

    modalEl.innerHTML = content;
    modalEl.classList.add('open');

    // Attach events
    document.getElementById('close-paper-modal')?.addEventListener('click', () => {
      modalEl.classList.remove('open');
    });

    document.getElementById('btn-modal-save-to-project')?.addEventListener('click', () => {
      modalEl.classList.remove('open');
      ProjectsView.promptSavePaper(paper);
    });

    // Close on backdrop click
    modalEl.onclick = (e) => {
      if (e.target === modalEl) modalEl.classList.remove('open');
    };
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

window.PaperModal = PaperModal;
