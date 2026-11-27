// EvidenceAtlas - Citation and Topic Map Component (Interactive Canvas/SVG + Accessible List View)

const CitationMapView = {
  activeSeedId: null,
  viewMode: 'graph', // 'graph' or 'accessible-list'

  async render() {
    const seedId = this.activeSeedId || appState.activeCitationSeedId || (appState.searchResults[0] && appState.searchResults[0].id) || 'demo-fasting-01';
    this.activeSeedId = seedId;

    let mapData = null;
    try {
      mapData = await API.getCitationMap(seedId);
      appState.activeCitationMapData = mapData;
    } catch (e) {
      return `<div class="card empty-state"><p>Error loading citation map: ${e.message}</p></div>`;
    }

    const { nodes, edges, accessibleList } = mapData;
    const seedPaper = nodes.find(n => n.id === seedId) || nodes[0];

    return `
      <section class="citation-map-container" aria-label="Citation and Topic Network Map">
        <!-- Header & Controls -->
        <div class="card" style="margin-bottom: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 1.4rem;">🕸</span>
                <h2>Citation & Topic Network Explorer</h2>
              </div>
              <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">
                Rooted at Seed Paper: <strong style="color: var(--color-primary);">${this.escapeHtml(seedPaper ? seedPaper.fullTitle : 'Seed Paper')}</strong>
              </p>
            </div>

            <!-- View Mode Switcher & Seed Actions -->
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="background: var(--bg-surface-subtle); padding: 3px; border-radius: var(--radius-md); display: flex;">
                <button class="btn btn-sm ${this.viewMode === 'graph' ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-graph-view">
                  Visual Graph
                </button>
                <button class="btn btn-sm ${this.viewMode === 'accessible-list' ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-list-view">
                  Accessible List View
                </button>
              </div>

              <button class="btn btn-secondary btn-sm" id="btn-save-seed-project" data-id="${seedPaper ? seedPaper.id : ''}">
                + Save Seed to Project
              </button>
            </div>
          </div>

          <!-- Legend Bar -->
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-light); font-size: 0.82rem;">
            <span style="font-weight: 600; color: var(--text-muted);">Legend:</span>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 14px; height: 14px; border-radius: 50%; background: #1e3a8a; display: inline-block;"></span>
              <span>Seed Paper</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 14px; height: 14px; border-radius: 50%; background: #0d9488; display: inline-block;"></span>
              <span>Cites Seed (Later Work)</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 14px; height: 14px; border-radius: 50%; background: #6366f1; display: inline-block;"></span>
              <span>Referenced by Seed (Prior Work)</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 14px; height: 14px; border-radius: 50%; background: #d97706; display: inline-block;"></span>
              <span>Topic & Co-Citation Cluster</span>
            </div>
          </div>
        </div>

        <!-- Mode 1: Interactive SVG Graph -->
        ${this.viewMode === 'graph' ? `
          <div class="card" style="padding: 0; overflow: hidden; height: 560px; position: relative; background: #fafafa; border: 1px solid var(--border-medium);">
            <svg id="citation-network-svg" width="100%" height="100%" viewBox="0 0 900 560" style="cursor: grab;">
              <!-- Edges -->
              <g id="edges-group">
                ${edges.map(e => {
                  const sIdx = nodes.findIndex(n => n.id === e.source);
                  const tIdx = nodes.findIndex(n => n.id === e.target);
                  const sPos = this.getNodeCoord(sIdx, nodes.length);
                  const tPos = this.getNodeCoord(tIdx, nodes.length);
                  return `
                    <line 
                      x1="${sPos.x}" y1="${sPos.y}" 
                      x2="${tPos.x}" y2="${tPos.y}" 
                      stroke="${e.relation === 'cites' ? '#0d9488' : (e.relation === 'references' ? '#6366f1' : '#cbd5e1')}" 
                      stroke-width="${e.relation === 'shared_topic' ? '1.5' : '2.5'}"
                      stroke-dasharray="${e.relation === 'shared_topic' ? '4,4' : 'none'}"
                      opacity="0.75"
                    />
                  `;
                }).join('')}
              </g>

              <!-- Nodes -->
              <g id="nodes-group">
                ${nodes.map((n, idx) => {
                  const pos = this.getNodeCoord(idx, nodes.length);
                  const isSeed = n.role === 'seed';
                  const radius = isSeed ? 26 : Math.min(22, 14 + (n.citationCount ? Math.log10(n.citationCount) * 2 : 2));
                  const fill = isSeed ? '#1e3a8a' : (n.role === 'citation' ? '#0d9488' : (n.role === 'reference' ? '#6366f1' : '#d97706'));

                  return `
                    <g class="graph-node-element" data-id="${n.id}" transform="translate(${pos.x}, ${pos.y})" style="cursor: pointer;">
                      <circle 
                        r="${radius}" 
                        fill="${fill}" 
                        stroke="white" 
                        stroke-width="3" 
                        filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.18))"
                      />
                      <text 
                        y="${radius + 16}" 
                        text-anchor="middle" 
                        fill="#0f172a" 
                        font-size="11.5" 
                        font-weight="${isSeed ? '700' : '500'}"
                        style="pointer-events: none;"
                      >
                        ${this.escapeHtml(n.label)}
                      </text>
                      <text 
                        y="${radius + 30}" 
                        text-anchor="middle" 
                        fill="#64748b" 
                        font-size="10"
                        style="pointer-events: none;"
                      >
                        (${n.year || 'n.d.'}) • ${n.citationCount || 0} cites
                      </text>
                    </g>
                  `;
                }).join('')}
              </g>
            </svg>

            <div style="position: absolute; bottom: 16px; left: 16px; background: rgba(255, 255, 255, 0.9); padding: 8px 12px; border-radius: var(--radius-md); font-size: 0.78rem; border: 1px solid var(--border-light);">
              💡 <strong>Tip:</strong> Click any paper node to make it the new Seed, or inspect its snapshot.
            </div>
          </div>
        ` : `
          <!-- Mode 2: Accessible List View for Screen-Readers and Keyboard Navigation -->
          <div class="card" style="padding: 24px;" aria-label="Accessible Paper Lineage Structure">
            <h3 style="margin-bottom: 6px;">Accessible Citation Lineage View</h3>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 20px;">
              Fully keyboard-navigable and screen-reader accessible hierarchical breakdown of seed papers, citations, and references.
            </p>

            <!-- Seed Section -->
            <div style="margin-bottom: 24px; padding: 16px; background: #eff6ff; border-radius: var(--radius-md); border-left: 4px solid var(--color-primary);">
              <h4 style="color: var(--color-primary); margin-bottom: 4px;">Seed Paper</h4>
              <div style="font-weight: 600; font-size: 1rem;">${this.escapeHtml(seedPaper.fullTitle)}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 4px;">
                ${this.escapeHtml(seedPaper.authors)} • ${seedPaper.venue} (${seedPaper.year}) • ${seedPaper.citationCount} citations
              </div>
            </div>

            <!-- Citing Works (Later Work) -->
            <div style="margin-bottom: 20px;">
              <h4 style="color: #0d9488; margin-bottom: 10px;">
                Citing Studies (${accessibleList.citingWorks.length}) - Research Building on this Seed
              </h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
                ${accessibleList.citingWorks.map(p => `
                  <li style="padding: 12px; background: var(--bg-surface-subtle); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <div style="font-weight: 600;">${this.escapeHtml(p.fullTitle)}</div>
                      <div style="font-size: 0.82rem; color: var(--text-muted);">${p.authors} (${p.year})</div>
                    </div>
                    <button class="btn btn-secondary btn-sm btn-set-seed" data-id="${p.id}">Make Seed</button>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- References (Prior Work) -->
            <div style="margin-bottom: 20px;">
              <h4 style="color: #6366f1; margin-bottom: 10px;">
                Foundational References (${accessibleList.references.length}) - Works Cited by this Seed
              </h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
                ${accessibleList.references.map(p => `
                  <li style="padding: 12px; background: var(--bg-surface-subtle); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <div style="font-weight: 600;">${this.escapeHtml(p.fullTitle)}</div>
                      <div style="font-size: 0.82rem; color: var(--text-muted);">${p.authors} (${p.year})</div>
                    </div>
                    <button class="btn btn-secondary btn-sm btn-set-seed" data-id="${p.id}">Make Seed</button>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        `}
      </section>
    `;
  },

  // Radial positioning helper
  getNodeCoord(index, total) {
    if (index === 0) return { x: 450, y: 260 }; // Center seed
    const angle = ((index - 1) / Math.max(1, total - 1)) * 2 * Math.PI;
    const radius = 175;
    return {
      x: Math.round(450 + radius * Math.cos(angle)),
      y: Math.round(260 + radius * Math.sin(angle))
    };
  },

  attachEvents() {
    document.getElementById('btn-toggle-graph-view')?.addEventListener('click', () => {
      this.viewMode = 'graph';
      appState.notify('citation_map_mode_changed');
    });

    document.getElementById('btn-toggle-list-view')?.addEventListener('click', () => {
      this.viewMode = 'accessible-list';
      appState.notify('citation_map_mode_changed');
    });

    // Node click to inspect or make new seed
    document.querySelectorAll('.graph-node-element, .btn-set-seed').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        this.activeSeedId = id;
        appState.activeCitationSeedId = id;
        appState.notify('citation_seed_changed', id);
      });
    });

    // Save seed to project
    document.getElementById('btn-save-seed-project')?.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const paper = appState.searchResults.find(p => p.id === id);
      if (paper) {
        ProjectsView.promptSavePaper(paper);
      }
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

window.CitationMapView = CitationMapView;
