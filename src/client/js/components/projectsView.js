// EvidenceAtlas - Research Projects & Literature Review Workspace

const ProjectsView = {
  activeTab: 'papers', // 'papers' or 'matrix' or 'outline'

  async render() {
    let projects = appState.projects;
    if (!projects || projects.length === 0) {
      try {
        const res = await API.getProjects();
        projects = res.projects || [];
        appState.setProjects(projects);
      } catch (e) {
        return `<div class="card empty-state"><p>Error loading projects: ${e.message}</p></div>`;
      }
    }

    const currentProjId = appState.currentProjectId || (projects[0] && projects[0].id);
    let projData = appState.currentProjectData;

    if (!projData || (projData.project && projData.project.id !== currentProjId)) {
      try {
        projData = await API.getProject(currentProjId);
        appState.setCurrentProject(projData);
      } catch (e) {
        projData = { project: projects[0], savedPapers: [] };
      }
    }

    const currentProject = projData.project;
    const savedPapers = projData.savedPapers || [];

    const includedCount = savedPapers.filter(p => p.screeningStatus === 'included').length;
    const excludedCount = savedPapers.filter(p => p.screeningStatus === 'excluded').length;
    const toReviewCount = savedPapers.filter(p => p.screeningStatus === 'to_review').length;

    return `
      <section class="projects-workspace-container" aria-label="Research Projects and Literature Review Workspace">
        <!-- Top Project Switcher & Actions -->
        <div class="card" style="margin-bottom: 20px;">
          <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
            <div>
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
                <select id="project-selector" class="filter-select" style="font-size: 1.15rem; font-weight: 700; padding: 6px 12px; color: var(--color-primary);">
                  ${projects.map(p => `
                    <option value="${p.id}" ${p.id === currentProjId ? 'selected' : ''}>
                      📁 ${this.escapeHtml(p.title)}
                    </option>
                  `).join('')}
                </select>
                <button class="btn btn-secondary btn-sm" id="btn-new-project">+ New Project</button>
              </div>

              <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 8px;">
                <strong>Research Question:</strong> "${this.escapeHtml(currentProject.researchQuestion || 'Not specified')}"
              </p>

              <!-- Screening Progress Metric -->
              <div style="display: flex; align-items: center; gap: 12px; font-size: 0.82rem;">
                <span class="screen-status-pill screen-included">Included: ${includedCount}</span>
                <span class="screen-status-pill screen-excluded">Excluded: ${excludedCount}</span>
                <span class="screen-status-pill screen-to-review">To Review: ${toReviewCount}</span>
                <span style="color: var(--text-dim);">• Total Saved: ${savedPapers.length}</span>
              </div>
            </div>

            <!-- Export Buttons -->
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Export:</span>
              <a href="${API.getExportUrl(currentProjId, 'bibtex')}" download class="btn btn-secondary btn-sm" title="Export BibTeX for LaTeX and Overleaf">
                BibTeX (.bib)
              </a>
              <a href="${API.getExportUrl(currentProjId, 'ris')}" download class="btn btn-secondary btn-sm" title="Export RIS for Zotero, Mendeley, EndNote">
                RIS (.ris)
              </a>
              <a href="${API.getExportUrl(currentProjId, 'csv')}" download class="btn btn-secondary btn-sm" title="Export CSV Spreadsheet">
                CSV (.csv)
              </a>
            </div>
          </div>

          <!-- Tabs Header: Saved Papers / Synthesis Matrix / Outline -->
          <div class="tabs-header" style="margin-top: 18px; margin-bottom: 0;">
            <button class="tab-btn ${this.activeTab === 'papers' ? 'active' : ''}" id="tab-saved-papers">
              Screening & Saved Papers (${savedPapers.length})
            </button>
            <button class="tab-btn ${this.activeTab === 'matrix' ? 'active' : ''}" id="tab-synthesis-matrix">
              Synthesis Matrix (${includedCount} Included)
            </button>
            <button class="tab-btn ${this.activeTab === 'outline' ? 'active' : ''}" id="tab-review-outline">
              Structured Review Outline
            </button>
          </div>
        </div>

        <!-- Tab 1: Saved Papers & Screening Flow -->
        ${this.activeTab === 'papers' ? `
          <div class="card" style="padding: 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
              <h3>Screening Decision Matrix</h3>
              <span style="font-size: 0.82rem; color: var(--text-muted);">Update inclusion status and record exclusion rationales</span>
            </div>

            ${savedPapers.length > 0 ? `
              <div class="matrix-table-wrap">
                <table class="matrix-table" aria-label="Project Saved Papers">
                  <thead>
                    <tr>
                      <th style="min-width: 250px;">Paper & Authors</th>
                      <th style="min-width: 140px;">Screening Status</th>
                      <th style="min-width: 200px;">Exclusion Reason / Notes</th>
                      <th style="min-width: 120px;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${savedPapers.map(sp => `
                      <tr>
                        <td>
                          <div style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">
                            ${this.escapeHtml(sp.title)}
                          </div>
                          <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
                            ${(sp.authors || []).slice(0, 2).join(', ')} • ${sp.venue || 'Journal'} (${sp.year || 'n.d.'})
                          </div>
                          ${sp.doi ? `<div style="font-size: 0.75rem; color: var(--text-dim); margin-top: 2px;">DOI: ${sp.doi}</div>` : ''}
                        </td>
                        <td>
                          <select class="filter-select screening-status-select" data-save-id="${sp.id}" style="font-size: 0.82rem; font-weight: 600;">
                            <option value="to_review" ${sp.screeningStatus === 'to_review' ? 'selected' : ''}>⏳ To Review</option>
                            <option value="included" ${sp.screeningStatus === 'included' ? 'selected' : ''}>✅ Included</option>
                            <option value="excluded" ${sp.screeningStatus === 'excluded' ? 'selected' : ''}>❌ Excluded</option>
                          </select>
                        </td>
                        <td>
                          <div style="font-size: 0.84rem; color: var(--text-main);">
                            ${sp.exclusionReason ? `<strong style="color: #b91c1c;">Exclusion Reason:</strong> ${this.escapeHtml(sp.exclusionReason)}<br/>` : ''}
                            ${this.escapeHtml(sp.notes || 'No annotations recorded.')}
                          </div>
                        </td>
                        <td>
                          <button class="btn btn-secondary btn-sm btn-edit-notes" data-save-id="${sp.id}" title="Edit Annotations">
                            Edit Notes
                          </button>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="empty-state">
                <p>No papers saved in this project yet.</p>
                <button class="btn btn-primary btn-sm" onclick="appState.setRoute('search')">Search Papers to Add</button>
              </div>
            `}
          </div>
        ` : ''}

        <!-- Tab 2: Synthesis Matrix -->
        ${this.activeTab === 'matrix' ? SynthesisMatrixComponent.render(savedPapers.filter(p => p.screeningStatus === 'included')) : ''}

        <!-- Tab 3: Structured Review Outline -->
        ${this.activeTab === 'outline' ? this.renderStructuredOutline(currentProject, savedPapers.filter(p => p.screeningStatus === 'included')) : ''}
      </section>
    `;
  },

  renderStructuredOutline(project, includedPapers) {
    return `
      <div class="card" style="padding: 24px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
          <div>
            <h3>Structured Literature Review Outline</h3>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">
              Synthesized outline ready for drafting thesis chapters, literature reviews, or grant proposals.
            </p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText(document.getElementById('outline-text-box').innerText); alert('Outline copied to clipboard!');">
            📋 Copy Outline
          </button>
        </div>

        <div id="outline-text-box" style="background: #f8fafc; padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border-light); font-size: 0.9rem; line-height: 1.6;">
          <h4 style="color: var(--color-primary); margin-bottom: 6px;">1. Introduction & Research Question</h4>
          <p style="margin-left: 14px;">• Epistemic Framing: ${this.escapeHtml(project.researchQuestion || 'Investigation of core mechanisms.')}<br/>
          • Core rationale and theoretical significance across ${includedPapers.length} reviewed studies.</p>

          <h4 style="color: var(--color-primary); margin-top: 14px; margin-bottom: 6px;">2. Methodological Divergence & Study Classifications</h4>
          <p style="margin-left: 14px;">• Tightly controlled trials (laboratory / metabolic ward / within-subject controls)<br/>
          • Pragmatic, free-living, and heterogeneous observational cohorts<br/>
          • Measurement discrepancies: proximal biomarker assays vs long-term distal functional endpoints.</p>

          <h4 style="color: var(--color-primary); margin-top: 14px; margin-bottom: 6px;">3. Thematic Evidence Synthesis</h4>
          <p style="margin-left: 14px;">
            ${includedPapers.map(p => `• <strong>${this.escapeHtml(p.title)}</strong> (${(p.authors || []).slice(0, 1).join('')}, ${p.year}): ${this.escapeHtml(p.notes || 'Documented empirical support.')}`).join('<br/>')}
          </p>

          <h4 style="color: var(--color-primary); margin-top: 14px; margin-bottom: 6px;">4. Conflicting Findings & Resolving Hypotheses</h4>
          <p style="margin-left: 14px;">• Resolving differences through sample characteristics, isocaloric control matching, and protocol compliance.</p>

          <h4 style="color: var(--color-primary); margin-top: 14px; margin-bottom: 6px;">5. Candidate Literature Gaps & Future Directions</h4>
          <p style="margin-left: 14px;">• Verified candidate gaps requiring multi-year longitudinal and demographic exploration.</p>
        </div>
      </div>
    `;
  },

  promptSavePaper(paper) {
    const projects = appState.projects;
    if (projects.length === 0) {
      alert('Please create a project first.');
      appState.setRoute('projects');
      return;
    }

    const projId = prompt(
      `Save "${paper.title}" to which project?\n` +
      projects.map((p, idx) => `${idx + 1}. ${p.title}`).join('\n') +
      `\nEnter number (1-${projects.length}):`,
      '1'
    );

    if (projId) {
      const idx = parseInt(projId, 10) - 1;
      const targetProj = projects[idx];
      if (targetProj) {
        API.savePaperToProject(targetProj.id, {
          paperId: paper.id,
          title: paper.title,
          authors: (paper.authors || []).map(a => typeof a === 'string' ? a : a.name),
          year: paper.year,
          venue: paper.venue,
          doi: paper.doi,
          screeningStatus: 'to_review'
        }).then(() => {
          alert(`Saved to "${targetProj.title}"!`);
        });
      }
    }
  },

  attachEvents() {
    // Project selection dropdown
    document.getElementById('project-selector')?.addEventListener('change', async (e) => {
      const projId = e.target.value;
      appState.currentProjectId = projId;
      const data = await API.getProject(projId);
      appState.setCurrentProject(data);
    });

    // New project button
    document.getElementById('btn-new-project')?.addEventListener('click', async () => {
      const title = prompt('Enter research project title:');
      if (!title) return;
      const question = prompt('Enter central research question (optional):') || '';
      const created = await API.createProject({ title, researchQuestion: question });
      const projects = (await API.getProjects()).projects;
      appState.setProjects(projects);
      appState.currentProjectId = created.project.id;
      appState.notify('projects_updated');
    });

    // Tab buttons
    document.getElementById('tab-saved-papers')?.addEventListener('click', () => {
      this.activeTab = 'papers';
      appState.notify('project_tab_changed');
    });

    document.getElementById('tab-synthesis-matrix')?.addEventListener('click', () => {
      this.activeTab = 'matrix';
      appState.notify('project_tab_changed');
    });

    document.getElementById('tab-review-outline')?.addEventListener('click', () => {
      this.activeTab = 'outline';
      appState.notify('project_tab_changed');
    });

    // Screening dropdown change
    document.querySelectorAll('.screening-status-select').forEach(sel => {
      sel.addEventListener('change', async (e) => {
        const saveId = e.target.getAttribute('data-save-id');
        const status = e.target.value;
        let reason = null;

        if (status === 'excluded') {
          reason = prompt('Optional: Enter exclusion rationale (e.g. wrong cohort, non-isocaloric control, insufficient duration):');
        }

        await API.updateSavedPaper(saveId, { screeningStatus: status, exclusionReason: reason });
        const refreshed = await API.getProject(appState.currentProjectId);
        appState.setCurrentProject(refreshed);
      });
    });

    // Edit notes button
    document.querySelectorAll('.btn-edit-notes').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const saveId = e.target.getAttribute('data-save-id');
        const item = appState.currentProjectData.savedPapers.find(p => p.id === saveId);
        const newNotes = prompt('Edit your research notes for this paper:', item.notes || '');
        if (newNotes !== null) {
          await API.updateSavedPaper(saveId, { notes: newNotes });
          const refreshed = await API.getProject(appState.currentProjectId);
          appState.setCurrentProject(refreshed);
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

window.ProjectsView = ProjectsView;
