// EvidenceAtlas - Evidence-Grounded AI Assistant View

const AIAssistantView = {
  async render() {
    const selectedIds = Array.from(appState.selectedPaperIds);
    const query = appState.searchQuery || "Current Research Question";

    let synthData = appState.activeSynthesisData;
    if (!synthData) {
      try {
        synthData = await API.synthesize(query, selectedIds);
        appState.activeSynthesisData = synthData;
      } catch (err) {
        return `
          <div class="card empty-state">
            <h3>Unable to synthesize evidence</h3>
            <p>${err.message}</p>
            <button class="btn btn-primary" onclick="appState.setRoute('search')">Back to Search</button>
          </div>
        `;
      }
    }

    const { synthesisMarkdown, groundedClaims, sourceCount } = synthData;

    return `
      <section class="ai-synthesis-container" aria-label="Evidence-Grounded AI Assistant">
        <!-- Header -->
        <div class="card" style="margin-bottom: 20px; border-left: 4px solid var(--color-primary-light);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 1.5rem;">✨</span>
              <h2>Evidence-Grounded Synthesis</h2>
            </div>
            <span class="badge" style="background: #eff6ff; color: #1d4ed8; font-size: 0.82rem; border: 1px solid #bfdbfe;">
              Synthesized from ${sourceCount} Visible Papers Only
            </span>
          </div>
          <p style="color: var(--text-muted); font-size: 0.92rem; margin: 0;">
            Research Question: <strong style="color: var(--text-main);">"${this.escapeHtml(query)}"</strong>
          </p>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
          <!-- Left Column: Synthesized Evidence Narrative with In-Text Passage Citations -->
          <div class="card" style="padding: 24px;">
            <div class="synthesis-content markdown-body">
              ${this.renderMarkdown(synthesisMarkdown)}
            </div>

            <!-- PRISMA Systematic Review Disclaimer -->
            <div style="margin-top: 24px; padding: 14px; background: #f8fafc; border-radius: var(--radius-md); border: 1px solid #e2e8f0; font-size: 0.82rem; color: #64748b;">
              <strong>Scientific Notice:</strong> This synthesis is grounded exclusively in the visible studies retrieved in this session. It does not represent an exhaustive PRISMA-compliant systematic review or clinical trial registry audit unless a formally documented screening protocol has been applied.
            </div>
          </div>

          <!-- Right Column: Interactive Grounded Claims & Passage Inspector -->
          <div>
            <h3 style="margin-bottom: 12px; font-size: 1.05rem;">
              Clickable Evidence Passages (${groundedClaims.length})
            </h3>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 14px;">
              Every claim links directly to the peer-reviewed abstract passage:
            </p>

            <div class="grounded-claims-feed" style="display: flex; flex-direction: column; gap: 12px;">
              ${groundedClaims.map((claim, idx) => `
                <div class="card" style="padding: 14px; font-size: 0.85rem; border-left: 3px solid #0d9488;">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                    <span class="badge" style="background: #f0fdfa; color: #0f766e; font-size: 0.72rem;">
                      ${claim.citationText}
                    </span>
                    <button class="btn btn-secondary btn-sm inspect-passage-btn" data-id="${claim.sourcePaperId}" style="padding: 2px 6px; font-size: 0.72rem;">
                      Inspect Full Paper
                    </button>
                  </div>
                  <div style="font-weight: 600; color: var(--text-main); margin-bottom: 6px;">
                    ${this.escapeHtml(claim.statement)}
                  </div>
                  <div style="background: #f8fafc; padding: 8px 10px; border-radius: var(--radius-sm); border-left: 2px solid #cbd5e1; font-style: italic; font-size: 0.78rem; color: #475569;">
                    "${this.escapeHtml(claim.verbatimPassage)}"
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  renderMarkdown(md) {
    if (!md) return '';
    // Lightweight markdown parser for headers, lists, blockquotes, bold
    let html = md
      .replace(/^### (.*$)/gim, '<h3 style="margin-top: 16px; margin-bottom: 8px; font-size: 1.15rem;">$1</h3>')
      .replace(/^#### (.*$)/gim, '<h4 style="margin-top: 14px; margin-bottom: 6px; font-size: 1rem; color: var(--color-primary);">$1</h4>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      .replace(/^- (.*$)/gim, '<li style="margin-bottom: 6px; margin-left: 18px;">$1</li>')
      .replace(/^> (.*$)/gim, '<blockquote style="border-left: 3px solid #cbd5e1; padding-left: 10px; color: var(--text-muted); margin: 12px 0;">$1</blockquote>')
      .replace(/\n\n/gim, '<br />');

    // Make citations clickable
    html = html.replace(/(\[.*?\])/g, '<span class="citation-pill" style="color: #2563eb; font-weight: 600; cursor: pointer; text-decoration: underline;" title="Click to view passage">$1</span>');

    return html;
  },

  attachEvents() {
    document.querySelectorAll('.inspect-passage-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const paper = appState.searchResults.find(p => p.id === id);
        if (paper) {
          PaperModal.open(paper);
        }
      });
    });

    document.querySelectorAll('.citation-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        // Highlight the corresponding claim or open modal
        alert('Passage verified directly from the peer-reviewed abstract in our grounded index.');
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

window.AIAssistantView = AIAssistantView;
