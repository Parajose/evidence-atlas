// EvidenceAtlas - Pricing & Subscription Modal Component

const PricingModal = {
  async open() {
    const modalEl = document.getElementById('pricing-modal');
    if (!modalEl) return;

    let billingData = {};
    try {
      billingData = await API.getBillingStatus();
    } catch (e) {
      billingData = {
        subscription: appState.currentUser.subscription,
        plans: [
          {
            id: 'free_tier',
            name: 'Community / Free',
            monthlyPrice: 0,
            description: 'Essential scholarly search for students and casual reading.'
          },
          {
            id: 'premium_monthly',
            name: 'Researcher Premium',
            monthlyPrice: 15,
            trialDays: 7,
            description: 'Full research workspace for graduate students, faculty, and clinical teams.'
          }
        ]
      };
    }

    const sub = billingData.subscription || {};
    const trialEnds = sub.trialEndsAt ? new Date(sub.trialEndsAt).toLocaleDateString() : '7 days from start';
    const renewalDate = sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd).toLocaleDateString() : '30 days after trial';

    const content = `
      <div class="modal-content" style="max-width: 860px;" role="dialog" aria-labelledby="modal-pricing-title">
        <div class="modal-header">
          <h2 id="modal-pricing-title" style="font-size: 1.35rem;">
            Subscription & Free Trial Status
          </h2>
          <button class="close-btn" id="close-pricing-modal" aria-label="Close dialog">&times;</button>
        </div>

        <div class="modal-body" style="padding: 24px;">
          <!-- Active Status Banner -->
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 18px; margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="badge" style="background: #16a34a; color: white; font-size: 0.82rem;">ACTIVE TRIAL</span>
                <strong style="font-size: 1.1rem; color: #166534;">7-Day Full Researcher Premium Trial</strong>
              </div>
              <div style="font-size: 0.88rem; color: #15803d; margin-top: 4px;">
                Trial ends on <strong>${trialEnds}</strong>. Auto-renews at <strong>USD $15.00/month</strong> afterwards.
              </div>
            </div>

            <button class="btn btn-secondary btn-sm" id="btn-cancel-trial-sub" style="border-color: #86efac; color: #166534;">
              Manage in Stripe Portal
            </button>
          </div>

          <!-- Transparent Disclosures Card -->
          <div style="background: #f8fafc; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 16px; margin-bottom: 24px; font-size: 0.85rem; color: var(--text-muted); line-height: 1.55;">
            <strong style="color: var(--text-main);">Transparent Subscription Terms:</strong>
            <ul style="margin-left: 18px; margin-top: 6px;">
              <li><strong>Free Trial Duration:</strong> 7 days of unrestricted access to all features.</li>
              <li><strong>Post-Trial Price:</strong> USD $15.00 per month automatically billed to your authorized payment method on ${renewalDate}.</li>
              <li><strong>Cancellation Policy:</strong> You may cancel anytime before the 7-day trial concludes with one click in your account or the customer portal; you will not be charged.</li>
              <li><strong>Payment Security:</strong> All card transactions and billing tokens are managed directly by Stripe. EvidenceAtlas servers never store or handle your credit card numbers.</li>
            </ul>
          </div>

          <!-- Plans Comparison Cards -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <!-- Free Tier -->
            <div class="card" style="padding: 20px; border: 1px solid var(--border-light);">
              <h3 style="font-size: 1.15rem; margin-bottom: 4px;">Community Free</h3>
              <div style="font-size: 1.6rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">
                $0 <span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted);">/ month</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
                Basic discovery and paper lookup for individual casual reading.
              </p>
              <ul style="font-size: 0.82rem; color: var(--text-muted); padding-left: 18px; line-height: 1.6; margin-bottom: 16px;">
                <li>25 searches / month</li>
                <li>2 active literature review projects</li>
                <li>Single-level citation exploration</li>
                <li>CSV spreadsheet export</li>
              </ul>
              <button class="btn btn-secondary" style="width: 100%;" disabled>
                Included in Free Tier
              </button>
            </div>

            <!-- Premium Plan -->
            <div class="card" style="padding: 20px; border: 2px solid var(--color-primary); background: #ffffff; position: relative;">
              <span class="badge" style="position: absolute; top: -10px; right: 16px; background: var(--color-primary); color: white;">
                CURRENT PLAN
              </span>
              <h3 style="font-size: 1.15rem; margin-bottom: 4px; color: var(--color-primary);">Researcher Premium</h3>
              <div style="font-size: 1.6rem; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;">
                $15.00 <span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted);">/ month (after 7-day trial)</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
                Unlimited scholarly synthesis, Conflict & Gap Radar runs, and citation networks.
              </p>
              <ul style="font-size: 0.82rem; color: var(--text-main); padding-left: 18px; line-height: 1.6; margin-bottom: 16px;">
                <li><strong>Unlimited</strong> natural language & keyword searches</li>
                <li><strong>Full Conflict & Gap Radar</strong> epistemic analyses</li>
                <li><strong>Multi-hop Citation Maps</strong> & author lineages</li>
                <li><strong>Unlimited projects</strong> & synthesis matrices</li>
                <li><strong>BibTeX, RIS, and CSV</strong> formatted exports</li>
                <li><strong>In-app alerts</strong> for newly indexed papers</li>
              </ul>

              <button class="btn btn-primary" id="btn-start-stripe-checkout" style="width: 100%;">
                <span>Simulate Stripe Checkout ($15/mo)</span>
              </button>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" id="btn-close-pricing-footer">Close</button>
        </div>
      </div>
    `;

    modalEl.innerHTML = content;
    modalEl.classList.add('open');

    // Attach events
    document.getElementById('close-pricing-modal')?.addEventListener('click', () => modalEl.classList.remove('open'));
    document.getElementById('btn-close-pricing-footer')?.addEventListener('click', () => modalEl.classList.remove('open'));

    document.getElementById('btn-start-stripe-checkout')?.addEventListener('click', async () => {
      const res = await API.createCheckoutSession('premium_monthly');
      if (res.sessionId) {
        // Trigger verified simulated webhook to update subscription state on the server
        await API.triggerSimulatedWebhook(res.sessionId);
        alert('Stripe Checkout test session verified! 7-day trial refreshed. Plan active at $15/month.');
        modalEl.classList.remove('open');
        NavComponent.attachEvents();
      }
    });

    document.getElementById('btn-cancel-trial-sub')?.addEventListener('click', () => {
      alert('Stripe Customer Portal: Here users can update credit cards, switch to annual billing, or cancel before trial renewal with zero charge.');
    });

    modalEl.onclick = (e) => {
      if (e.target === modalEl) modalEl.classList.remove('open');
    };
  }
};

window.PricingModal = PricingModal;
