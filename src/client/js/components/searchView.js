// EvidenceAtlas - Search & Discovery View

const SearchView = {
  render() {
    const papers = appState.searchResults;
    const query = appState.searchQuery;
    const selectedCount = appState.selectedPaperIds.size;

    return `
      <section class="search-view-container" aria-label="Scholarly Search and Discovery">
        <!-- Hero Search Box -->
        <div class="search-hero">
          <h1 style="font-size: 1.6rem; margin-bottom: 6px;">Scholarly Evidence Search</h1>
          <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 16px;">
            Ask a natural-language research question or search keywords across peer-reviewed publications.
          </p>

          <form id="search-form" class="search-input-wrap" role="search">
            <input 
              type="text" 
              id="search-input" 
              class="search-input" 
              placeholder="e.g. Does intermittent fasting improve insulin sensitivity independent of calorie restriction?"
              value="${this.escapeHtml(query)}"
              aria-label="Research Question or Keywords"
              required
            />
            <button type="submit" class="btn btn-primary" id="btn-submit-search">
              <span>Search Papers</span>
            </button>
          </form>

          <!-- Domain Explorer Quick Filter Pills -->
          <div style="margin-bottom: 16px;">
            <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
              Explore Benchmark Research Domains:
            </div>
            <div class="domain-pills-wrap" style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${(window.EvidenceAtlasEmbeddedData?.domains || [
                { id: "metabolic", name: "Metabolic Health", icon: "🥑", query: "intermittent fasting caloric restriction insulin sensitivity" },
                { id: "cognitive", name: "Cognitive Science", icon: "🧠", query: "retrieval practice testing effect memory" },
                { id: "crispr", name: "Genome Editing", icon: "🧬", query: "CRISPR prime editing base editing off-target" },
                { id: "ai", name: "Machine Learning", icon: "🤖", query: "mamba selective state space models transformers" },
                { id: "power", name: "Power Systems", icon: "⚡", query: "STATCOM SVC voltage stability 330kV transmission" },
                { id: "climate", name: "Carbon Removal", icon: "🌍", query: "direct air capture carbon dioxide removal permanence" },
                { id: "onco", name: "Immunotherapy", icon: "🔬", query: "CAR-T therapy solid tumors cytokine release syndrome" },
                { id: "bci", name: "Neural Interfaces", icon: "📡", query: "brain computer interface handwriting decoding" }
              ]).map(d => `
                <button type="button" class="btn btn-secondary btn-sm domain-chip" data-query="${d.query}" style="border-radius: var(--radius-full); font-size: 0.82rem; padding: 4px 12px; display: inline-flex; align-items: center; gap: 6px;">
                  <span>${d.icon}</span>
                  <span>${d.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Search Filters -->
          <div class="search-filters-bar">
            <div class="filter-group">
              <label for="filter-study-type" style="font-weight: 500;">Study Type:</label>
              <select id="filter-study-type" class="filter-select">
                <option value="">All Designs</option>
                <option value="RCT" ${appState.searchFilters.studyType === 'RCT' ? 'selected' : ''}>Randomized Controlled Trials (RCT)</option>
                <option value="Meta-Analysis" ${appState.searchFilters.studyType === 'Meta-Analysis' ? 'selected' : ''}>Meta-Analyses & Systematic Reviews</option>
                <option value="Cohort" ${appState.searchFilters.studyType === 'Cohort' ? 'selected' : ''}>Observational / Cohort Studies</option>
                <option value="In Vitro" ${appState.searchFilters.studyType === 'In Vitro' ? 'selected' : ''}>Preclinical & In Vitro Assays</option>
              </select>
            </div>

            <div class="filter-group">
              <label for="filter-year-start" style="font-weight: 500;">Years:</label>
              <input type="number" id="filter-year-start" class="filter-input" placeholder="From" style="width: 75px;" value="${appState.searchFilters.yearStart || ''}" min="1990" max="2026" />
              <span>–</span>
              <input type="number" id="filter-year-end" class="filter-input" placeholder="To" style="width: 75px;" value="${appState.searchFilters.yearEnd || ''}" min="1990" max="2026" />
            </div>

            <div class="filter-group" style="margin-left: 6px;">
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="filter-oa" ${appState.searchFilters.openAccessOnly ? 'checked' : ''} />
                <span>Open Access Only</span>
              </label>
            </div>

            <div class="filter-group" style="margin-left: auto;">
              <label for="sort-select" style="font-weight: 500;">Sort:</label>
              <select id="sort-select" class="filter-select">
                <option value="relevance" ${appState.searchFilters.sort === 'relevance' ? 'selected' : ''}>Relevance</option>
                <option value="recency" ${appState.searchFilters.sort === 'recency' ? 'selected' : ''}>Most Recent</option>
                <option value="citations" ${appState.searchFilters.sort === 'citations' ? 'selected' : ''}>Highest Citations</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Action Bar for Selected Papers -->
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; background: white; padding: 12px 18px; border-radius: var(--radius-md); border: 1px solid var(--border-light);">
          <div style="display: flex; align-items: center; gap: 12px;">
            <button class="btn btn-secondary btn-sm" id="btn-select-all">Select All</button>
            <button class="btn btn-secondary btn-sm" id="btn-clear-selection">Clear Selection</button>
            <span style="font-size: 0.88rem; color: var(--text-muted);">
              <strong>${selectedCount}</strong> of ${papers.length} studies selected
            </span>
          </div>

          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="btn btn-accent btn-sm" id="btn-run-radar" ${selectedCount === 0 ? 'disabled' : ''}>
              <span>🎯 Run Conflict & Gap Radar</span>
            </button>
            <button class="btn btn-primary btn-sm" id="btn-run-synthesis" ${selectedCount === 0 ? 'disabled' : ''}>
              <span>✨ Grounded Synthesis</span>
            </button>
            <button class="btn btn-secondary btn-sm" id="btn-compare-papers" ${selectedCount < 2 ? 'disabled' : ''}>
              <span>⚖ Compare (${selectedCount})</span>
            </button>
          </div>
        </div>

        <!-- Papers List -->
        <div class="papers-list" id="papers-list-container">
          ${papers.length > 0 ? papers.map(paper => this.renderPaperCard(paper)).join('') : this.renderEmptyState()}
        </div>
      </section>
    `;
  },

  renderPaperCard(paper) {
    const isSelected = appState.selectedPaperIds.has(paper.id);
    const authorsStr = (paper.authors || []).map(a => typeof a === 'string' ? a : a.name).slice(0, 3).join(', ') + ((paper.authors || []).length > 3 ? ' et al.' : '');
    const studyType = (paper.studyDetails && paper.studyDetails.studyType) ? paper.studyDetails.studyType : 'Empirical Study';
    const sampleSize = (paper.studyDetails && paper.studyDetails.sampleSize) ? `n=${paper.studyDetails.sampleSize}` : null;

    return `
      <article class="card paper-card" data-paper-id="${paper.id}">
        <div class="paper-header">
          <div style="display: flex; align-items: flex-start; gap: 12px;">
            <input 
              type="checkbox" 
              class="paper-select-checkbox" 
              data-id="${paper.id}" 
              ${isSelected ? 'checked' : ''} 
              style="margin-top: 4px; cursor: pointer; transform: scale(1.15);"
              aria-label="Select paper for analysis"
            />
            <div>
              <a href="javascript:void(0)" class="paper-title paper-title-link" data-id="${paper.id}">
                ${this.escapeHtml(paper.title)}
              </a>
              <div class="paper-meta" style="margin-top: 4px;">
                <span class="paper-authors">${this.escapeHtml(authorsStr)}</span>
                <span class="meta-dot">•</span>
                <span class="paper-venue-year">${this.escapeHtml(paper.venue || 'Scholarly Journal')} (${paper.year || 'n.d.'})</span>
                <span class="meta-dot">•</span>
                <span>${paper.citationCount || 0} citations</span>
              </div>
            </div>
          </div>

          <div style="display: flex; gap: 6px;">
            <button class="btn btn-secondary btn-sm btn-save-paper" data-id="${paper.id}" title="Save to Project">
              <span>+ Project</span>
            </button>
            <button class="btn btn-secondary btn-sm btn-explore-citations" data-id="${paper.id}" title="View in Citation Map">
              <span>🕸 Map</span>
            </button>
          </div>
        </div>

        <p class="paper-abstract">
          ${this.escapeHtml(paper.abstract)}
        </p>

        <div class="paper-footer">
          <div class="paper-badges">
            <span class="badge badge-study-type">${this.escapeHtml(studyType)}</span>
            ${sampleSize ? `<span class="badge" style="background: #e0f2fe; color: #0369a1;">${sampleSize}</span>` : ''}
            ${paper.isOpenAccess ? `<span class="badge badge-oa">Open Access</span>` : ''}
            <span class="badge badge-provider" title="Data Provider & Verification">
              Source: ${this.escapeHtml(paper.dataProvider || 'Verified Index')}
            </span>
          </div>

          <div class="paper-actions">
            ${paper.doi ? `
              <a href="https://doi.org/${encodeURIComponent(paper.doi)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="font-size: 0.78rem;">
                DOI: ${this.escapeHtml(paper.doi)} ↗
              </a>
            ` : ''}
            <button class="btn btn-primary btn-sm btn-inspect-snapshot" data-id="${paper.id}">
              Snapshot & Insights
            </button>
          </div>
        </div>
      </article>
    `;
  },

  renderEmptyState() {
    return `
      <div class="card empty-state">
        <div class="empty-state-icon">📚</div>
        <h3>No publications found</h3>
        <p>Try broadening your query, adjusting the study type filter, or searching for broader keywords.</p>
        <button class="btn btn-secondary" onclick="SearchView.resetSearch()">
          Reset Search Filters
        </button>
      </div>
    `;
  },

  attachEvents() {
    // Search form submission
    document.getElementById('search-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('search-input');
      const q = input.value.trim();
      if (!q) return;

      SearchView.executeSearch(q);
    });

    // Domain Chip Click Handler
    document.querySelectorAll('.domain-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const query = chip.getAttribute('data-query');
        const input = document.getElementById('search-input');
        if (input) input.value = query;
        SearchView.executeSearch(query);
      });
    });

    // Filter changes
    document.getElementById('filter-study-type')?.addEventListener('change', (e) => {
      appState.searchFilters.studyType = e.target.value;
      SearchView.executeSearch(document.getElementById('search-input').value);
    });

    document.getElementById('filter-year-start')?.addEventListener('change', (e) => {
      appState.searchFilters.yearStart = e.target.value;
      SearchView.executeSearch(document.getElementById('search-input').value);
    });

    document.getElementById('filter-year-end')?.addEventListener('change', (e) => {
      appState.searchFilters.yearEnd = e.target.value;
      SearchView.executeSearch(document.getElementById('search-input').value);
    });

    document.getElementById('filter-oa')?.addEventListener('change', (e) => {
      appState.searchFilters.openAccessOnly = e.target.checked;
      SearchView.executeSearch(document.getElementById('search-input').value);
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      appState.searchFilters.sort = e.target.value;
      SearchView.executeSearch(document.getElementById('search-input').value);
    });

    // Checkbox selections
    document.querySelectorAll('.paper-select-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-id');
        appState.togglePaperSelection(id);
      });
    });

    document.getElementById('btn-select-all')?.addEventListener('click', () => {
      appState.selectAllPapers();
    });

    document.getElementById('btn-clear-selection')?.addEventListener('click', () => {
      appState.clearSelectedPapers();
    });

    // Run Radar CTA
    document.getElementById('btn-run-radar')?.addEventListener('click', async () => {
      appState.setRoute('radar');
    });

    // Run AI Synthesis CTA
    document.getElementById('btn-run-synthesis')?.addEventListener('click', async () => {
      appState.setRoute('synthesis');
    });

    // Compare CTA
    document.getElementById('btn-compare-papers')?.addEventListener('click', () => {
      const selectedIds = Array.from(appState.selectedPaperIds);
      const papersToCompare = appState.searchResults.filter(p => selectedIds.includes(p.id));
      CompareModal.open(papersToCompare);
    });

    // Inspect Paper Snapshot
    document.querySelectorAll('.btn-inspect-snapshot, .paper-title-link').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        const paper = appState.searchResults.find(p => p.id === id);
        if (paper) {
          PaperModal.open(paper);
        }
      });
    });

    // Save to Project
    document.querySelectorAll('.btn-save-paper').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        const paper = appState.searchResults.find(p => p.id === id);
        if (paper) {
          ProjectsView.promptSavePaper(paper);
        }
      });
    });

    // View in Citation Map
    document.querySelectorAll('.btn-explore-citations').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        appState.activeCitationSeedId = id;
        appState.setRoute('citation-map');
      });
    });
  },

  async executeSearch(query) {
    const listContainer = document.getElementById('papers-list-container');
    if (listContainer) {
      listContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="loading-spinner"></div>
          <p style="margin-top: 12px; color: var(--text-muted);">Querying scholarly indices & deduplicating records...</p>
        </div>
      `;
    }

    try {
      const data = await API.searchPapers(query, appState.searchFilters);
      appState.setSearchResults(query, data.papers || []);
    } catch (err) {
      if (listContainer) {
        listContainer.innerHTML = `
          <div class="card empty-state">
            <p style="color: var(--color-accent-coral);">Failed to load papers: ${err.message}</p>
          </div>
        `;
      }
    }
  },

  resetSearch() {
    appState.searchFilters = { yearStart: '', yearEnd: '', studyType: '', openAccessOnly: false, sort: 'relevance' };
    this.executeSearch(EvidenceAtlasConfig.defaultSearchQuery);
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

window.SearchView = SearchView;
