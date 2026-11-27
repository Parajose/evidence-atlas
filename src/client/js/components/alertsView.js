// EvidenceAtlas - Research Alerts & Monitor Component

const AlertsView = {
  async render() {
    let alerts = appState.alerts;
    try {
      const res = await API.getAlerts();
      alerts = res.alerts || [];
      appState.alerts = alerts;
    } catch (e) {
      alerts = [];
    }

    return `
      <section class="alerts-container" aria-label="Research Alerts and Literature Monitors">
        <div class="card" style="margin-bottom: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 1.4rem;">🔔</span>
                <h2>Research Topic & Query Monitors</h2>
              </div>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">
                Receive in-app alerts whenever new scholarly papers matching your key research questions are indexed.
              </p>
            </div>

            <button class="btn btn-primary" id="btn-create-alert">+ Create Monitor</button>
          </div>
        </div>

        <!-- Active Monitors List -->
        <div style="display: grid; grid-template-columns: 1fr; gap: 16px;">
          ${alerts.map(alert => `
            <div class="card" style="padding: 20px; border-left: 4px solid ${alert.status === 'active' ? 'var(--color-primary-light)' : '#94a3b8'};">
              <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 10px;">
                <div>
                  <h3 style="margin-bottom: 4px;">${this.escapeHtml(alert.title)}</h3>
                  <div style="font-size: 0.85rem; color: var(--text-muted);">
                    Query: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">${this.escapeHtml(alert.query)}</code>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="badge" style="background: ${alert.status === 'active' ? '#dcfce7' : '#f1f5f9'}; color: ${alert.status === 'active' ? '#15803d' : '#64748b'};">
                    ${alert.status === 'active' ? '● Active' : '○ Paused'}
                  </span>
                  <span class="badge" style="background: #f1f5f9; color: var(--text-muted);">
                    Frequency: ${alert.frequency || 'weekly'}
                  </span>
                </div>
              </div>

              <!-- Notifications Feed -->
              <div style="margin-top: 14px; background: #f8fafc; border-radius: var(--radius-md); padding: 14px; border: 1px solid var(--border-light);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                  <strong style="font-size: 0.84rem; color: var(--text-main);">
                    Recent In-App Findings (${(alert.notifications || []).length} papers)
                  </strong>
                  <span style="font-size: 0.78rem; color: var(--text-dim);">
                    Last checked: ${alert.lastChecked ? new Date(alert.lastChecked).toLocaleDateString() : 'Recent'}
                  </span>
                </div>

                ${(alert.notifications && alert.notifications.length > 0) ? `
                  <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
                    ${alert.notifications.map(n => `
                      <li style="background: white; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-light); font-size: 0.85rem; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                          <div style="font-weight: 600; color: var(--color-primary);">${this.escapeHtml(n.paperTitle)}</div>
                          <div style="font-size: 0.78rem; color: var(--text-muted);">${this.escapeHtml(n.authors)} • ${n.venue} (${n.year})</div>
                        </div>
                        <span class="badge" style="background: #e0f2fe; color: #0284c7; font-size: 0.72rem;">Newly Indexed</span>
                      </li>
                    `).join('')}
                  </ul>
                ` : `
                  <div style="font-size: 0.82rem; color: var(--text-muted); font-style: italic;">
                    No new publications indexed since last check.
                  </div>
                `}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.getElementById('btn-create-alert')?.addEventListener('click', async () => {
      const query = prompt('Enter research topic or keywords to monitor (e.g. "selective state space models"):');
      if (!query) return;

      const title = prompt('Monitor Title:', query) || query;
      const freq = prompt('Notification Frequency (daily/weekly):', 'weekly') || 'weekly';

      await API.createAlert({ title, query, frequency: freq });
      const refreshed = await API.getAlerts();
      appState.alerts = refreshed.alerts || [];
      appState.notify('alerts_updated');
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

window.AlertsView = AlertsView;
