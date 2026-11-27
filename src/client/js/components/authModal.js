// EvidenceAtlas - Authentication, Privacy & Account Settings Modal

const AuthModal = {
  open() {
    const modalEl = document.getElementById('auth-modal');
    if (!modalEl) return;

    const user = appState.currentUser;

    const content = `
      <div class="modal-content" style="max-width: 600px;" role="dialog" aria-labelledby="modal-auth-title">
        <div class="modal-header">
          <h2 id="modal-auth-title" style="font-size: 1.25rem;">Researcher Account & Privacy</h2>
          <button class="close-btn" id="close-auth-modal" aria-label="Close dialog">&times;</button>
        </div>

        <div class="modal-body" style="padding: 24px;">
          <!-- Current Account Profile -->
          <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid var(--border-light);">
            <div class="avatar-circle" style="width: 48px; height: 48px; font-size: 1.1rem;">AM</div>
            <div>
              <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-main);">${this.escapeHtml(user.name)}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">${this.escapeHtml(user.email)}</div>
              <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 2px;">
                ${this.escapeHtml(user.institution || 'Academic Institute')}
              </div>
            </div>
          </div>

          <!-- Privacy Disclosures (What data is stored) -->
          <div style="background: #f8fafc; border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px; border: 1px solid var(--border-light); font-size: 0.85rem; color: var(--text-muted);">
            <strong style="color: var(--text-main); display: block; margin-bottom: 6px;">
              🔒 Privacy & Data Retention Policy:
            </strong>
            <p style="margin-bottom: 6px;">
              • <strong>Private by Default:</strong> Your literature review projects, screening decisions, annotations, and search queries remain private to your account.
            </p>
            <p style="margin-bottom: 6px;">
              • <strong>Minimal Data Collection:</strong> EvidenceAtlas collects only your authentication identity, saved projects, and alert preferences. We do not track broad internet browsing or sell researcher queries.
            </p>
            <p style="margin: 0;">
              • <strong>No Card Storage:</strong> Payment methods and renewals are securely handled through Stripe Checkout; no credit card details touch EvidenceAtlas servers.
            </p>
          </div>

          <!-- Account Security Controls -->
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <button class="btn btn-secondary" id="btn-reset-password">
              🔑 Request Password Reset Link
            </button>
            <button class="btn btn-secondary" style="color: #b91c1c; border-color: #fca5a5;" id="btn-delete-account">
              🗑 Delete Account & Wipe Stored Research Data (GDPR)
            </button>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-close-auth-footer">Close</button>
        </div>
      </div>
    `;

    modalEl.innerHTML = content;
    modalEl.classList.add('open');

    document.getElementById('close-auth-modal')?.addEventListener('click', () => modalEl.classList.remove('open'));
    document.getElementById('btn-close-auth-footer')?.addEventListener('click', () => modalEl.classList.remove('open'));

    document.getElementById('btn-reset-password')?.addEventListener('click', () => {
      alert('Password reset instructions have been generated for your researcher email.');
    });

    document.getElementById('btn-delete-account')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete your account? All projects, screening notes, and alerts will be permanently erased.')) {
        alert('Account deletion request processed.');
        modalEl.classList.remove('open');
      }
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

window.AuthModal = AuthModal;
