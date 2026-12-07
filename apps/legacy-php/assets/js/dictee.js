/* Dictée vocale de la page « Mes lettres » (formule Premium).
   Utilise la reconnaissance vocale du navigateur (Web Speech API). Rien n'est enregistré ni envoyé tant que
   la personne ne clique pas sur « Écrire 3 propositions » : seul le texte affiché part alors vers Innovate. */
(function () {
  'use strict';
  // Le texte du formulaire d'en-tête suit la lettre en cours de modification dans l'autre formulaire.
  var letterArea = document.getElementById('letter');
  Array.prototype.forEach.call(document.querySelectorAll('form'), function (f) {
    var hid = f.querySelector('input[type=hidden][name=letter]');
    if (hid && letterArea && !f.contains(letterArea)) f.addEventListener('submit', function () { hid.value = letterArea.value; });
  });

  var root = document.querySelector('[data-dictee]');
  if (!root) return;
  var btn = root.querySelector('[data-dictee-start]'); if (!btn) return;       // pas Premium : rien à brancher
  var area = root.querySelector('textarea'), label = root.querySelector('[data-dictee-label]'), status = root.querySelector('[data-dictee-status]');
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    btn.disabled = true;
    status.textContent = 'La dictée n’est pas disponible sur ce navigateur (essayez Chrome ou Edge). Vous pouvez écrire ou coller vos idées dans le cadre ci-dessous.';
    return;
  }
  var rec = null, wantRun = false, base = '', finalText = '', restarts = 0;
  var messages = {
    'not-allowed': 'Le micro est refusé. Autorisez-le dans la barre d’adresse du navigateur, puis recommencez.',
    'service-not-allowed': 'Le micro est refusé. Autorisez-le dans la barre d’adresse du navigateur, puis recommencez.',
    'audio-capture': 'Aucun micro détecté sur cet appareil.',
    'network': 'La reconnaissance vocale a besoin d’internet. Vérifiez votre connexion.',
    'language-not-supported': 'Le français n’est pas pris en charge par la dictée de ce navigateur.'
  };
  function ui(on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    label.textContent = on ? 'Arrêter' : (area.value.trim() ? 'Continuer à parler' : 'Commencer à parler');
  }
  function begin() {
    rec = new SR(); rec.lang = 'fr-FR'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
    base = area.value.replace(/\s+$/, ''); base = base ? base + ' ' : ''; finalText = '';
    rec.onresult = function (ev) {
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var r = ev.results[i];
        if (r.isFinal) finalText += r[0].transcript.replace(/^\s+/, '') + ' '; else interim += r[0].transcript;
      }
      area.value = base + finalText + interim;
    };
    rec.onerror = function (ev) {
      if (ev.error === 'no-speech' || ev.error === 'aborted') return;      // silence : on laisse la reconnaissance se relancer
      wantRun = false; status.textContent = messages[ev.error] || 'La dictée s’est arrêtée (' + ev.error + '). Vous pouvez recommencer ou écrire.';
    };
    rec.onend = function () {
      if (wantRun && restarts < 30) { restarts++; setTimeout(function () { if (wantRun) { try { begin(); } catch (e) { wantRun = false; ui(false); } } }, 250); return; }
      wantRun = false; ui(false);
      if (!status.textContent || /parlez/i.test(status.textContent)) status.textContent = area.value.trim() ? 'Dictée arrêtée. Relisez et corrigez le texte si besoin.' : '';
    };
    rec.start();
  }
  btn.addEventListener('click', function () {
    if (wantRun) { wantRun = false; try { rec.stop(); } catch (e) { /* déjà arrêté */ } return; }
    status.textContent = 'Parlez maintenant…'; wantRun = true; restarts = 0; ui(true);
    try { begin(); } catch (e) { wantRun = false; ui(false); status.textContent = 'Impossible de démarrer le micro.'; }
  });
  area.addEventListener('input', function () { if (!wantRun) ui(false); });
  ui(false);
})();
