/* Innovate — comportements du site (aucune dépendance). */
(function () {
  'use strict';
  var base = document.body.getAttribute('data-base') || '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Passage en HTTPS (hors essai local). Vérifié côté navigateur : aucune boucle possible.
  if (location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
    location.replace('https://' + location.host + location.pathname + location.search + location.hash);
    return;
  }

  /* Menu hamburger */
  var drawer = $('.drawer');
  var opener = $('[data-menu-open]');
  function setMenu(open) {
    if (!drawer) return;
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (opener) opener.setAttribute('aria-expanded', String(open));
    if (open) { var b = $('.drawer-head button', drawer); if (b) b.focus(); } else if (opener) opener.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-menu-open]')) setMenu(true);
    else if (e.target.closest('[data-menu-close]')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer && !drawer.hidden) setMenu(false); });

  /* Confirmation avant une action définitive */
  document.addEventListener('submit', function (e) {
    var msg = (e.submitter && e.submitter.getAttribute('data-confirm')) || e.target.getAttribute('data-confirm');
    if (msg && !window.confirm(msg)) { e.preventDefault(); return; }
    // Évite le double envoi.
    var b = e.submitter;
    if (b && b.tagName === 'BUTTON' && !b.hasAttribute('data-keep')) setTimeout(function () { if (!e.defaultPrevented) b.disabled = true; }, 0);
  });
  window.addEventListener('pageshow', function () { $$('button[disabled]:not([data-keep])').forEach(function (b) { b.disabled = false; }); });
  $$('select[data-autosubmit]').forEach(function (s) { s.addEventListener('change', function () { s.form.submit(); }); });

  /* Copier un texte */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var el = $(b.getAttribute('data-copy'));
      var text = el.value !== undefined ? el.value : el.textContent;
      navigator.clipboard.writeText(text.trim()).then(function () {
        var old = b.textContent; b.textContent = 'Copié'; setTimeout(function () { b.textContent = old; }, 1500);
      });
    });
  });

  /* Sélection de talents (conservée sur cet appareil) */
  var cards = $$('[data-talent]');
  var bar = $('[data-selection]');
  if (bar) {
    var KEY = 'inv.selection';
    var read = function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { return /^[a-f0-9]{16}$/.test(x); }); } catch (e) { return []; } };
    var mem = read();
    var write = function () { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* mémoire seulement */ } };
    var paint = function () {
      cards.forEach(function (c) {
        var on = mem.indexOf(c.getAttribute('data-talent')) >= 0;
        c.classList.toggle('selected', on);
        var b = $('[data-select]', c); if (b) { b.textContent = on ? 'Sélectionné ✓' : 'Sélectionner'; b.setAttribute('aria-pressed', String(on)); }
      });
      bar.hidden = mem.length === 0;
      $('[data-count]', bar).textContent = mem.length + (mem.length > 1 ? ' profils sélectionnés' : ' profil sélectionné');
      $('[data-request]', bar).href = base + 'demande-contact.php?t=' + mem.join(',');
    };
    cards.forEach(function (c) {
      var b = $('[data-select]', c); if (!b) return;
      b.hidden = false;
      b.addEventListener('click', function () {
        var id = c.getAttribute('data-talent'), i = mem.indexOf(id);
        if (i >= 0) mem.splice(i, 1); else if (mem.length < 10) mem.push(id); else window.alert('Vous pouvez sélectionner jusqu’à 10 profils par demande.');
        write(); paint();
      });
    });
    $('[data-clear]', bar).addEventListener('click', function () { mem = []; write(); paint(); });
    paint();
  }
  if ($('[data-selection-sent]')) { try { localStorage.removeItem('inv.selection'); } catch (e) { /* rien */ } }

  /* Analyse du style d'une lettre ou d'un résumé (conseils de rédaction) */
  var editor = $('[data-style-source]');
  if (editor) {
    var out = $('[data-style-result]');
    var CLICHES = ['dynamique et motivé', 'motivé et dynamique', 'force de proposition', 'fort de mon expérience', 'forte de mon expérience', 'passionné par', 'passionnée par', 'je suis convaincu', 'je suis persuadé', 'n’hésitez pas', "n'hésitez pas", 'au sein de votre structure', 'votre prestigieuse', 'relever de nouveaux défis', 'mettre à profit', 'en constante évolution', 'à cet égard', 'par ailleurs', 'en outre', 'de plus,', 'véritable atout', 'esprit d’équipe', "esprit d'équipe", 'rigoureux et organisé', 'je me permets de', 'dans un monde', 'plongé', 'il est important de noter'];
    var analyse = function () {
      var text = editor.value.trim();
      if (!text) { out.innerHTML = ''; return; }
      var low = text.toLowerCase(), tips = [], score = 100;
      var words = text.split(/\s+/).length;
      var found = CLICHES.filter(function (c) { return low.indexOf(c) >= 0; });
      if (found.length) { score -= Math.min(36, found.length * 9); tips.push('Remplacez les formules toutes faites : « ' + found.slice(0, 5).join(' », « ') + ' ».'); }
      var sentences = text.split(/[.!?…]+\s+/).filter(function (s) { return s.split(/\s+/).length > 3; });
      var long = sentences.filter(function (s) { return s.split(/\s+/).length > 32; }).length;
      if (long) { score -= Math.min(18, long * 6); tips.push(long + ' phrase(s) dépassent 32 mots : coupez-les en deux.'); }
      var je = sentences.filter(function (s) { return /^\s*(je|j’|j')/i.test(s); }).length;
      if (sentences.length > 4 && je / sentences.length > 0.55) { score -= 12; tips.push('Beaucoup de phrases commencent par « je » : variez les débuts.'); }
      if (!/\d/.test(text)) { score -= 12; tips.push('Ajoutez au moins un fait mesurable (durée, nombre, résultat) que vous pouvez justifier.'); }
      if ((text.match(/—/g) || []).length > 1) { score -= 6; tips.push('Limitez les longs tirets : utilisez plutôt un point ou une virgule.'); }
      if (words > 330) { score -= 10; tips.push('Texte long (' + words + ' mots) : visez 180 à 300 mots pour une lettre.'); }
      if (/\[[^\]]+\]/.test(text)) { score -= 20; tips.push('Il reste des passages entre crochets à compléter.'); }
      score = Math.max(20, score);
      if (!tips.length) tips.push('Bon équilibre. Relisez à voix haute et gardez uniquement ce que vous diriez vraiment.');
      out.innerHTML = '';
      var head = document.createElement('div'); head.className = 'score';
      var n = document.createElement('b'); n.textContent = score; var l = document.createElement('span'); l.textContent = '/ 100 · ' + words + ' mots'; head.append(n, l);
      var ul = document.createElement('ul'); ul.className = 'tips'; tips.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.append(li); });
      out.append(head, ul);
    };
    var timer; editor.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(analyse, 300); });
    analyse();
  }

  /* Hauteur automatique de l'atelier intégré */
  var frame = $('iframe[data-editor]');
  if (frame) {
    var wrapEl = frame.closest('[data-frame-wrap]');
    var shown = function () { if (wrapEl) wrapEl.classList.add('loaded'); };
    frame.addEventListener('load', shown);
    setTimeout(shown, 6000);
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || e.source !== frame.contentWindow || !e.data || e.data.type !== 'innovate:editor-height') return;
      shown();
      if (window.matchMedia && window.matchMedia('(min-width:921px)').matches) return; /* ordinateur : hauteur fixe, défilement à l'intérieur */
      var h = Math.min(Math.max(Number(e.data.height) || 0, 600), 20000);
      if (Math.abs(h - frame.offsetHeight) > 40) frame.style.height = h + 'px';
    });
  }

  /* Application installable.
     Certains hébergeurs gratuits (InfinityFree) servent une page de vérification quand le navigateur demande le manifeste
     sans cookie. La page le lit donc elle-même, puis le remet au navigateur avec des adresses complètes. */
  if (window.fetch && window.Blob && window.URL) {
    var root = new URL(base || './', location.href);
    var full = function (u) { return new URL(u, root).href; };
    fetch(full('manifest.webmanifest'), { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (m) {
      m.id = full(m.id || m.start_url); m.start_url = full(m.start_url); m.scope = full(m.scope || './');
      (m.icons || []).forEach(function (i) { i.src = full(i.src); });
      (m.shortcuts || []).forEach(function (s) { s.url = full(s.url); });
      var link = document.createElement('link');
      link.rel = 'manifest';
      link.href = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: 'application/manifest+json' }));
      document.head.appendChild(link);
    }).catch(function () {});
  }
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register(base + 'sw.js').catch(function () {}); });
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $$('[data-install]').forEach(function (b) { b.hidden = false; }); });
  $$('[data-install]').forEach(function (b) { b.addEventListener('click', function () { if (deferred) { deferred.prompt(); deferred = null; b.hidden = true; } }); });
})();
