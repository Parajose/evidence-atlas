// EvidenceAtlas - Side-by-Side Paper Comparison Modal

const CompareModal = {
  open(papers) {
    const modalEl = document.getElementById('compare-modal');
    if (!modalEl || !papers || papers.length < 2) return;

    const content = `
      <div class="modal-content" style="max-width: 1040px;" role="dialog" aria-labelledby="modal-compare-title">
        <div class="modal-header">
          <h2 id="modal-compare-title" style="font-size: 1.25rem;">
            ⚖ Side-by-Side Study Comparison (${papers.length} Papers)
          </h2>
          <button class="close-btn" id="close-compare-modal" aria-label="Close dialog">&times;</button>
        </div>

        <div class="modal-body" style="padding: 16px;">
          <div class="matrix-table-wrap">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th style="min-width: 140px; background: #f1f5f9;">Attribute</th>
                  ${papers.map(p => `
                    <th style="min-width: 260px; max-width: 320px;">
                      <div style="font-weight: 700; color: var(--color-primary);">${this.escapeHtml(p.title)}</div>
                      <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: normal; margin-top: 2px;">
                        ${p.venue || 'Journal'} (${p.year || 'n.d.'})
                      </div>
                    </th>
                  `).join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight: 600;">Study Design</td>
                  ${papers.map(p => `
                    <td>
                      <span class="badge badge-study-type">
                        ${this.escapeHtml((p.studyDetails && p.studyDetails.studyType) ? p.studyDetails.studyType : 'Unavailable')}
                      </span>
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td style="font-weight: 600;">Sample Size</td>
                  ${papers.map(p => `
                    <td>
                      <strong>${(p.studyDetails && p.studyDetails.sampleSize) ? `n=${p.studyDetails.sampleSize}` : 'Unavailable'}</strong>
                      <div style="font-size: 0.78rem; color: var(--text-muted);">
                        ${this.escapeHtml((p.studyDetails && p.studyDetails.population) ? p.studyDetails.population : 'Unavailable')}
                      </div>
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td style="font-weight: 600;">Outcome Stance</td>
                  ${papers.map(p => `
                    <td>
                      <span style="font-weight: 600; font-size: 0.85rem; color: ${p.studyDetails && p.studyDetails.outcomePosition && p.studyDetails.outcomePosition.includes('Position A') ? '#0d9488' : '#e11d48'};">
                        ${this.escapeHtml((p.studyDetails && p.studyDetails.outcomePosition) ? p.studyDetails.outcomePosition : 'Unavailable')}
                      </span>
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td style="font-weight: 600;">Primary Finding</td>
                  ${papers.map(p => `
                    <td style="font-size: 0.85rem; line-height: 1.5;">
                      ${this.escapeHtml((p.studyDetails && p.studyDetails.primaryFinding) ? p.studyDetails.primaryFinding : (p.abstract ? p.abstract.substring(0, 160) + '...' : 'Unavailable'))}
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td style="font-weight: 600;">Reported Limitations</td>
                  ${papers.map(p => `
                    <td>
                      ${(p.studyDetails && p.studyDetails.limitations && p.studyDetails.limitations.length > 0) ? `
                        <ul style="font-size: 0.78rem; padding-left: 14px; color: var(--text-muted);">
                          ${p.studyDetails.limitations.map(l => `<li>${this.escapeHtml(l)}</li>`).join('')}
                        </ul>
                      ` : '<span style="color: var(--text-dim); font-size: 0.8rem; font-style: italic;">Unavailable in open metadata</span>'}
                    </td>
                  `).join('')}
                </tr>
                <tr>
                  <td style="font-weight: 600;">Citation Impact</td>
                  ${papers.map(p => `
                    <td style="font-size: 0.85rem;">
                      <strong>${p.citationCount !== undefined ? p.citationCount : 'Unavailable'}</strong> citations
                    </td>
                  `).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="close-compare-footer-btn">Close</button>
        </div>
      </div>
    `;

    modalEl.innerHTML = content;
    modalEl.classList.add('open');

    document.getElementById('close-compare-modal')?.addEventListener('click', () => modalEl.classList.remove('open'));
    document.getElementById('close-compare-footer-btn')?.addEventListener('click', () => modalEl.classList.remove('open'));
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

window.CompareModal = CompareModal;
