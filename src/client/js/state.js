// EvidenceAtlas - Reactive Client State Store

class AppState {
  constructor() {
    this.currentRoute = 'search';
    this.searchQuery = '';
    this.searchFilters = {
      yearStart: '',
      yearEnd: '',
      studyType: '',
      openAccessOnly: false,
      sort: 'relevance'
    };
    this.searchResults = [];
    this.selectedPaperIds = new Set();
    this.activePaperForModal = null;
    this.papersForComparison = [];

    // Projects & Review Workspace
    this.projects = [];
    this.currentProjectId = null;
    this.currentProjectData = null;

    // Special Feature State
    this.activeRadarData = null;
    this.activeSynthesisData = null;
    this.activeCitationMapData = null;

    // User & Subscription
    this.currentUser = {
      id: 'user-demo-001',
      name: 'Dr. Alex Morgan',
      email: 'researcher@evidenceatlas.org',
      institution: 'Institute for Advanced Scientific Studies',
      subscription: {
        status: 'trialing',
        planName: 'Researcher Premium',
        trialEndsAt: new Date(Date.now() + 6 * 86400000).toISOString()
      }
    };

    this.alerts = [];
    this.listeners = [];
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notify(event, payload) {
    this.listeners.forEach(cb => cb(event, payload, this));
  }

  setRoute(route) {
    this.currentRoute = route;
    window.location.hash = `#/${route}`;
    this.notify('route_changed', route);
  }

  setSearchResults(query, papers) {
    this.searchQuery = query;
    this.searchResults = papers;
    // Default select first 4 papers for instant analysis
    this.selectedPaperIds.clear();
    papers.slice(0, 4).forEach(p => this.selectedPaperIds.add(p.id));
    this.notify('search_results_updated', { query, papers });
  }

  togglePaperSelection(paperId) {
    if (this.selectedPaperIds.has(paperId)) {
      this.selectedPaperIds.delete(paperId);
    } else {
      this.selectedPaperIds.add(paperId);
    }
    this.notify('paper_selection_changed', Array.from(this.selectedPaperIds));
  }

  selectAllPapers() {
    this.searchResults.forEach(p => this.selectedPaperIds.add(p.id));
    this.notify('paper_selection_changed', Array.from(this.selectedPaperIds));
  }

  clearSelectedPapers() {
    this.selectedPaperIds.clear();
    this.notify('paper_selection_changed', []);
  }

  setProjects(projects) {
    this.projects = projects;
    if (!this.currentProjectId && projects.length > 0) {
      this.currentProjectId = projects[0].id;
    }
    this.notify('projects_updated', projects);
  }

  setCurrentProject(projectData) {
    this.currentProjectId = projectData.project.id;
    this.currentProjectData = projectData;
    this.notify('current_project_updated', projectData);
  }
}

window.appState = new AppState();
