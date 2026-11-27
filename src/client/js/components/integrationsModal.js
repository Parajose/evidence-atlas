// EvidenceAtlas - API Keys & Integrations Settings Modal

const IntegrationsModal = {
  open() {
    const modalEl = document.getElementById('integrations-modal');
    if (!modalEl) return;

    const savedOpenAlex = localStorage.getItem('evidence_atlas_openalex_email') || '';
    const savedSemanticKey = localStorage.getItem('evidence_atlas_semanticscholar_key') || '';
    const savedGeminiKey = localStorage.getItem('evidence_atlas_gemini_key') || '';

    const content = `
      <div class="modal-content" style="max-width: 680px;" role="dialog" aria-labelledby="modal-integrations-title">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 1.4rem;">⚙</span>
            <h2 id="modal-integrations-title" style="font-size: 1.25rem;">Live Scholarly APIs & Key Configuration</h2>
          </div>
          <button class="close-btn" id="close-integrations-modal" aria-label="Close dialog">&times;</button>
        </div>

        <div class="modal-body" style="padding: 24px;">
          <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 20px;">
            EvidenceAtlas works out-of-the-box in <strong>Verified Benchmark Mode</strong> across 8 academic disciplines. Connect your own free scholarly API credentials below to search millions of live global publications in real time.
          </p>

          <!-- 1. OpenAlex Integration -->
          <div style="background: #f8fafc; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 16px; margin-bottom: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
              <strong style="color: var(--color-primary); font-size: 0.95rem;">1. OpenAlex API (Free Polite Pool)</strong>
              <span class="badge" style="background: #dcfce7; color: #166534;">Recommended & Free</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 8px;">
              Provides access to over 250M scholarly works. Supplying your researcher email grants faster polite pool rate limits (up to 10 req/sec) without requiring a paid key.
            </p>
            <input 
              type="email" 
              id="input-openalex-email" 
              class="search-input" 
              style="padding: 8px 12px; font-size: 0.88rem; width: 100%;" 
              placeholder="e.g. yourname@university.edu"
              value="${this.escapeHtml(savedOpenAlex)}"
            />
          </div>

          <!-- 2. Semantic Scholar Integration -->
          <div style="background: #f8fafc; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 16px; margin-bottom: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
              <strong style="color: var(--color-primary); font-size: 0.95rem;">2. Semantic Scholar API</strong>
              <span class="badge" style="background: #eff6ff; color: #1e40af;">Optional API Key</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 8px;">
              Enables citation graph traversal and TLDR extractions. Register for free at <a href="https://www.semanticscholar.org/product/api" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">semanticscholar.org/product/api</a>.
            </p>
            <input 
              type="password" 
              id="input-semanticscholar-key" 
              class="search-input" 
              style="padding: 8px 12px; font-size: 0.88rem; width: 100%;" 
              placeholder="Enter your Semantic Scholar API Key"
              value="${this.escapeHtml(savedSemanticKey)}"
            />
          </div>

          <!-- 3. Google Gemini API for Grounded AI Synthesis -->
          <div style="background: #f8fafc; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
              <strong style="color: var(--color-primary); font-size: 0.95rem;">3. Google Gemini API (Grounded AI Synthesis)</strong>
              <span class="badge" style="background: #fef3c7; color: #92400e;">Generative Synthesis</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 8px;">
              Used for live narrative synthesis and passage-grounded extraction. Get a free API key at <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" style="color: #2563eb;">aistudio.google.com</a>.
            </p>
            <input 
              type="password" 
              id="input-gemini-key" 
              class="search-input" 
              style="padding: 8px 12px; font-size: 0.88rem; width: 100%;" 
              placeholder="AIzaSy..."
              value="${this.escapeHtml(savedGeminiKey)}"
            />
          </div>

          <div style="font-size: 0.78rem; color: var(--text-dim); line-height: 1.5;">
            🔒 <strong>Client-Side Storage Notice:</strong> Keys are stored strictly in your local browser session storage (`localStorage`) and never transmitted to unauthorized third parties.
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-cancel-integrations">Cancel</button>
          <button class="btn btn-primary" id="btn-save-integrations">Save & Apply API Keys</button>
        </div>
      </div>
    `;

    modalEl.innerHTML = content;
    modalEl.classList.add('open');

    // Attach events
    document.getElementById('close-integrations-modal')?.addEventListener('click', () => modalEl.classList.remove('open'));
    document.getElementById('btn-cancel-integrations')?.addEventListener('click', () => modalEl.classList.remove('open'));

    document.getElementById('btn-save-integrations')?.addEventListener('click', () => {
      const openAlexVal = document.getElementById('input-openalex-email').value.trim();
      const semanticVal = document.getElementById('input-semanticscholar-key').value.trim();
      const geminiVal = document.getElementById('input-gemini-key').value.trim();

      if (openAlexVal) localStorage.setItem('evidence_atlas_openalex_email', openAlexVal);
      else localStorage.removeItem('evidence_atlas_openalex_email');

      if (semanticVal) localStorage.setItem('evidence_atlas_semanticscholar_key', semanticVal);
      else localStorage.removeItem('evidence_atlas_semanticscholar_key');

      if (geminiVal) localStorage.setItem('evidence_atlas_gemini_key', geminiVal);
      else localStorage.removeItem('evidence_atlas_gemini_key');

      alert('API settings saved successfully! Live queries will now use your credentials.');
      modalEl.classList.remove('open');
    });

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

window.IntegrationsModal = IntegrationsModal;
