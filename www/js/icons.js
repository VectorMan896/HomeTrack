/* ============================================================
   HomeTrack — inline icon set (Lucide-style, stroke=currentColor).
   Any element with data-ic="name" is painted with the SVG, live,
   so dynamically-rendered module HTML gets icons automatically.
   ============================================================ */
(function () {
  const ICONS = {
    home:'<path d="M3 9.6 12 3l9 6.6V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    droplet:'<path d="M12 3s6 5.4 6 10a6 6 0 0 1-12 0c0-4.6 6-10 6-10z"/>',
    wallet:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.75" r="1.15"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>',
    arrowDown:'<path d="M12 5v14M19 12l-7 7-7-7"/>',
    arrowUp:'<path d="M12 19V5M5 12l7-7 7 7"/>',
    cart:'<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2l2.4 12a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 7H5"/>',
    fuel:'<path d="M3 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16"/><path d="M2 21h12"/><path d="M12 8h4l3 3v7a2 2 0 0 1-4 0v-3"/><path d="M6 8h3"/>',
    banknote:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.2"/><path d="M6 12h.01M18 12h.01"/>',
    card:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/>',
    battery:'<rect x="2" y="7.5" width="16" height="9" rx="2.5"/><path d="M22 10.5v3"/><path d="M5.5 11v2"/>',
    dollar:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.3A3 3 0 0 0 12 8c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.9 2.5 2-1 2-2.5 2a3 3 0 0 1-2.5-1.3M12 6.8v1.2M12 16v1.2"/>',
    calendar:'<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    pie:'<path d="M12 3v9h9a9 9 0 1 0-9-9z"/><path d="M21.5 13.5A9 9 0 1 1 10.5 2.6"/>',
    refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.3"/><path d="M21 4.5V10h-5.5"/>',
    inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.5 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.5a2 2 0 0 0-1.8-1H7.3a2 2 0 0 0-1.8 1z"/>',
    trash:'<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
  };
  function paintOne(el) {
    const n = el.getAttribute('data-ic');
    if (!n || !ICONS[n]) return;
    if (el.firstElementChild && el.firstElementChild.tagName === 'svg' && el.getAttribute('data-ic-n') === n) return;
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>';
    el.setAttribute('data-ic-n', n);
  }
  function paint(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.hasAttribute && root.hasAttribute('data-ic')) paintOne(root);
    if (root.querySelectorAll) root.querySelectorAll('[data-ic]').forEach(paintOne);
  }
  // live: paint icons in any HTML the modules inject
  const obs = new MutationObserver((muts) => {
    muts.forEach(m => m.addedNodes && m.addedNodes.forEach(nd => { if (nd.nodeType === 1) paint(nd); }));
  });
  function start() { paint(document.body); obs.observe(document.body, { childList: true, subtree: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  // Map a category / merchant name to an icon key, so transaction feeds show
  // clean icons instead of emojis.
  function catIcon(name) {
    const s = (name || '').toLowerCase();
    if (/grocer|supermerc|market|shoprite|spar|food|dining|restaur|lunch|caf/.test(s)) return 'cart';
    if (/transp|fuel|gasol|combust|uber|taxi|\bbus\b|\bcar\b/.test(s)) return 'fuel';
    if (/salary|wage|income|bonus|\bpay/.test(s)) return 'banknote';
    if (/rent|house|household|\bhome\b/.test(s)) return 'home';
    if (/electric|power|credelec|energia|\blight/.test(s)) return 'zap';
    if (/water|fipag|\bagua|água/.test(s)) return 'droplet';
    if (/airtime|internet|\bdata\b|bundle|phone|mobile|vodacom|tmcel|movitel/.test(s)) return 'dollar';
    if (/health|pharma|farmac|medic|hospital|clinic/.test(s)) return 'plus';
    if (/m-?pesa|mpesa|transfer|\bbank|mbim|millennium|\bbci\b|emola/.test(s)) return 'banknote';
    return 'dollar';
  }
  if (window.HT) window.HT.catIcon = catIcon;
  window.HTIcons = { paint, cat: catIcon, svg: (n) => ICONS[n] ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg>' : '' };
})();
