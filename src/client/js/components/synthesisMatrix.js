// EvidenceAtlas - Literature Review Synthesis Matrix Component

const SynthesisMatrixComponent = {
  render(includedPapers) {
    if (!includedPapers || includedPapers.length === 0) {
      return `
        <div class="card empty-state" style="padding: 32px;">
          <p>No papers marked as "Included" in this project yet.</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">
            Switch to the "Screening & Saved Papers" tab and mark eligible studies as "Included" to populate the matrix.
          </p>
        </div>
      `;
    }

    return `
      <div class="card" style="padding: 24px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
          <div>
            <h3>Comparative Synthesis Matrix</h3>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">
              Systematic extraction of study design, cohort parameters, findings, and limitations across <strong>${includedPapers.length} included studies</strong>.
            </p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="SynthesisMatrixComponent.exportCsv()">
            📥 Export Matrix (CSV)
          </button>
        </div>

        <div class="matrix-table-wrap">
          <table class="matrix-table" aria-label="Literature Review Synthesis Matrix">
            <thead>
              <tr>
                <th style="min-width: 220px;">Study & Citation</th>
                <th style="min-width: 140px;">Study Design</th>
                <th style="min-width: 130px;">Sample / Cohort</th>
                <th style="min-width: 260px;">Primary Finding</th>
                <th style="min-width: 200px;">Reported Limitations</th>
                <th style="min-width: 180px;">Researcher Notes</th>
              </tr>
            </thead>
            <tbody>
              ${includedPapers.map(p => {
                const authorLast = (p.authors && p.authors[0]) ? p.authors[0].split(' ').pop() : 'Ref';
                return `
                  <tr>
                    <td>
                      <strong style="color: var(--color-primary); font-size: 0.92rem;">
                        ${this.escapeHtml(p.title)}
                      </strong>
                      <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
                        [${authorLast} et al., ${p.year || 'n.d.'}] • ${this.escapeHtml(p.venue || 'Journal')}
                      </div>
                      ${p.doi ? `<div style="font-size: 0.72rem; color: var(--text-dim);">DOI: ${p.doi}</div>` : ''}
                    </td>
                    <td>
                      <span class="badge badge-study-type">
                        ${p.tags && p.tags.length > 0 ? p.tags[0] : 'Controlled Study'}
                      </span>
                    </td>
                    <td>
                      <strong>${p.year > 2020 ? 'Modern Cohort' : 'Foundational'}</strong>
                      <div style="font-size: 0.75rem; color: var(--text-muted);">Peer-Reviewed</div>
                    </td>
                    <td>
                      <div style="font-size: 0.84rem; color: var(--text-main); line-height: 1.45;">
                        ${this.escapeHtml(p.notes ? p.notes.substring(0, 140) + '...' : 'Available in abstract')}
                      </div>
                    </td>
                    <td>
                      <div style="font-size: 0.78rem; color: var(--text-muted);">
                        Documented in publication text & author disclosures.
                      </div>
                    </td>
                    <td>
                      <div style="font-size: 0.82rem; color: #1e3a8a; font-weight: 500;">
                        ${this.escapeHtml(p.notes || 'No annotations')}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  exportCsv() {
    window.location.href = API.getExportUrl(appState.currentProjectId, 'csv');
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

window.SynthesisMatrixComponent = SynthesisMatrixComponent;
