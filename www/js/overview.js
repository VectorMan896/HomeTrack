/* ============================================================
   HomeTrack — Overview (Home): balance hero, status chips,
   recent activity across modules.
   ============================================================ */
(function (HT) {
  const { num, money, cur, escapeHtml, t, relTime } = HT;

  function collectAlerts() {
    return ['power', 'water', 'budget'].map(m => HT.modules[m] && HT.modules[m].alert && HT.modules[m].alert()).filter(Boolean);
  }

  function render(el) {
    const B = HT.state.budget;
    const ps = HT.power.situation(), ws = HT.water.situation();
    const hasAny = B.transactions.length > 0 || B.settings.startingBalance > 0 || ps.hasData || ws.hasData;
    const bal = HT.budget.balance(), inc = HT.budget.incomeThisCycle(), sp = HT.budget.spentThisCycle();

    let html = `<div class="hero">
      <div class="hero-label">Balance</div>
      <div class="hero-big" style="margin-top:2px">${money(bal, 0)} <small>${cur()}</small></div>
      <div class="hero-sub">${hasAny ? `+${money(inc, 0)} in · ${money(sp, 0)} out this cycle` : 'Set your balance in Budget to get started'}</div>
      <div class="hero-actions">
        <button class="pill primary" data-ov="qa" data-mod="budget"><span class="i" data-ic="plus"></span> Expense</button>
        <button class="pill" data-ov="qa" data-mod="power"><span class="i" data-ic="zap"></span> Log power</button>
      </div></div>`;

    html += chipsRow(ps, ws);

    const pend = (HT.sms && HT.sms.pending && HT.sms.pending()) || [];
    if (pend.length) html += `<div class="review-bar" data-ov="review"><span style="display:flex;align-items:center;gap:9px"><span class="i" data-ic="inbox"></span><span><b>${pend.length}</b> transaction${pend.length === 1 ? '' : 's'} to review</span></span><button class="btn btn-sm btn-primary" data-ov="review">Review</button></div>`;

    html += activityCard();
    el.innerHTML = html;
  }

  function chip(mod, ic, val, unit) {
    return `<button class="schip" data-ov="go" data-mod="${mod}"><span class="sc-ic ${mod}"><span class="i" data-ic="${ic}"></span></span><b>${val}</b>${unit ? `<span>${unit}</span>` : ''}</button>`;
  }
  function chipsRow(ps, ws) {
    const chips = [];
    if (ps.hasData) chips.push(chip('power', 'zap', (ps.daysRemaining === Infinity ? '—' : num(ps.daysRemaining, 1)) + 'd', 'power'));
    if (ws.hasData) chips.push(chip('water', 'droplet', ws.projBill != null ? money(ws.projBill, 0) : num(ws.usage, 1) + ' m³', ws.projBill != null ? 'water' : ''));
    const p = HT.budget.projection();
    if (p.budget > 0) chips.push(chip('budget', 'pie', Math.round(p.budgetedSpent / p.budget * 100) + '%', 'budget'));
    if (!chips.length) chips.push(chip('power', 'zap', 'Power', ''), chip('water', 'droplet', 'Water', ''), chip('budget', 'wallet', 'Budget', ''));
    return `<div class="schips">${chips.join('')}</div>`;
  }

  function activityCard() {
    const B = HT.state.budget;
    const items = [...B.transactions].sort((a, b) => t(b.t) - t(a.t)).slice(0, 6);
    if (!items.length) return `<div class="card"><div class="card-head"><h2>Recent activity</h2></div><div style="padding:18px 0;color:var(--text-faint);text-align:center;font-size:13px">Log spending or capture a bank SMS to see activity here.</div></div>`;
    const catById = id => B.categories.find(c => c.id === id);
    const rows = items.map(x => {
      const c = catById(x.categoryId), inc = x.type === 'income';
      const col = c ? c.color : '#8b93a3';
      const ic = HT.catIcon ? HT.catIcon((c && c.name) || x.note || '') : 'dollar';
      return `<div class="hist-item"><div class="hist-icon" style="background:${col};color:#fff"><span class="i" data-ic="${ic}"></span></div>
        <div class="hist-main"><div class="hist-title">${c ? escapeHtml(c.name) : 'Uncategorised'}${x.note ? ' · ' + escapeHtml(x.note) : ''}</div><div class="hist-sub">${relTime(x.t)}</div></div>
        <div class="hist-amt ${inc ? 'pos' : 'neg'}">${inc ? '+' : '−'}${money(x.amount)}</div></div>`;
    }).join('');
    return `<div class="card"><div class="card-head"><h2>Recent activity</h2><button class="btn btn-sm" data-ov="go" data-mod="budget">All</button></div><div class="history-list">${rows}</div></div>`;
  }

  // Shared "what to add?" chooser (header + Settings).
  function quickAdd() {
    const body = `<div class="btn-col">
      <button class="btn" data-qa="power"><span class="i" data-ic="zap"></span> Log power (reading / recharge)</button>
      <button class="btn" data-qa="water"><span class="i" data-ic="droplet"></span> Log water (reading / payment)</button>
      <button class="btn btn-primary" data-qa="budget"><span class="i" data-ic="wallet"></span> Add transaction</button></div>`;
    HT.openModal('What would you like to add?', body, (root) => {
      HT.$$('[data-qa]', root).forEach(b => b.addEventListener('click', () => { const m = b.dataset.qa; HT.closeModal(); HT.modules[m].quickAdd(); }));
    });
  }

  function init(el) {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-ov="review"]')) { if (HT.reviewSms) HT.reviewSms(); return; }
      const qa = e.target.closest('[data-ov="qa"]'); if (qa) { HT.modules[qa.dataset.mod].quickAdd(); return; }
      const g = e.target.closest('[data-ov="go"]'); if (g) HT.go(g.dataset.mod);
    });
  }

  HT.register('overview', { title: 'Overview', mark: '🏠', sub: 'Home', render, init, quickAdd, alert: () => null, reconcile: () => {} });
  HT.overviewAlerts = collectAlerts;
})(window.HT);
