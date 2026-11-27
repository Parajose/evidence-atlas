// EvidenceAtlas - Application Bootstrapper & Main Router

const App = {
  async init() {
    console.log(`Starting ${EvidenceAtlasConfig.appName} v${EvidenceAtlasConfig.version}...`);

    // Listen to hash changes for SPA routing
    window.addEventListener('hashchange', () => this.handleRoute());

    // Subscribe to state changes to trigger view re-renders
    appState.subscribe((event, payload) => {
      this.renderCurrentView();
    });

    // Initial search load
    try {
      const searchRes = await API.searchPapers(EvidenceAtlasConfig.defaultSearchQuery);
      appState.setSearchResults(EvidenceAtlasConfig.defaultSearchQuery, searchRes.papers || []);
    } catch (e) {
      console.warn('Initial search fallback to demo papers:', e);
    }

    // Initial projects load
    try {
      const projRes = await API.getProjects();
      appState.setProjects(projRes.projects || []);
    } catch (e) {
      console.warn('Initial projects load:', e);
    }

    // Initial render
    this.handleRoute();
  },

  handleRoute() {
    const hash = window.location.hash.replace(/^#\/?/, '') || 'search';
    const validRoutes = ['search', 'radar', 'synthesis', 'citation-map', 'projects', 'alerts'];
    const route = validRoutes.includes(hash) ? hash : 'search';

    appState.currentRoute = route;
    this.renderHeader();
    this.renderCurrentView();
  },

  renderHeader() {
    const navContainer = document.getElementById('app-nav-container');
    if (navContainer) {
      navContainer.innerHTML = NavComponent.render();
      NavComponent.attachEvents();
    }
  },

  async renderCurrentView() {
    const mainContainer = document.getElementById('app-view-container');
    if (!mainContainer) return;

    this.renderHeader();

    const route = appState.currentRoute;
    if (route === 'search') {
      mainContainer.innerHTML = SearchView.render();
      SearchView.attachEvents();
    } else if (route === 'radar') {
      mainContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="loading-spinner"></div>
          <p style="margin-top: 12px; color: var(--text-muted);">Synthesizing epistemic agreements, conflicts & candidate gaps...</p>
        </div>
      `;
      mainContainer.innerHTML = await RadarView.render();
      RadarView.attachEvents();
    } else if (route === 'synthesis') {
      mainContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="loading-spinner"></div>
          <p style="margin-top: 12px; color: var(--text-muted);">Generating passage-grounded synthesis...</p>
        </div>
      `;
      mainContainer.innerHTML = await AIAssistantView.render();
      AIAssistantView.attachEvents();
    } else if (route === 'citation-map') {
      mainContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="loading-spinner"></div>
          <p style="margin-top: 12px; color: var(--text-muted);">Constructing citation network graph...</p>
        </div>
      `;
      mainContainer.innerHTML = await CitationMapView.render();
      CitationMapView.attachEvents();
    } else if (route === 'projects') {
      mainContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="loading-spinner"></div>
          <p style="margin-top: 12px; color: var(--text-muted);">Loading literature review workspace...</p>
        </div>
      `;
      mainContainer.innerHTML = await ProjectsView.render();
      ProjectsView.attachEvents();
    } else if (route === 'alerts') {
      mainContainer.innerHTML = await AlertsView.render();
      AlertsView.attachEvents();
    }
  }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
