// EvidenceAtlas - Header Navigation Component

const NavComponent = {
  render() {
    const user = appState.currentUser;
    const sub = user.subscription || {};
    const daysLeft = sub.trialEndsAt ? Math.max(0, Math.ceil((new Date(sub.trialEndsAt) - new Date()) / 86400000)) : 7;

    return `
      <header class="app-header">
        <div class="container header-inner">
          <a href="#/search" class="brand" aria-label="${EvidenceAtlasConfig.appName} Home">
            <div class="brand-icon" aria-hidden="true">⚛</div>
            <span>${EvidenceAtlasConfig.appName}</span>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            <li class="nav-item ${appState.currentRoute === 'search' ? 'active' : ''}">
              <a href="#/search"><span>🔍</span> Discovery</a>
            </li>
            <li class="nav-item ${appState.currentRoute === 'radar' ? 'active' : ''}">
              <a href="#/radar"><span>🎯</span> Conflict & Gap Radar</a>
            </li>
            <li class="nav-item ${appState.currentRoute === 'synthesis' ? 'active' : ''}">
              <a href="#/synthesis"><span>✨</span> AI Synthesis</a>
            </li>
            <li class="nav-item ${appState.currentRoute === 'citation-map' ? 'active' : ''}">
              <a href="#/citation-map"><span>🕸</span> Citation Map</a>
            </li>
            <li class="nav-item ${appState.currentRoute === 'projects' ? 'active' : ''}">
              <a href="#/projects"><span>📁</span> Projects & Review</a>
            </li>
            <li class="nav-item ${appState.currentRoute === 'alerts' ? 'active' : ''}">
              <a href="#/alerts"><span>🔔</span> Alerts</a>
            </li>
          </nav>

          <div class="header-actions">
            <button class="btn btn-secondary btn-sm" id="btn-open-integrations" title="Configure Live Scholarly API Keys">
              <span>⚙ APIs</span>
            </button>

            <button class="trial-badge" id="btn-trial-pill" title="View Plan & Subscription">
              <span>⏳</span>
              <span>Trial: ${daysLeft}d left ($15/mo)</span>
            </button>

            <button class="user-menu-btn" id="btn-user-profile" title="Account & Privacy Settings">
              <div class="avatar-circle">AM</div>
            </button>
          </div>
        </div>
      </header>
    `;
  },

  attachEvents() {
    document.getElementById('btn-open-integrations')?.addEventListener('click', () => {
      IntegrationsModal.open();
    });

    document.getElementById('btn-trial-pill')?.addEventListener('click', () => {
      PricingModal.open();
    });

    document.getElementById('btn-user-profile')?.addEventListener('click', () => {
      AuthModal.open();
    });
  }
};

window.NavComponent = NavComponent;
