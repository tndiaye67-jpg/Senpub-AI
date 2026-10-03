(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var DAY = 864e5, period = '30', current = 'overview';
  var COLORS = { affiche: '#0b8a45', video: '#e53935', logo: '#2f6fe4' };
  var LABELS = { affiche: 'Affiche publicitaire', video: 'Vidéo publicitaire', logo: 'Logo professionnel' };
  var SOON = {
    clients: ['Clients', 'Le formulaire de commande ne collecte pas encore le nom ni le contact du client.'],
    messages: ['Messages', 'La messagerie avec les clients n’est pas encore connectée.'],
    payments: ['Paiements', 'Aucun paiement n’est encaissé par le site : Wave, Orange Money et Visa sont affichés à titre informatif.'],
    users: ['Utilisateurs', 'Les administrateurs se gèrent dans Supabase, avec la table admin_users.']
  };
  var ORDERS = { orders: ['Commandes', 'Toutes les demandes reçues.', 'all'], ia: ['Demandes IA', 'Prompts générés en attente de traitement.', 'new'], creations: ['Créations livrées', 'Dossiers marqués comme traités.', 'treated'] };

  function esc(v) { var d = document.createElement('div'); d.textContent = v == null ? '' : String(v); return d.innerHTML; }
  function reqs() { try { return requests.slice().sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); }); } catch (e) { return []; } }
  function price(r) { return Number((r.result && r.result.order_price_fcfa) || 0); }
  function money(n) { return n.toLocaleString('fr-FR') + ' F'; }
  function t(r) { return +new Date(r.created_at); }
  function fmtDate(r) { return new Date(r.created_at).toLocaleDateString('fr-FR'); }
  function ago(ms) {
    var m = Math.max(1, Math.round((Date.now() - ms) / 6e4));
    if (m < 60) return 'Il y a ' + m + ' min';
    if (m < 1440) return 'Il y a ' + Math.round(m / 60) + ' h';
    return 'Il y a ' + Math.round(m / 1440) + ' j';
  }
  function inRange(list, from, to) { return list.filter(function (r) { return t(r) >= from && t(r) < to; }); }
  function range(all) {
    var end = Date.now() + 1000, span;
    if (period === 'all') { span = all.length ? end - Math.min.apply(null, all.map(t)) : 30 * DAY; span = Math.max(span, DAY); }
    else span = Number(period) * DAY;
    return { from: end - span, to: end, span: span };
  }
  function trend(cur, prev) {
    if (period === 'all' || !prev) return '';
    var p = Math.round((cur - prev) / prev * 100);
    return '<span class="tr">' + (p >= 0 ? '↑ +' : '↓ ') + p + '%</span>';
  }

  function kpis(all, cur, prev) {
    var sum = function (l) { return l.reduce(function (a, r) { return a + price(r); }, 0); };
    var done = function (l) { return l.filter(function (r) { return r.treated; }).length; };
    var wait = all.filter(function (r) { return !r.treated; }).length;
    var items = [
      ['k1', 'cart', 'Total commandes', cur.length, trend(cur.length, prev.length), 'Sur la période'],
      ['k2', 'clock', 'À traiter', wait, '', 'En attente de traitement'],
      ['k3', 'coin', 'Revenus', money(sum(cur)), trend(sum(cur), sum(prev)), 'Tarifs de commande'],
      ['k4', 'image', 'Créations livrées', done(cur), trend(done(cur), done(prev)), 'Sur la période']
    ];
    var icons = { cart: $('[data-go="orders"] svg path').getAttribute('d'), clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 2', coin: 'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7', image: $('[data-go="portfolio"] svg path').getAttribute('d') };
    $('#adm-kpis').innerHTML = items.map(function (k) {
      return '<div class="adm-kpi ' + k[0] + '"><span class="adm-kpi-ic"><svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[k[1]] + '"/></svg></span><div><small>' + k[2] + '</small><strong>' + esc(k[3]) + k[4] + '</strong><small>' + k[5] + '</small></div></div>';
    }).join('');
  }

  function smooth(p) {
    var d = 'M' + p[0][0] + ' ' + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ' C' + (b[0] + (c[0] - a[0]) / 6) + ' ' + (b[1] + (c[1] - a[1]) / 6) + ' ' + (c[0] - (e[0] - b[0]) / 6) + ' ' + (c[1] - (e[1] - b[1]) / 6) + ' ' + c[0] + ' ' + c[1];
    }
    return d;
  }
  function line(list, rg) {
    var n = Math.min(60, Math.max(7, Math.ceil(rg.span / DAY))), W = 640, H = 200, L = 36, B = 28, T = 10;
    var counts = []; for (var i = 0; i < n; i++) counts.push(0);
    var step = rg.span / n;
    list.forEach(function (r) { var k = Math.min(n - 1, Math.floor((t(r) - rg.from) / step)); if (k >= 0) counts[k]++; });
    var max = Math.max(4, Math.ceil(Math.max.apply(null, counts) / 4) * 4);
    var pts = counts.map(function (c, i) { return [L + i / (n - 1) * (W - L - 8), T + (1 - c / max) * H]; });
    var grid = '', lab = '';
    for (var g = 0; g <= 4; g++) { var y = T + g / 4 * H; grid += '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" stroke="#e6eadf"/><text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#55685c">' + Math.round(max * (4 - g) / 4) + '</text>'; }
    for (var x = 0; x < 6; x++) { var idx = Math.round(x / 5 * (n - 1)); lab += '<text x="' + pts[idx][0] + '" y="' + (T + H + 20) + '" text-anchor="' + (x === 5 ? 'end' : 'middle') + '" font-size="12" fill="#55685c">' + new Date(rg.from + (idx + .5) * step).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + '</text>'; }
    var d = smooth(pts), area = d + ' L' + pts[n - 1][0] + ' ' + (T + H) + ' L' + pts[0][0] + ' ' + (T + H) + ' Z';
    $('#adm-line').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (H + T + B) + '" role="img" aria-label="Commandes par jour"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#0b8a45"/><stop offset=".55" stop-color="#f5c518"/><stop offset="1" stop-color="#e53935"/></linearGradient><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f5c518" stop-opacity=".35"/><stop offset="1" stop-color="#f5c518" stop-opacity="0"/></linearGradient></defs>' + grid + '<path d="' + area + '" fill="url(#ag)"/><path d="' + d + '" fill="none" stroke="url(#lg)" stroke-width="3" stroke-linecap="round"/>' + lab + '</svg>';
  }

  function donut(list) {
    var total = list.length, C = 2 * Math.PI * 52, off = 0, segs = '', legend = '';
    Object.keys(LABELS).forEach(function (k) {
      var c = list.filter(function (r) { return r.service === k; }).length, pct = total ? Math.round(c / total * 100) : 0;
      if (c) { segs += '<circle r="52" cx="75" cy="75" fill="none" stroke="' + COLORS[k] + '" stroke-width="26" stroke-dasharray="' + (c / total * C) + ' ' + C + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 75 75)"/>'; off += c / total * C; }
      legend += '<div><i style="background:' + COLORS[k] + '"></i>' + LABELS[k] + '<b>' + pct + '%</b></div>';
    });
    if (!total) segs = '<circle r="52" cx="75" cy="75" fill="none" stroke="#e8ece4" stroke-width="26"/>';
    $('#adm-donut').innerHTML = '<div class="adm-donut"><svg viewBox="0 0 150 150" role="img" aria-label="Répartition des services">' + segs + '<circle r="36" cx="75" cy="75" fill="#06271b"/><text x="75" y="75" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">' + total + '</text><text x="75" y="93" text-anchor="middle" fill="#fff" font-size="11">Commandes</text></svg><div class="adm-legend">' + legend + '</div></div>';
  }

  function status(all) {
    var w = all.filter(function (r) { return !r.treated; }).length, d = all.length - w, m = Math.max(1, w, d);
    var row = function (l, v, c) { return '<div class="adm-bar"><span>' + l + '</span><i><s style="width:' + (v / m * 100) + '%;background:' + c + '"></s></i><b>' + v + '</b></div>'; };
    $('#adm-status').innerHTML = row('En attente', w, '#e53935') + row('Terminées', d, '#0b9a4c');
  }

  function last(all) {
    var rows = all.slice(0, 5).map(function (r) {
      var id = esc(r.id);
      return '<tr><td><strong>' + id + '</strong></td><td class="d" title="' + esc(r.client_description) + '">' + esc(r.client_description) + '</td><td>' + esc(LABELS[r.service] || r.service) + '</td><td><span class="adm-pill ' + (r.treated ? 'done' : 'wait') + '">' + (r.treated ? 'Terminée' : 'En attente') + '</span></td><td>' + (price(r) ? money(price(r)) : '—') + '</td><td>' + fmtDate(r) + '</td><td><div class="adm-actions"><button type="button" class="adm-voir" data-act="open" data-id="' + id + '"><svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + $('[data-go="orders"] svg path').getAttribute('d').slice(0, 0) + 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/></svg>Voir</button><button type="button" class="adm-dots" data-menu="' + id + '" aria-label="Plus d’actions">⋮</button></div></td></tr>';
    }).join('');
    $('#adm-last').innerHTML = rows || '<tr><td colspan="7" class="adm-empty">Aucune commande pour le moment.</td></tr>';
  }

  function activity(all) {
    var items = all.slice(0, 4).map(function (r) {
      var del = r.treated, when = del && r.updated_at ? +new Date(r.updated_at) : t(r);
      return '<li><span class="ic" style="background:' + (del ? '#e53935' : '#0b8a45') + '">' + (del ? '✓' : '+') + '</span><span>' + (del ? 'Création livrée – ' : 'Nouvelle commande ') + esc(r.id) + '</span><time>' + ago(when) + '</time></li>';
    }).join('');
    $('#adm-activity').innerHTML = items || '<li class="adm-empty">Aucune activité pour le moment.</li>';
  }

  function header(all) {
    var n = all.filter(function (r) { return !r.treated; }).length, badge = $('#adm-bell-count');
    badge.textContent = n; badge.hidden = !n;
    var rc = $('#request-count'); if (rc) { rc.textContent = all.length; rc.hidden = !all.length; }
    var email = ''; try { email = adminSession && adminSession.user && adminSession.user.email || ''; } catch (e) {}
    var name = email ? email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }) : 'Administrateur';
    $('#adm-name').textContent = name; $('#adm-hello-name').textContent = email ? name : '';
    $('#adm-avatar').textContent = (name.match(/\b\w/g) || ['A']).slice(0, 2).join('').toUpperCase();
  }

  function decorate() {
    $$('#requests-list tbody td:nth-child(2)').forEach(function (cell) {
      if (cell.querySelector('.service-chip')) return;
      var x = cell.textContent.trim().toLowerCase(), k = x.indexOf('vid') === 0 ? 'video' : x.indexOf('logo') === 0 ? 'logo' : 'affiche';
      cell.innerHTML = '<span class="service-chip service-' + k + '"></span>'; cell.firstChild.textContent = x.charAt(0).toUpperCase() + x.slice(1);
    });
  }
  var query = '', filter = 'all';
  function applyFilter() {
    var shown = 0, rows = $$('#requests-list tbody tr, #requests-list .request-mobile-card');
    rows.forEach(function (row) {
      var treated = !!row.querySelector('.status-pill.is-treated');
      var okF = filter === 'all' || (filter === 'new' && !treated) || (filter === 'treated' && treated);
      row.hidden = !(okF && (!query || row.textContent.toLowerCase().indexOf(query) > -1));
      if (!row.hidden) shown++;
    });
    var e = $('#dash-empty-filter'); if (e) e.hidden = !(rows.length && !shown);
  }
  function setFilter(f) { filter = f; $$('.dash-segment button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.filter === f); }); applyFilter(); }

  function render() {
    var all = reqs(), rg = range(all), cur = inRange(all, rg.from, rg.to), prev = inRange(all, rg.from - rg.span, rg.from);
    kpis(all, cur, prev); line(cur, rg); donut(cur); status(all); last(all); activity(all); header(all); decorate(); applyFilter();
  }

  function go(name) {
    if (name === 'settings') { switchView('integration'); mark('settings'); closeDrawer(); return; }
    switchView('dashboard');
    var sec = ORDERS[name] ? 'orders' : (name === 'overview' || name === 'stats') ? 'overview' : (name === 'services' || name === 'portfolio') ? name : 'soon';
    $$('.adm-sec').forEach(function (s) { s.hidden = s.id !== 'sec-' + sec; });
    if (ORDERS[name]) { $('#adm-orders-title').textContent = ORDERS[name][0]; $('#adm-orders-sub').textContent = ORDERS[name][1]; setFilter(ORDERS[name][2]); }
    if (sec === 'soon') { $('#adm-soon-title').textContent = SOON[name][0]; $('#adm-soon-text').textContent = SOON[name][1]; }
    mark(name); closeDrawer(); window.scrollTo(0, 0);
    if (name === 'stats') $('#stats').scrollIntoView({ behavior: 'smooth' });
  }
  function mark(name) { current = name; $$('.adm-link').forEach(function (b) { b.classList.toggle('is-active', b.dataset.go === name); }); }
  function closeDrawer() { document.body.classList.remove('adm-open'); }
  function hidden(sel, id) { return document.querySelector('#requests-list [' + sel + '="' + CSS.escape(id) + '"]'); }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); return; }
    var dots = e.target.closest('.adm-dots');
    $$('.adm-menu').forEach(function (m) { m.remove(); });
    if (dots) {
      var id = dots.dataset.menu, r = reqs().filter(function (x) { return x.id === id; })[0]; if (!r) return;
      var m = document.createElement('div'); m.className = 'adm-menu';
      [['Copier le prompt', 'data-copy'], ['Modifier', 'data-edit'], [r.treated ? 'Rouvrir' : 'Marquer traité', 'data-treated']].forEach(function (a) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = a[0]; b.dataset.attr = a[1]; b.dataset.id = id; m.appendChild(b);
      });
      dots.parentNode.appendChild(m); e.stopPropagation(); return;
    }
    var mb = e.target.closest('.adm-menu button'); if (mb) { var h = hidden(mb.dataset.attr, mb.dataset.id); if (h) h.click(); return; }
    var v = e.target.closest('[data-act="open"]'); if (v) { var o = hidden('data-open', v.dataset.id); if (o) o.click(); }
  });
  $('#adm-menu').addEventListener('click', function () { document.body.classList.toggle('adm-open'); });
  $('#adm-bell').addEventListener('click', function () { go('ia'); });
  $('#adm-period').addEventListener('change', function (e) { period = e.target.value; render(); });
  $('#adm-search').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var s = $('#req-search'); if (s) { s.value = e.target.value; query = e.target.value.trim().toLowerCase(); }
    go('orders'); setFilter('all');
  });
  var rs = $('#req-search'); if (rs) rs.addEventListener('input', function () { query = rs.value.trim().toLowerCase(); applyFilter(); });
  var sg = $('.dash-segment'); if (sg) sg.addEventListener('click', function (e) { var b = e.target.closest('button[data-filter]'); if (b) setFilter(b.dataset.filter); });
  $('#adm-logout').addEventListener('click', function () {
    var real = $('#admin-logout');
    if (real && !real.hidden) real.click(); else location.href = '/';
  });

  var list = $('#requests-list');
  new MutationObserver(render).observe(list, { childList: true, subtree: true });
  render(); go('overview');
})();
