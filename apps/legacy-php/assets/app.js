'use strict';
/* ===== 00-data.js ===== */
/* Liste reprise de l’ancienne version : [valeur, « Pays — adjectif »]. */
const NATIONALITIES = [["Afghane","Afghanistan — Afghane"],["Sud-africaine","Afrique du Sud — Sud-africaine"],["Albanaise","Albanie — Albanaise"],["Algérienne","Algérie — Algérienne"],["Allemande","Allemagne — Allemande"],["Andorrane","Andorre — Andorrane"],["Angolaise","Angola — Angolaise"],["Antiguaise-et-barbudienne","Antigua-et-Barbuda — Antiguaise-et-barbudienne"],["Saoudienne","Arabie saoudite — Saoudienne"],["Argentine","Argentine — Argentine"],["Arménienne","Arménie — Arménienne"],["Australienne","Australie — Australienne"],["Autrichienne","Autriche — Autrichienne"],["Azerbaïdjanaise","Azerbaïdjan — Azerbaïdjanaise"],["Bahamienne","Bahamas — Bahamienne"],["Bahreïnienne","Bahreïn — Bahreïnienne"],["Bangladaise","Bangladesh — Bangladaise"],["Barbadienne","Barbade — Barbadienne"],["Belge","Belgique — Belge"],["Bélizienne","Belize — Bélizienne"],["Béninoise","Bénin — Béninoise"],["Bhoutanaise","Bhoutan — Bhoutanaise"],["Biélorusse","Biélorussie — Biélorusse"],["Birmane","Birmanie (Myanmar) — Birmane"],["Bolivienne","Bolivie — Bolivienne"],["Bosnienne-Herzégovinienne","Bosnie-Herzégovine — Bosnienne-Herzégovinienne"],["Botswanaise","Botswana — Botswanaise"],["Brésilienne","Brésil — Brésilienne"],["Brunéienne","Brunei — Brunéienne"],["Bulgare","Bulgarie — Bulgare"],["Burkinabè","Burkina Faso — Burkinabè"],["Burundaise","Burundi — Burundaise"],["Cambodgienne","Cambodge — Cambodgienne"],["Camerounaise","Cameroun — Camerounaise"],["Canadienne","Canada — Canadienne"],["Cap-verdienne","Cap-Vert — Cap-verdienne"],["Chilienne","Chili — Chilienne"],["Chinoise","Chine — Chinoise"],["Chypriote","Chypre — Chypriote"],["Colombienne","Colombie — Colombienne"],["Comorienne","Comores — Comorienne"],["Congolaise","Congo (République du) — Congolaise"],["Nord-coréenne","Corée du Nord — Nord-coréenne"],["Sud-coréenne","Corée du Sud — Sud-coréenne"],["Costaricienne","Costa Rica — Costaricienne"],["Ivoirienne","Côte d’Ivoire — Ivoirienne"],["Croate","Croatie — Croate"],["Cubaine","Cuba — Cubaine"],["Danoise","Danemark — Danoise"],["Djiboutienne","Djibouti — Djiboutienne"],["Dominiquaise","Dominique — Dominiquaise"],["Égyptienne","Égypte — Égyptienne"],["Émirienne","Émirats arabes unis — Émirienne"],["Équatorienne","Équateur — Équatorienne"],["Érythréenne","Érythrée — Érythréenne"],["Espagnole","Espagne — Espagnole"],["Estonienne","Estonie — Estonienne"],["Swazie","Eswatini — Swazie"],["Américaine","États-Unis — Américaine"],["Éthiopienne","Éthiopie — Éthiopienne"],["Fidjienne","Fidji — Fidjienne"],["Finlandaise","Finlande — Finlandaise"],["Française","France — Française"],["Gabonaise","Gabon — Gabonaise"],["Gambienne","Gambie — Gambienne"],["Géorgienne","Géorgie — Géorgienne"],["Ghanéenne","Ghana — Ghanéenne"],["Grecque","Grèce — Grecque"],["Grenadienne","Grenade — Grenadienne"],["Guatémaltèque","Guatemala — Guatémaltèque"],["Guinéenne","Guinée — Guinéenne"],["Bissau-guinéenne","Guinée-Bissau — Bissau-guinéenne"],["Équatoguinéenne","Guinée équatoriale — Équatoguinéenne"],["Guyanienne","Guyana — Guyanienne"],["Haïtienne","Haïti — Haïtienne"],["Hondurienne","Honduras — Hondurienne"],["Hongroise","Hongrie — Hongroise"],["Marshallienne","Îles Marshall — Marshallienne"],["Salomonaise","Îles Salomon — Salomonaise"],["Indienne","Inde — Indienne"],["Indonésienne","Indonésie — Indonésienne"],["Irakienne","Irak — Irakienne"],["Iranienne","Iran — Iranienne"],["Irlandaise","Irlande — Irlandaise"],["Islandaise","Islande — Islandaise"],["Israélienne","Israël — Israélienne"],["Italienne","Italie — Italienne"],["Jamaïcaine","Jamaïque — Jamaïcaine"],["Japonaise","Japon — Japonaise"],["Jordanienne","Jordanie — Jordanienne"],["Kazakhstanaise","Kazakhstan — Kazakhstanaise"],["Kényane","Kenya — Kényane"],["Kirghize","Kirghizistan — Kirghize"],["Kiribatienne","Kiribati — Kiribatienne"],["Koweïtienne","Koweït — Koweïtienne"],["Laotienne","Laos — Laotienne"],["Lésothienne","Lesotho — Lésothienne"],["Lettone","Lettonie — Lettone"],["Libanaise","Liban — Libanaise"],["Libérienne","Liberia — Libérienne"],["Libyenne","Libye — Libyenne"],["Liechtensteinoise","Liechtenstein — Liechtensteinoise"],["Lituanienne","Lituanie — Lituanienne"],["Luxembourgeoise","Luxembourg — Luxembourgeoise"],["Macédonienne","Macédoine du Nord — Macédonienne"],["Malgache","Madagascar — Malgache"],["Malaisienne","Malaisie — Malaisienne"],["Malawienne","Malawi — Malawienne"],["Maldivienne","Maldives — Maldivienne"],["Malienne","Mali — Malienne"],["Maltaise","Malte — Maltaise"],["Marocaine","Maroc — Marocaine"],["Mauricienne","Maurice — Mauricienne"],["Mauritanienne","Mauritanie — Mauritanienne"],["Mexicaine","Mexique — Mexicaine"],["Micronésienne","Micronésie — Micronésienne"],["Moldave","Moldavie — Moldave"],["Monégasque","Monaco — Monégasque"],["Mongole","Mongolie — Mongole"],["Monténégrine","Monténégro — Monténégrine"],["Mozambicaine","Mozambique — Mozambicaine"],["Namibienne","Namibie — Namibienne"],["Nauruane","Nauru — Nauruane"],["Népalaise","Népal — Népalaise"],["Nicaraguayenne","Nicaragua — Nicaraguayenne"],["Nigérienne","Niger — Nigérienne"],["Nigériane","Nigeria — Nigériane"],["Norvégienne","Norvège — Norvégienne"],["Néo-zélandaise","Nouvelle-Zélande — Néo-zélandaise"],["Omanaise","Oman — Omanaise"],["Ougandaise","Ouganda — Ougandaise"],["Ouzbèke","Ouzbékistan — Ouzbèke"],["Pakistanaise","Pakistan — Pakistanaise"],["Palaosienne","Palaos — Palaosienne"],["Palestinienne","Palestine — Palestinienne"],["Panaméenne","Panama — Panaméenne"],["Papouasienne","Papouasie-Nouvelle-Guinée — Papouasienne"],["Paraguayenne","Paraguay — Paraguayenne"],["Néerlandaise","Pays-Bas — Néerlandaise"],["Péruvienne","Pérou — Péruvienne"],["Philippine","Philippines — Philippine"],["Polonaise","Pologne — Polonaise"],["Portugaise","Portugal — Portugaise"],["Qatarienne","Qatar — Qatarienne"],["Centrafricaine","République centrafricaine — Centrafricaine"],["Congolaise","République démocratique du Congo — Congolaise"],["Dominicaine","République dominicaine — Dominicaine"],["Roumaine","Roumanie — Roumaine"],["Britannique","Royaume-Uni — Britannique"],["Russe","Russie — Russe"],["Rwandaise","Rwanda — Rwandaise"],["Christophienne","Saint-Christophe-et-Niévès — Christophienne"],["Lucienne","Sainte-Lucie — Lucienne"],["Saint-marinaise","Saint-Marin — Saint-marinaise"],["Vincentaise","Saint-Vincent-et-les-Grenadines — Vincentaise"],["Salvadorienne","Salvador — Salvadorienne"],["Samoane","Samoa — Samoane"],["Santoméenne","Sao Tomé-et-Principe — Santoméenne"],["Sénégalaise","Sénégal — Sénégalaise"],["Serbe","Serbie — Serbe"],["Seychelloise","Seychelles — Seychelloise"],["Sierra-léonaise","Sierra Leone — Sierra-léonaise"],["Singapourienne","Singapour — Singapourienne"],["Slovaque","Slovaquie — Slovaque"],["Slovène","Slovénie — Slovène"],["Somalienne","Somalie — Somalienne"],["Soudanaise","Soudan — Soudanaise"],["Sud-soudanaise","Soudan du Sud — Sud-soudanaise"],["Sri-lankaise","Sri Lanka — Sri-lankaise"],["Suédoise","Suède — Suédoise"],["Suisse","Suisse — Suisse"],["Surinamaise","Suriname — Surinamaise"],["Syrienne","Syrie — Syrienne"],["Tadjike","Tadjikistan — Tadjike"],["Taïwanaise","Taïwan — Taïwanaise"],["Tanzanienne","Tanzanie — Tanzanienne"],["Tchadienne","Tchad — Tchadienne"],["Tchèque","Tchéquie — Tchèque"],["Thaïlandaise","Thaïlande — Thaïlandaise"],["Timoraise","Timor oriental — Timoraise"],["Togolaise","Togo — Togolaise"],["Tongienne","Tonga — Tongienne"],["Trinidadienne-et-tobagonienne","Trinité-et-Tobago — Trinidadienne-et-tobagonienne"],["Tunisienne","Tunisie — Tunisienne"],["Turkmène","Turkménistan — Turkmène"],["Turque","Turquie — Turque"],["Tuvaluane","Tuvalu — Tuvaluane"],["Ukrainienne","Ukraine — Ukrainienne"],["Uruguayenne","Uruguay — Uruguayenne"],["Vanuatuane","Vanuatu — Vanuatuane"],["Vaticane","Vatican — Vaticane"],["Vénézuélienne","Venezuela — Vénézuélienne"],["Vietnamienne","Viêt Nam — Vietnamienne"],["Yéménite","Yémen — Yéménite"],["Zambienne","Zambie — Zambienne"],["Zimbabwéenne","Zimbabwe — Zimbabwéenne"],["Autre","Autre"]];

/* ===== 00-features.js ===== */
/* Les modules présents dans le MVP sont activés : candidatures, studio et analyse locale du CV. */
const FEATURES = { applications: true, studio: true, assistant: true };

/* ===== 01-core.js ===== */
'use strict';
/* Innovate — noyau : langue, DOM, stockage, migration v1, navigation, composants. */
const IN = (window.IN = { lang: 'fr', views: {} });

/* ---------- Langue : chaque texte est écrit en paire, aucune traduction oubliée ---------- */
function L(fr, en) { return IN.lang === 'en' && en != null ? en : fr; }

/* ---------- DOM : construction sans innerHTML pour les données utilisateur (pas de XSS) ---------- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  const late = [];
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) { if (k === 'checked') late.push([k, false]); continue; }
    if (k === 'class') el.className = v;
    else if (k === 'value' || k === 'checked') late.push([k, v]);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k.startsWith('data-') || k.startsWith('aria-') || k === 'role' || k === 'for' || k === 'list') el.setAttribute(k, v === true ? 'true' : v);
    else if (k in el) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, kids);
  for (const [k, v] of late) el[k] = v;
  return el;
}
function append(el, kids) {
  for (const kid of [kids].flat(Infinity)) {
    if (kid == null || kid === false || kid === '') continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
function replace(el, ...kids) { el.textContent = ''; return append(el, kids); }

const ICONS = {
  home: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10', cv: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7', briefcase: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18',
  palette: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.4.3-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.010M10 7.500h.010M14.500 7.500h.010',
  check: 'M4 12.500l5 5L20 6.500', search: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21',
  wand: 'M4 20 15 9M14 4v3M12.500 5.500h3M19 9v4M17 11h4', folder: 'M3 6h7l2 2.500h9V19H3z',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 20c.800-3.600 3.800-5.500 7.500-5.500s6.700 1.900 7.500 5.500',
  settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', more: 'M5 12h.010M12 12h.010M19 12h.010',
  plus: 'M12 5v14M5 12h14', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  download: 'M12 4v11M7 11l5 5 5-5M5 20h14', upload: 'M12 16V5M7 9l5-5 5 5M5 20h14', copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  share: 'M12 15V4M8 8l4-4 4 4M6 12H5v8h14v-8h-1', up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6', alert: 'M12 4 2.500 20h19zM12 10v5M12 18h.010',
  close: 'M6 6l12 12M18 6 6 18', calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'
};
function icon(name) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICONS[name] || ICONS.more); s.append(p); return s;
}

/* ---------- Utilitaires ---------- */
const uid = (p = 'id') => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = (o) => JSON.parse(JSON.stringify(o));
const str = (v) => String(v == null ? '' : v).trim();
const deburr = (s) => str(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str(s));
function debounce(fn, ms) { let t; const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; return d; }
function isoToday(offset = 0) { const d = new Date(); d.setDate(d.getDate() + offset); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function formatDate(iso, lang = IN.lang, short = false) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(str(iso)); if (!m) return str(iso);
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  let out = d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: short ? 'short' : 'long', year: 'numeric' });
  if (lang !== 'en') out = out.replace(/^1 /, '1er ');
  return out;
}
const slug = (s) => str(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'Innovate';
/* ---------- Droits du compte : Gratuit, Essentiel, Premium ----------
   Les nombres viennent du compte (serveur). Sans compte connecté, ce sont ceux de la formule Gratuit. */
const FREE_TEMPLATES = ['executive', 'beige', 'ats'];
const Plan = {
  FREE: { cvMax: 1, lettersPerMonth: 1, templates: 0, trialTemplates: false, watermark: true, word: false, formats: ['pdf'], studio: false, assistant: false, dictation: false, history: 5, exportsPerWeek: null, zipBackup: false },
  user() { return typeof Account !== 'undefined' && Account.user ? Account.user : null; },
  ent() { const u = this.user(); return (u && u.entitlements) || this.FREE; },
  rank() { const u = this.user(); return u && Number.isInteger(u.tierRank) ? u.tierRank : 0; },
  nameOf(r) { return [L('Gratuit', 'Free'), 'Essentiel', 'Premium'][r] || 'Premium'; },
  plans() { try { window.top.location.href = 'app/abonnement.php'; } catch (e) { location.href = 'app/abonnement.php'; } },
  /* Fenêtre « cette fonction fait partie de… » avec un lien vers les formules. */
  upsell(title, text, need) {
    modal(title, (body, foot, close) => {
      append(body, [h('p', {}, text), h('p', { class: 'muted' }, L('Vos documents ne sont jamais supprimés : changer de formule ne fait rien perdre.', 'Your documents are never deleted: changing plan loses nothing.'))]);
      append(foot, [btn(L('Plus tard', 'Later'), () => close()), btn(L('Voir les formules', 'View plans'), () => { close(); this.plans(); }, 'primary')]);
    });
    return false;
  },
  need(rank) { return rank >= 2 ? 'Premium' : 'Essentiel'; },
  /* Formats de téléchargement ouverts par la formule : pdf, docx, txt, html, png. */
  hasFormat(f) { const a = this.ent().formats; return Array.isArray(a) ? a.includes(f) : f === 'pdf'; },
  /* Formule à la semaine : un plafond de téléchargements, remis à zéro à chaque nouveau paiement (la date de fin change). */
  planKey() { const u = this.user(); return String((u && u.planEndsAt) || 0); },
  exportsLeft() { const m = this.ent().exportsPerWeek; if (m == null) return null; const x = S().usage.exports; return Math.max(0, m - (x && x.key === this.planKey() ? x.n : 0)); },
  useExport() {
    const m = this.ent().exportsPerWeek; if (m == null) return true;
    const u = S().usage; if (!u.exports || u.exports.key !== this.planKey()) u.exports = { key: this.planKey(), n: 0 };
    if (u.exports.n >= m) {
      this.upsell(L('Vos téléchargements de la semaine sont utilisés', 'This week’s downloads are used'), L(`La formule à la semaine permet ${m} téléchargements. Avec la formule au mois ou à l’année, ils sont illimités. Vos documents restent enregistrés et modifiables.`, `The weekly plan allows ${m} downloads. Monthly and yearly plans are unlimited. Your documents stay saved and editable.`));
      return false;
    }
    u.exports.n++; Store.touch(); return true;
  },
  /* Le nombre de CV enregistrés (hors copies de sécurité automatiques). */
  cvCount() { return S().documents.filter((d) => d.type === 'cv' && !d.auto).length; },
  cvRoom() { const m = this.ent().cvMax; return m == null || this.cvCount() < m; },
  /* Lettres écrites ce mois-ci : une lettre = une entreprise + un poste. */
  lettersUsed() { const u = S().usage; return u.month === isoToday().slice(0, 7) ? u.letters.length : 0; },
  lettersLeft() { const m = this.ent().lettersPerMonth; return m == null ? null : Math.max(0, m - this.lettersUsed()); },
  useLetter(l) {
    const m = this.ent().lettersPerMonth; if (m == null) return true;
    const u = S().usage, month = isoToday().slice(0, 7); if (u.month !== month) { u.month = month; u.letters = []; }
    const key = deburr(l.company) + '|' + deburr(l.job);
    if (u.letters.includes(key)) return true;
    if (u.letters.length >= m) {
      this.upsell(L('Vos lettres du mois sont écrites', 'This month’s letters are used'), L(`Votre formule permet ${m} lettre${m > 1 ? 's' : ''} de motivation par mois (une lettre = une entreprise et un poste). Les lettres illimitées font partie de la formule Essentiel. Vous pouvez toujours modifier et télécharger les lettres déjà écrites ce mois-ci.`, `The Free plan allows ${m} cover letters per month. Unlimited letters are part of Essentiel.`), 1);
      return false;
    }
    u.letters.push(key); Store.touch(); return true;
  }
};
function documentDownloadAllowed() {
  if (typeof Account === 'undefined' || !Account.user) {
    modal(L('Créez un compte pour télécharger', 'Create an account to download'), (body, foot, close) => {
      append(body, h('p', {}, L('Le téléchargement du PDF est réservé aux comptes Innovate. Créer un compte est gratuit : connectez-vous ou inscrivez-vous.', 'Downloading is reserved for Innovate accounts. Creating one is free: sign in or register.')));
      append(foot, [btn(L('Plus tard', 'Later'), () => close()), btn(L('Se connecter', 'Sign in'), () => { close(); go('compte', 'connexion'); }), btn(L('Créer un compte', 'Create account'), () => { close(); go('compte', 'inscription'); }, 'primary')]);
    });
    return false;
  }
  return true;
}
/* Word : réservé aux formules payantes. Renvoie vrai si le fichier peut être produit. */
function wordAllowed(filename) {
  if (!/\.docx$/i.test(String(filename || '')) || Plan.ent().word) return true;
  return Plan.upsell(L('Le téléchargement Word fait partie d’Essentiel', 'Word download is part of Essentiel'), L('Avec votre formule actuelle, vous téléchargez vos documents en PDF. Le format Word, pour continuer à les modifier ailleurs, est inclus dans Essentiel et Premium.', 'With the Free plan you download PDF. Word is included in Essentiel and Premium.'), 1);
}
function download(blob, filename) {
  const protectedExt = /\.(pdf|docx|png|jpe?g|svg|zip|pptx|xlsx)$/i.test(String(filename || ''));
  const exempt = /^(Innovate_sauvegarde|Innovate_code_de_recuperation)/i.test(String(filename || ''));
  if (protectedExt && !exempt && (!documentDownloadAllowed() || !wordAllowed(filename))) return false;
  const counted = !exempt && (protectedExt || (/^(CV|Lettre)_/i.test(String(filename || '')) && /\.(txt|html)$/i.test(String(filename || ''))));
  if (counted && !Plan.useExport()) return false;
  const url = URL.createObjectURL(blob);
  const a = h('a', { href: url, download: filename }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  return true;
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* repli ci-dessous */ }
  const t = h('textarea', { value: text, style: 'position:fixed;opacity:0' }); (document.querySelector('dialog[open]') || document.body).append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok;
}

/* ---------- Stockage ---------- */
const STORE_KEY = 'innovate.v2';
function defaultState() {
  return {
    schema: 2, rev: 0, createdAt: new Date().toISOString(),
    profile: { fullName: '', jobTitle: '', email: '', phone: '', address: '', nationality: '', birthDate: '', license: '', availability: '', salary: '', linkedin: '', website: '', references: '', summary: '', photoId: '',
      experiences: [], educations: [], skills: [], languages: [], certifications: [], interests: [] },
    cv: { template: 'executive', accent: '', pages: 'auto', lang: 'fr', showPhone: true, showBirth: false, showAge: false, showLevels: false, showPhoto: true, nameCaps: false },
    letter: { senderName: '', senderContact: '', company: '', job: '', recipient: '', role: '', city: '', date: isoToday(), type: 'emploi', tone: 'classique', why: '', strengths: '', offer: '', lang: 'fr', body: '', bodyEdited: false, template: 'classique', subject: '', signature: '', ref: '', attachments: '' },
    applications: [], posts: [], documents: [], activity: [],
    usage: { month: '', letters: [] },
    assistant: { text: '', offer: '', answers: {}, job: '' },
    studio: { drafts: [], current: {} },
    assets: {},
    settings: { lang: 'fr', theme: 'auto', palette: 'violet', textSize: 'normal', welcomed: false, lastBackupAt: '' }
  };
}
/* Complète un état partiel (ancienne sauvegarde, import) sans écraser les valeurs présentes. */
function hydrate(raw) {
  const base = defaultState();
  const out = Object.assign(base, raw || {});
  const d = defaultState();
  for (const k of ['profile', 'cv', 'letter', 'assistant', 'studio', 'settings']) out[k] = Object.assign(d[k], raw && raw[k]);
  for (const k of ['experiences', 'educations', 'skills', 'languages', 'certifications', 'interests']) if (!Array.isArray(out.profile[k])) out.profile[k] = [];
  for (const k of ['applications', 'posts', 'documents', 'activity']) if (!Array.isArray(out[k])) out[k] = [];
  if (!Array.isArray(out.studio.drafts)) out.studio.drafts = [];
  if (!out.assets || typeof out.assets !== 'object') out.assets = {};
  if (!out.usage || typeof out.usage !== 'object') out.usage = { month: '', letters: [] };
  if (!Array.isArray(out.usage.letters)) out.usage.letters = [];
  return out;
}
const Store = {
  key: STORE_KEY, state: defaultState(), dirty: false, timer: 0, status: 'saved', savedAt: '', conflict: false, listeners: new Set(), baseRev: 0,
  load() {
    let raw = null;
    try { raw = localStorage.getItem(this.key); } catch (e) { this.setStatus('unavailable'); return { fresh: true }; }
    if (!raw) return { fresh: true };
    try { this.state = hydrate(JSON.parse(raw)); this.baseRev = this.state.rev; return { fresh: false }; }
    catch (e) {
      /* Données illisibles : on les met de côté au lieu de les écraser. */
      const key = this.key + '.corrompu.' + Date.now();
      try { localStorage.setItem(key, raw); } catch (_) { this.conflict = true; }
      return { fresh: true, corrupted: key };
    }
  },
  touch() { this.dirty = true; this.setStatus('saving'); clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 350); },
  storedRev() { try { const r = localStorage.getItem(this.key); return r ? JSON.parse(r).rev || 0 : 0; } catch (e) { return 0; } },
  flush(force) {
    clearTimeout(this.timer);
    if (!this.dirty && !force) return true;
    if (!force && this.storedRev() > this.baseRev) { this.conflict = true; this.setStatus('conflict'); return false; }
    try {
      this.gcAssets();
      this.state.rev = Math.max(this.state.rev, this.storedRev()) + 1;
      localStorage.setItem(this.key, JSON.stringify(this.state));
      this.baseRev = this.state.rev; this.dirty = false; this.conflict = false;
      this.savedAt = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      this.setStatus('saved'); return true;
    } catch (e) { this.setStatus('error'); return false; }
  },
  reload() { this.dirty = false; this.conflict = false; clearTimeout(this.timer); this.load(); this.setStatus('saved'); },
  setStatus(s) { this.status = s; this.listeners.forEach((f) => f(s)); },
  log(label) { this.state.activity.unshift({ id: uid('a'), at: new Date().toISOString(), label }); this.state.activity.length = Math.min(this.state.activity.length, 60); this.touch(); },
  addAsset(src, w, h_) {
    let hash = 2166136261; for (let i = 0; i < src.length; i += 7) hash = Math.imul(hash ^ src.charCodeAt(i), 16777619);
    const id = 'img_' + (hash >>> 0).toString(36) + '_' + src.length.toString(36);
    this.state.assets[id] = { src, w, h: h_ }; return id;
  },
  asset(id) { return (id && this.state.assets[id]) || null; },
  /* Supprime les images qui ne sont plus référencées nulle part. */
  gcAssets() {
    const { assets, ...rest } = this.state; const used = JSON.stringify(rest);
    for (const id of Object.keys(assets)) if (!used.includes(id)) delete assets[id];
  },
  bytes() { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += (k.length + (localStorage.getItem(k) || '').length) * 2; } } catch (e) { return 0; } return n; }
};
const S = () => Store.state;

/* ---------- Images ---------- */
function readImage(file, maxSide = 900) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) return reject(new Error(L('Choisissez un fichier image (JPG, PNG ou WebP).', 'Choose an image file (JPG, PNG or WebP).')));
    if (file.size > 12 * 1024 * 1024) return reject(new Error(L('Image trop lourde : 12 Mo maximum.', 'Image too large: 12 MB maximum.')));
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      const k = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * k)), hh = Math.max(1, Math.round(img.naturalHeight * k));
      const c = document.createElement('canvas'); c.width = w; c.height = hh; const g = c.getContext('2d');
      const png = file.type === 'image/png' && maxSide <= 900;
      if (!png) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, hh); }
      g.drawImage(img, 0, 0, w, hh); URL.revokeObjectURL(url);
      let src = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85);
      if (src.length > 700000) src = c.toDataURL('image/jpeg', 0.78);
      resolve({ src, w, h: hh });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(L('Ce format d’image n’est pas lisible par ce navigateur.', 'This browser cannot read that image format.'))); };
    img.src = url;
  });
}

/* ---------- Reprise des données de l’ancienne version (lecture seule : rien n’est effacé) ---------- */
const V1 = {
  read(k) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } },
  profile(d) {
    if (!d) return null;
    const p = defaultState().profile;
    for (const k of ['fullName', 'jobTitle', 'email', 'phone', 'address', 'nationality', 'birthDate', 'license', 'summary']) p[k] = str(d[k]);
    p.experiences = (d.experiences || []).filter(Boolean).map((e) => ({ id: uid('x'), title: str(e.title), company: str(e.company), location: '', start: str(e.start), end: str(e.end), current: false, description: str(e.description) }));
    p.educations = (d.educations || []).filter(Boolean).map((e) => ({ id: uid('e'), degree: str(e.degree), school: str(e.school), period: str(e.period), description: '' }));
    p.skills = (d.skills || []).filter(Boolean).map((s) => ({ id: uid('s'), name: str(s.name || s), level: +s.level || 60 }));
    p.languages = (d.languages || []).filter(Boolean).map((l) => ({ id: uid('l'), name: str(l.name || l), level: str(l.level) || 'Courant' }));
    p.interests = (d.interests || []).map(str).filter(Boolean);
    p.photoData = d.photoDataUrl || '';
    return p;
  },
  hasContent(p) { return !!p && !!(p.fullName || p.email || p.phone || p.summary || p.experiences.length || p.educations.length || p.skills.length); },
  scan() {
    let profile = this.profile(this.read('innovate_data'));
    if (!this.hasContent(profile)) {
      const s = this.read('innovate_settings_v6');
      const fallback = this.read('inv_cv_clone') || (this.read('innovate_cv_copies') || [])[0] ||
        (s && s.profile ? { fullName: s.profile.name, email: s.profile.email, phone: s.profile.phone, jobTitle: s.profile.job } : null);
      profile = this.profile(fallback);
    }
    const found = {
      profile: this.hasContent(profile) ? profile : null,
      copies: (this.read('innovate_cv_copies') || []).filter(Boolean),
      posts: (this.read('innovate_candidate_posts_v46') || []).filter(Boolean),
      ai: this.read('innovate_ai_cv_v46'),
      posters: (this.read('innovate_poster_drafts_v1') || []).filter(Boolean)
    };
    found.any = !!(found.profile || found.copies.length || found.posts.length || (found.ai && found.ai.text) || found.posters.length);
    return found;
  },
  apply(found, pick) {
    const st = S(); const done = [];
    const withPhoto = (p) => { if (p.photoData) p.photoId = Store.addAsset(p.photoData, 600, 600); delete p.photoData; return p; };
    if (pick.profile && found.profile) {
      const incoming = withPhoto(clone(found.profile));
      for (const [k, v] of Object.entries(incoming)) {
        const empty = Array.isArray(st.profile[k]) ? !st.profile[k].length : !st.profile[k];
        if (empty) st.profile[k] = v;
      }
      const old = this.read('innovate_data');
      if (old && CV_TEMPLATES[old.template] && st.cv.template === 'executive') st.cv.template = old.template;
      done.push(L('profil', 'profile'));
    }
    if (pick.copies) {
      for (const c of found.copies) {
        const p = withPhoto(this.profile(c));
        st.documents.push({ id: uid('d'), type: 'cv', name: str(c.name) || 'CV (ancienne copie)', createdAt: c.duplicatedAt || new Date().toISOString(), data: { profile: p, cv: Object.assign({}, st.cv, { template: c.template || 'executive' }) } });
      }
      if (found.copies.length) done.push(L('copies de CV', 'CV copies'));
    }
    if (pick.posts) {
      const map = { contacted: 'sent', interview: 'interview', closed: 'closed' };
      for (const o of found.posts) {
        if (st.posts.some((x) => x.legacyId === o.id)) continue;
        st.posts.push({ id: uid('p'), legacyId: o.id, type: o.type === 'request' ? 'request' : 'offer', title: str(o.title), company: str(o.company), location: str(o.location), contract: str(o.contract), salary: str(o.salary), email: str(o.email), phone: str(o.contact), description: str(o.description), skills: str(o.skills), closing: '', status: 'draft', createdAt: o.createdAt || new Date().toISOString() });
        if (map[o.status]) st.applications.push({ id: uid('c'), company: str(o.company), position: str(o.title), location: str(o.location), status: map[o.status], link: '', contact: str(o.email || o.contact), appliedAt: '', followUp: '', notes: '', offer: str(o.description), docIds: [], history: [{ at: new Date().toISOString(), status: map[o.status] }], createdAt: new Date().toISOString() });
      }
      if (found.posts.length) done.push(L('annonces', 'listings'));
    }
    if (pick.ai && found.ai && found.ai.text && !st.assistant.text) { st.assistant.text = found.ai.text; done.push(L('texte de l’assistant', 'assistant text')); }
    if (pick.posters) {
      for (const d of found.posters) {
        const f = d.fields || {};
        st.studio.drafts.push({ id: uid('st'), name: str(d.name) || 'Affiche', updatedAt: d.createdAt || new Date().toISOString(), data: { kind: 'poster', fields: { brand: str(f.posterBrand), title: str(f.posterTitle), subtitle: str(f.posterSub), date: str(f.posterDate), place: str(f.posterPlace), price: str(f.posterPrice), cta: str(f.posterCta), phone: str(f.posterPhone) }, photoId: d.photo ? Store.addAsset(d.photo, 1200, 1200) : '' } });
      }
      if (found.posters.length) done.push(L('brouillons du Studio', 'Studio drafts'));
    }
    const brand = (() => { try { return localStorage.getItem('inv_brand'); } catch (e) { return ''; } })();
    if (brand && typeof PALETTES !== 'undefined' && PALETTES[brand]) st.settings.palette = brand;
    Store.touch(); if (done.length) Store.log(L('Reprise de l’ancienne version : ', 'Imported from previous version: ') + done.join(', '));
    return done;
  }
};

/* ---------- Composants ---------- */
function toast(message, opts = {}) {
  let zone = document.getElementById('toasts');
  const host = document.querySelector('dialog[open]') || document.body;
  if (!zone) zone = h('div', { id: 'toasts', 'aria-live': 'polite', role: 'status' });
  if (zone.parentNode !== host) host.append(zone);
  const t = h('div', { class: 'toast ' + (opts.type || '') }, h('span', {}, message),
    opts.action && h('button', { type: 'button', class: 'toast-action', onclick: () => { opts.onAction(); t.remove(); } }, opts.action));
  zone.append(t); while (zone.children.length > 3) zone.firstChild.remove();
  setTimeout(() => t.remove(), opts.action ? 8000 : opts.type === 'error' ? 7000 : 3500);
}
const fail = (e) => toast((e && e.message) || String(e), { type: 'error' });

function modal(title, build, opts = {}) {
  return new Promise((resolve) => {
    let result;
    const dlg = h('dialog', { class: 'modal' + (opts.wide ? ' wide' : ''), 'aria-label': title });
    const close = (v) => { result = v; dlg.close(); };
    const body = h('div', { class: 'modal-body' }), foot = h('div', { class: 'modal-foot' });
    dlg.append(h('div', { class: 'modal-head' }, h('h2', {}, title), !opts.locked && h('button', { type: 'button', class: 'btn icon ghost', 'aria-label': L('Fermer', 'Close'), onclick: () => close() }, icon('close'))), body, foot);
    if (opts.locked) dlg.addEventListener('cancel', (e) => e.preventDefault());
    build(body, foot, close);
    dlg.addEventListener('close', () => { const z = document.getElementById('toasts'); if (z && dlg.contains(z)) document.body.append(z); dlg.remove(); resolve(result); });
    document.body.append(dlg); dlg.showModal();
  });
}
function confirmDialog({ title, message, items, confirm, danger }) {
  return modal(title, (body, foot, close) => {
    append(body, [h('p', {}, message), items && h('ul', { class: 'bul' }, items.map((i) => h('li', {}, i)))]);
    append(foot, [h('button', { type: 'button', class: 'btn', onclick: () => close(false) }, L('Annuler', 'Cancel')),
      h('button', { type: 'button', class: 'btn ' + (danger ? 'danger' : 'primary'), onclick: () => close(true) }, confirm || L('Confirmer', 'Confirm'))]);
  });
}
const btn = (label, onclick, cls = '', ic) => h('button', { type: 'button', class: 'btn ' + cls, onclick }, ic && icon(ic), label);

/* Champ lié à un objet de l’état : enregistre à chaque frappe. */
function field(label, obj, key, opts = {}) {
  const onInput = (e) => {
    obj[key] = opts.type === 'checkbox' ? e.target.checked : e.target.value;
    Store.touch(); if (opts.onChange) opts.onChange(obj[key], e.target);
  };
  if (opts.type === 'checkbox') return h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: !!obj[key], onchange: onInput }), h('span', {}, label));
  let input;
  if (opts.options) input = h('select', { value: obj[key] == null ? '' : String(obj[key]), onchange: onInput }, opts.options.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h('option', { value: v }, t); }));
  else if (opts.rows) input = h('textarea', { rows: opts.rows, value: obj[key] || '', placeholder: opts.placeholder || '', oninput: onInput });
  else input = h('input', { type: opts.type || 'text', value: obj[key] || '', placeholder: opts.placeholder || '', oninput: onInput, autocomplete: opts.autocomplete || 'off', list: opts.list, inputMode: opts.inputMode || '' });
  if (opts.disabled) input.disabled = true;
  return h('label', { class: 'field' + (opts.wide ? ' wide' : '') }, h('span', { class: 'lab' }, label, opts.required && h('em', {}, ' *')), input, opts.hint && h('small', {}, opts.hint));
}
function segmented(options, current, onPick, label) {
  const wrap = h('div', { class: 'seg', role: 'group', 'aria-label': label || '' });
  const draw = (cur) => replace(wrap, options.map(([v, t, count]) => h('button', { type: 'button', class: v === cur ? 'on' : '', 'aria-pressed': v === cur ? 'true' : 'false', onclick: () => { draw(v); onPick(v); } }, t, count != null && h('b', {}, count))));
  draw(current); return wrap;
}
function pageHead(title, sub, ...actions) {
  return h('header', { class: 'page-head' }, h('div', {}, h('h1', {}, title), sub && h('p', {}, sub)), actions.length ? h('div', { class: 'row' }, actions) : null);
}
function emptyState(title, text, ...actions) { return h('div', { class: 'empty' }, h('h2', { class: 'sub' }, title), h('p', {}, text), h('div', { class: 'row center' }, actions)); }

/* ---------- Navigation (le bouton Retour du téléphone fonctionne) ---------- */
function go(view, param) { const hash = '#/' + view + (param ? '/' + param : ''); if (location.hash === hash) render(); else location.hash = hash; }
function currentRoute() { const [, view = 'accueil', param = ''] = (location.hash || '').split('/'); return { view: IN.views[view] ? view : 'accueil', param }; }
function render(keepScroll) {
  const { view, param } = currentRoute();
  const main = document.getElementById('main'); const y = window.scrollY;
  Store.listeners.forEach((f) => { if (f.viewScoped) Store.listeners.delete(f); });
  replace(main); main.dataset.view = view; delete main.dataset.mode;
  IN.views[view](main, param);
  document.querySelectorAll('[data-nav]').forEach((n) => { const on = n.dataset.nav === view || (n.dataset.nav === 'plus' && !boot.tabs().includes(view)); n.classList.toggle('on', on); if (on) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); });
  window.scrollTo(0, keepScroll === true ? y : 0);
}

/* ===== 02-engine.js ===== */
/* Moteur de document : une seule mise en page, rendue en aperçu (SVG), PDF vectoriel et image PNG.
   L’aperçu et le fichier exporté sont donc identiques par construction. */
const FONT_KEYS = { sans: { 400: 'sans400', 700: 'sans700' }, serif: { 400: 'serif400', 700: 'serif700' } };
/* Seules des couleurs hexadécimales et des images intégrées peuvent entrer dans un document. */
const safeColor = (c, fallback = '#000000') => (/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c) ? c : fallback);
const safeSrc = (s) => typeof s === 'string' && /^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(s);
const Engine = {
  meter: null, cache: new Map(), fontCss: '', seq: 0,
  init() {
    this.fontCss = Object.entries(window.INV_FONTS).map(([k, data]) => `@font-face{font-family:'inv-${k.replace(/\d+/, '')}';font-weight:${k.replace(/\D+/, '')};font-style:normal;src:url(data:font/ttf;base64,${data}) format('truetype')}`).join('');
    document.head.append(h('style', {}, this.fontCss));
    this.meter = this.newPdf('a4');
  },
  newPdf(format, orientation) {
    const pdf = new window.jspdf.jsPDF({ unit: 'pt', format, orientation: orientation || 'portrait', compress: true });
    for (const [k, data] of Object.entries(window.INV_FONTS)) { pdf.addFileToVFS(k + '.ttf', data); pdf.addFont(k + '.ttf', k, 'normal'); }
    return pdf;
  },
  /* Retire ce que les polices intégrées ne savent pas imprimer (émojis, etc.). */
  clean(s) {
    return String(s == null ? '' : s).normalize('NFC').replace(/\r\n?/g, '\n').replace(/\t/g, ' ').replace(/ /g, ' ')
      .replace(/[^\n -~ -ɏɐ-ʯ̀-ͯḀ-ỿ‐-‧‰-›₠-⃀™←-↓−]/g, '');
  },
  hasUnprintable(s) { return this.clean(s).replace(/\s/g, '').length < String(s || '').normalize('NFC').replace(/\s/g, '').length; },
  width(s, st) {
    const key = FONT_KEYS[st.f || 'sans'][st.wt || 400];
    const k = key + '\u0001' + s; let u = this.cache.get(k);
    if (u == null) { this.meter.setFont(key, 'normal'); u = this.meter.getStringUnitWidth(s); if (this.cache.size > 20000) this.cache.clear(); this.cache.set(k, u); }
    return u * st.size + (st.ls || 0) * Math.max(0, [...s].length - 1);
  },
  wrap(text, st, maxW) {
    const out = [];
    for (const para of this.clean(text).split('\n')) {
      const words = para.split(' ').filter(Boolean); let line = '';
      if (!words.length) { out.push(''); continue; }
      for (let word of words) {
        const test = line ? line + ' ' + word : word;
        if (this.width(test, st) <= maxW) { line = test; continue; }
        if (line) { out.push(line); line = ''; }
        while (this.width(word, st) > maxW && word.length > 1) {
          let n = word.length - 1; while (n > 1 && this.width(word.slice(0, n), st) > maxW) n--;
          out.push(word.slice(0, n)); word = word.slice(n);
        }
        line = word;
      }
      if (line) out.push(line);
    }
    return out;
  },
  /* Réduit la taille jusqu’à tenir dans une largeur et un nombre de lignes. */
  fit(text, st, maxW, maxLines, minSize) {
    let size = st.size;
    for (;;) {
      const s = Object.assign({}, st, { size }); const lines = this.wrap(text, s, maxW);
      const broken = this.clean(text).split(/\s+/).some((w) => this.width(w, s) > maxW);
      if ((lines.length <= maxLines && !broken) || size <= minSize) return { st: s, lines: lines.slice(0, Math.max(maxLines, 1) + (size <= minSize ? 2 : 0)) };
      size = Math.max(minSize, size * 0.94);
    }
  },

  doc(w = 595.28, hgt = 841.89, onPage) {
    return {
      w, h: hgt, pages: [], onPage,
      page(i) { while (this.pages.length <= i) { const ops = []; this.pages.push(ops); if (this.onPage) this.onPage(ops, this.pages.length - 1); } return this.pages[i]; }
    };
  },
  /* Ajoute une ligne de texte ; x est le point d’ancrage selon align. */
  text(ops, s, x, y, st, align) {
    s = this.clean(s).replace(/\n/g, ' '); if (!s) return 0;
    const w = this.width(s, st);
    if (align === 'center') x -= w / 2; else if (align === 'right') x -= w;
    ops.push({ t: 'text', s, x, y, w, f: st.f || 'sans', wt: st.wt || 400, size: st.size, c: st.c || '#111111', ls: st.ls || 0, op: st.op, link: st.link });
    return w;
  },

  svg(doc, index = 0, { embed, label } = {}) {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const n = (v) => Math.round(v * 100) / 100; const uidn = ++this.seq;
    let defs = '', body = '', c = 0;
    const paint = (o) => `${o.fill ? `fill="${safeColor(o.fill)}"` : 'fill="none"'}${o.stroke ? ` stroke="${safeColor(o.stroke)}" stroke-width="${n(o.sw || 1)}"` : ''}${o.op != null ? ` opacity="${n(o.op)}"` : ''}`;
    for (const o of doc.pages[index] || []) {
      if (o.t === 'rect') body += `<rect x="${n(o.x)}" y="${n(o.y)}" width="${n(Math.max(0, o.w))}" height="${n(Math.max(0, o.h))}" rx="${n(o.r || 0)}" ${paint(o)}/>`;
      else if (o.t === 'circle') body += `<circle cx="${n(o.cx)}" cy="${n(o.cy)}" r="${n(o.r)}" ${paint(o)}/>`;
      else if (o.t === 'poly') body += `<polygon points="${o.pts.map((p) => n(p[0]) + ',' + n(p[1])).join(' ')}" ${paint(o)}/>`;
      else if (o.t === 'line') body += `<line x1="${n(o.x1)}" y1="${n(o.y1)}" x2="${n(o.x2)}" y2="${n(o.y2)}" stroke="${safeColor(o.stroke)}" stroke-width="${n(o.sw || 1)}"${o.op != null ? ` opacity="${n(o.op)}"` : ''}/>`;
      else if (o.t === 'grad') { const id = `g${uidn}_${++c}`; defs += `<linearGradient id="${id}" x1="0" y1="0" x2="${o.horizontal ? 1 : 0}" y2="${o.horizontal ? 0 : 1}"><stop offset="0" stop-color="${safeColor(o.c1)}" stop-opacity="${o.a1 == null ? 1 : o.a1}"/><stop offset="1" stop-color="${safeColor(o.c2)}" stop-opacity="${o.a2 == null ? 1 : o.a2}"/></linearGradient>`; body += `<rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.w)}" height="${n(o.h)}" fill="url(#${id})"/>`; }
      else if (o.t === 'text') body += `<text x="${n(o.x)}" y="${n(o.y)}" font-family="inv-${o.f}" font-weight="${o.wt}" font-size="${n(o.size)}" fill="${safeColor(o.c)}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''} textLength="${n(o.w + (o.ls || 0))}" lengthAdjust="spacingAndGlyphs" style="white-space:pre;font-kerning:none;font-variant-ligatures:none">${esc(o.s)}</text>`;
      else if (o.t === 'img' && safeSrc(o.src)) {
        const id = `c${uidn}_${++c}`;
        const shape = o.circle ? `<circle cx="${n(o.x + o.w / 2)}" cy="${n(o.y + o.h / 2)}" r="${n(Math.min(o.w, o.h) / 2)}"/>` : `<rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.w)}" height="${n(o.h)}" rx="${n(o.r || 0)}"/>`;
        defs += `<clipPath id="${id}">${shape}</clipPath>`;
        body += `<image href="${o.src}" x="${n(o.x)}" y="${n(o.y)}" width="${n(o.w)}" height="${n(o.h)}" preserveAspectRatio="xMidYMid ${o.contain ? 'meet' : 'slice'}" clip-path="url(#${id})"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(doc.w)} ${n(doc.h)}" width="${n(doc.w)}" height="${n(doc.h)}" role="img" aria-label="${esc(label || 'Aperçu')}">${embed ? `<style>${this.fontCss}</style>` : ''}<defs>${defs}</defs>${body}</svg>`;
  },
  /* Aperçu dans la page : le SVG est construit à partir de texte échappé uniquement. */
  preview(container, doc) {
    replace(container, doc.pages.map((_, i) => {
      const sheet = h('figure', { class: 'sheet' });
      sheet.innerHTML = this.svg(doc, i, { label: L('Page ', 'Page ') + (i + 1) });
      if (doc.pages.length > 1) sheet.append(h('figcaption', {}, `${L('Page', 'Page')} ${i + 1} / ${doc.pages.length}`));
      return sheet;
    }));
  },

  pdf(doc, { format, title, noMark } = {}) {
    const size = format || [doc.w, doc.h]; const k = format ? format[0] / doc.w : 1;
    const pdf = this.newPdf(size, size[0] > size[1] ? 'landscape' : 'portrait');
    if (title) pdf.setProperties({ title: this.clean(title), creator: 'Innovate' });
    const alpha = (a) => pdf.setGState(new pdf.GState({ opacity: a, 'stroke-opacity': a }));
    const rect = (x, y, w, hgt, r, mode) => { if (r) pdf.roundedRect(x, y, w, hgt, Math.min(r, w / 2), Math.min(r, hgt / 2), mode); else pdf.rect(x, y, w, hgt, mode); };
    const hex = (c) => { let x = safeColor(c).slice(1); if (x.length === 3) x = x.replace(/./g, '$&$&'); const v = parseInt(x, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
    doc.pages.forEach((ops, i) => {
      if (i) pdf.addPage(size, size[0] > size[1] ? 'landscape' : 'portrait');
      for (const o of ops) {
        const s = k;
        if (o.op != null) { pdf.saveGraphicsState(); alpha(o.op); }
        const mode = () => (o.fill && o.stroke ? 'FD' : o.stroke ? 'S' : 'F');
        if (o.fill) pdf.setFillColor(safeColor(o.fill));
        if (o.stroke) { pdf.setDrawColor(safeColor(o.stroke)); pdf.setLineWidth((o.sw || 1) * s); }
        if (o.t === 'rect') { if (o.w > 0 && o.h > 0) rect(o.x * s, o.y * s, o.w * s, o.h * s, (o.r || 0) * s, mode()); }
        else if (o.t === 'circle') pdf.circle(o.cx * s, o.cy * s, o.r * s, mode());
        else if (o.t === 'poly') { const p = o.pts.map(([x, y]) => [x * s, y * s]); pdf.lines(p.slice(1).map((q, j) => [q[0] - p[j][0], q[1] - p[j][1]]), p[0][0], p[0][1], [1, 1], mode(), true); }
        else if (o.t === 'line') pdf.line(o.x1 * s, o.y1 * s, o.x2 * s, o.y2 * s);
        else if (o.t === 'grad') {
          const a = hex(o.c1), b = hex(o.c2), a1 = o.a1 == null ? 1 : o.a1, a2 = o.a2 == null ? 1 : o.a2, steps = 90;
          for (let j = 0; j < steps; j++) {
            const t = j / (steps - 1); pdf.saveGraphicsState(); alpha(a1 + (a2 - a1) * t);
            pdf.setFillColor(...a.map((v, q) => Math.round(v + (b[q] - v) * t)));
            const seam = a1 === 1 && a2 === 1 ? 0.6 : 0;
            if (o.horizontal) pdf.rect((o.x + (o.w * j) / steps) * s, o.y * s, (o.w / steps + (j < steps - 1 ? seam : 0)) * s, o.h * s, 'F');
            else pdf.rect(o.x * s, (o.y + (o.h * j) / steps) * s, o.w * s, (o.h / steps + (j < steps - 1 ? seam : 0)) * s, 'F');
            pdf.restoreGraphicsState();
          }
        } else if (o.t === 'text') {
          pdf.setFont(FONT_KEYS[o.f][o.wt], 'normal'); pdf.setFontSize(o.size * s); pdf.setTextColor(safeColor(o.c));
          pdf.text(o.s, o.x * s, o.y * s, { charSpace: (o.ls || 0) * s });
          if (o.link) pdf.link(o.x * s, (o.y - o.size) * s, o.w * s, o.size * 1.25 * s, { url: o.link });
        } else if (o.t === 'img' && safeSrc(o.src)) {
          pdf.saveGraphicsState();
          if (o.circle) pdf.circle((o.x + o.w / 2) * s, (o.y + o.h / 2) * s, (Math.min(o.w, o.h) / 2) * s, null); else rect(o.x * s, o.y * s, o.w * s, o.h * s, (o.r || 0) * s, null);
          pdf.clip(); pdf.discardPath();
          const iw = o.iw || o.w, ih = o.ih || o.h; const r = (o.contain ? Math.min : Math.max)(o.w / iw, o.h / ih);
          const dw = iw * r, dh = ih * r; const type = /^data:image\/png/.test(o.src) ? 'PNG' : /^data:image\/webp/.test(o.src) ? 'WEBP' : 'JPEG';
          pdf.addImage(o.src, type, (o.x + (o.w - dw) / 2) * s, (o.y + (o.h - dh) / 2) * s, dw * s, dh * s, undefined, 'FAST');
          pdf.restoreGraphicsState();
        }
        if (o.op != null) pdf.restoreGraphicsState();
      }
    });
    if (Plan.ent().watermark && !noMark) {
      const n = pdf.getNumberOfPages(); const mark = 'Créé avec Innovate · innovate.kesug.com';
      for (let i = 1; i <= n; i++) {
        pdf.setPage(i); const w = pdf.internal.pageSize.getWidth(), hgt = pdf.internal.pageSize.getHeight();
        pdf.saveGraphicsState(); pdf.setGState(new pdf.GState({ opacity: 0.55 })); pdf.setFont(FONT_KEYS.sans[400], 'normal'); pdf.setFontSize(7); pdf.setTextColor('#8a90a6');
        pdf.text(mark, w / 2, hgt - 12, { align: 'center' }); pdf.restoreGraphicsState();
      }
    }
    return pdf;
  },
  pdfBlob(doc, opts) { return this.pdf(doc, opts).output('blob'); },
  async png(doc, scale = 2, index = 0) {
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(this.svg(doc, index, { embed: true }));
    const img = new Image();
    await new Promise((ok, ko) => { img.onload = ok; img.onerror = () => ko(new Error(L('Impossible de créer l’image.', 'Could not create the image.'))); img.src = url; });
    /* Deux passes : certains navigateurs décodent les polices intégrées après le premier chargement. */
    await new Promise((ok) => setTimeout(ok, 120));
    const c = document.createElement('canvas'); c.width = Math.round(doc.w * scale); c.height = Math.round(doc.h * scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return new Promise((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error('PNG'))), 'image/png'));
  }
};

/* Partage natif (WhatsApp, courriel…) quand le téléphone le permet, sinon téléchargement. */
async function shareFile(blob, filename, title) {
  if (!documentDownloadAllowed() || !wordAllowed(filename)) return false;
  const file = new File([blob], filename, { type: blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  download(blob, filename); toast(L('Partage direct indisponible ici : le fichier a été téléchargé.', 'Direct sharing is unavailable here: the file was downloaded.')); return true;
}

/* ===== 03-cvdoc.js ===== */
/* Mise en page du CV : 20 modèles, pagination réelle, rien n’est jamais coupé. */
const A4 = { w: 595.28, h: 841.89 };
const CV_TEMPLATES = {
  executive: { fr: 'Professionnel', en: 'Professional', layout: 'sidebar', side: '#14213d', sideInk: '#ffffff', sideAccent: '#e2c36b', accent: '#14213d', font: 'sans', head: 'rule' },
  beige: { fr: 'Étudiant', en: 'Student', layout: 'sidebar', side: '#efe8de', sideInk: '#29231d', sideAccent: '#7a5c3e', accent: '#7a5c3e', font: 'sans', head: 'bar' },
  swiss: { fr: 'Moderne', en: 'Modern', layout: 'band', band: '#0b6e99', accent: '#0b6e99', font: 'sans', head: 'bar' },
  headerNavy: { fr: 'Élégant', en: 'Elegant', layout: 'band', band: '#101a35', accent: '#294a8f', font: 'serif', head: 'rule' },
  luxe: { fr: 'Premium', en: 'Premium', layout: 'band', band: '#221b29', accent: '#8a6a1f', font: 'serif', head: 'rule' },
  violet: { fr: 'Créatif', en: 'Creative', layout: 'band', band: '#5b2fc4', accent: '#8b1d6a', font: 'sans', head: 'pill' },
  slate: { fr: 'Corporate', en: 'Corporate', layout: 'split', accent: '#34475e', panel: '#f1f4f8', font: 'sans', head: 'rule' },
  canadien: { fr: 'Canadien', en: 'Canadian', layout: 'single', accent: '#9b1c1c', font: 'sans', head: 'rule', centered: true, noPhoto: true },
  ats: { fr: 'ATS (sobre)', en: 'ATS (plain)', layout: 'single', accent: '#111111', font: 'sans', head: 'plain', noPhoto: true, plain: true },
  photoLeft: { fr: 'International', en: 'International', layout: 'single', accent: '#0f6b62', font: 'sans', head: 'bar', topBar: true },
  minimal: { fr: 'Minimaliste', en: 'Minimal', layout: 'single', accent: '#33384a', font: 'serif', head: 'rule' },
  /* Modèles réservés à la formule Premium (les 9 derniers). */
  emerald: { fr: 'Émeraude', en: 'Emerald', layout: 'sidebar', side: '#0f3d33', sideInk: '#ffffff', sideAccent: '#7ee2b8', accent: '#0f6b4f', font: 'sans', head: 'bar', premium: true },
  rose: { fr: 'Rose poudré', en: 'Blush', layout: 'sidebar', side: '#f6e3e8', sideInk: '#3b1f2b', sideAccent: '#b83a5e', accent: '#b83a5e', font: 'sans', head: 'bar', premium: true },
  gold: { fr: 'Or et nuit', en: 'Gold and night', layout: 'sidebar', side: '#1f1a2e', sideInk: '#f5efe0', sideAccent: '#e8c27a', accent: '#8a6a1f', font: 'serif', head: 'rule', premium: true },
  ocean: { fr: 'Océan', en: 'Ocean', layout: 'band', band: '#0a3d62', accent: '#0a3d62', font: 'sans', head: 'bar', premium: true },
  sunset: { fr: 'Soleil couchant', en: 'Sunset', layout: 'band', band: '#c2410c', accent: '#c2410c', font: 'sans', head: 'pill', premium: true },
  royal: { fr: 'Royal', en: 'Royal', layout: 'band', band: '#1e1b4b', accent: '#4338ca', font: 'serif', head: 'rule', premium: true },
  sage: { fr: 'Sauge', en: 'Sage', layout: 'split', accent: '#2f6b3f', panel: '#edf4ee', font: 'serif', head: 'bar', premium: true },
  nordic: { fr: 'Nordique', en: 'Nordic', layout: 'single', accent: '#0e7490', font: 'sans', head: 'rule', centered: true, noPhoto: true, premium: true },
  coral: { fr: 'Corail', en: 'Coral', layout: 'single', accent: '#e11d48', font: 'sans', head: 'pill', topBar: true, premium: true }
};
/* Gratuit : 3 modèles. Essai : 6. Essentiel : 11. Premium : les 20. */
const tplTier = (k) => { const t = CV_TEMPLATES[k]; return !t ? 0 : t.premium ? 2 : FREE_TEMPLATES.includes(k) ? 0 : 1; };
/* L'essai de 7 jours ouvre 3 modèles de plus que Gratuit (les trois premiers du niveau Essentiel), pas davantage. */
const TRIAL_TEMPLATES = Object.keys(CV_TEMPLATES).filter((k) => !CV_TEMPLATES[k].premium && !FREE_TEMPLATES.includes(k)).slice(0, 3);
const tplLocked = (k) => { const e = Plan.ent(); return CV_TEMPLATES[k] ? tplTier(k) > e.templates && !(e.trialTemplates && TRIAL_TEMPLATES.includes(k)) : false; };
const SKILL_LEVELS = [[25, 'Notions', 'Basic'], [50, 'Intermédiaire', 'Intermediate'], [75, 'Avancé', 'Advanced'], [100, 'Expert', 'Expert']];
const LANG_LEVELS = [['Natif', 'Native'], ['Courant', 'Fluent'], ['Bon niveau', 'Good command'], ['Intermédiaire', 'Intermediate'], ['Notions', 'Basic']];
const levelBucket = (n) => SKILL_LEVELS.reduce((best, l) => (Math.abs(l[0] - n) < Math.abs(best[0] - n) ? l : best), SKILL_LEVELS[0]);

function cvLabels(lang) {
  const en = lang === 'en';
  return en
    ? { profile: 'Profile', exp: 'Work experience', edu: 'Education', skills: 'Skills', langs: 'Languages', interests: 'Interests', certs: 'Certifications', contact: 'Contact', refs: 'References', present: 'Present', birth: 'Born', age: 'years old', nat: 'Nationality', license: 'Licence', avail: 'Availability', salary: 'Expected salary', phone: 'Phone', email: 'Email', address: 'Address', web: 'Website', yourName: 'Your name' }
    : { profile: 'Profil', exp: 'Expérience professionnelle', edu: 'Formation', skills: 'Compétences', langs: 'Langues', interests: 'Centres d’intérêt', certs: 'Certifications', contact: 'Contact', refs: 'Références', present: 'Aujourd’hui', birth: 'Date de naissance', age: 'ans', nat: 'Nationalité', license: 'Permis', avail: 'Disponibilité', salary: 'Prétentions', phone: 'Téléphone', email: 'E-mail', address: 'Adresse', web: 'Site web', yourName: 'Votre nom' };
}
function ageFrom(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); if (!m) return 0;
  const n = new Date(); let a = n.getFullYear() - +m[1];
  if (n.getMonth() + 1 < +m[2] || (n.getMonth() + 1 === +m[2] && n.getDate() < +m[3])) a--;
  return a > 0 && a < 110 ? a : 0;
}
/* Données nettoyées et filtrées selon les choix de confidentialité. */
function cvData(p, cv, assets) {
  const lab = cvLabels(cv.lang); const has = (v) => !!str(v);
  const items = [];
  const add = (label, value, link) => { if (has(value)) items.push({ label, value: str(value), link }); };
  if (cv.showPhone) add(lab.phone, p.phone, has(p.phone) ? 'tel:' + str(p.phone).replace(/[^\d+]/g, '') : '');
  add(lab.email, p.email, isEmail(p.email) ? 'mailto:' + str(p.email) : '');
  add(lab.address, p.address);
  const url = (u) => (has(u) ? (/^https?:\/\//i.test(u) ? str(u) : 'https://' + str(u)) : '');
  add('LinkedIn', p.linkedin, url(p.linkedin)); add(lab.web, p.website, url(p.website));
  add(lab.nat, p.nationality);
  if (cv.showBirth && p.birthDate) add(lab.birth, formatDate(p.birthDate, cv.lang) + (cv.showAge && ageFrom(p.birthDate) ? ` (${ageFrom(p.birthDate)} ${lab.age})` : ''));
  else if (cv.showAge && ageFrom(p.birthDate)) add(lab.birth, `${ageFrom(p.birthDate)} ${lab.age}`);
  add(lab.license, p.license); add(lab.avail, p.availability); add(lab.salary, p.salary);
  const photo = cv.showPhoto ? (assets || S().assets)[p.photoId] : null;
  const langName = (v) => { const f = LANG_LEVELS.find((x) => x[0] === v); return f && cv.lang === 'en' ? f[1] : str(v); };
  return {
    lab, items, photo,
    name: cv.nameCaps ? str(p.fullName).toLocaleUpperCase('fr') : str(p.fullName),
    job: str(p.jobTitle), summary: str(p.summary), refs: str(p.references),
    exps: p.experiences.filter((e) => has(e.title) || has(e.company) || has(e.description)).map((e) => ({ title: str(e.title), sub: [e.company, e.location].map(str).filter(Boolean).join(', '), date: dateRange(e, lab), lines: bulletLines(e.description) })),
    edus: p.educations.filter((e) => has(e.degree) || has(e.school)).map((e) => ({ title: str(e.degree) || str(e.school), sub: has(e.degree) ? [e.school, e.location].map(str).filter(Boolean).join(', ') : '', date: str(e.period), lines: bulletLines(e.description) })),
    certs: p.certifications.filter((c) => has(c.name)).map((c) => ({ title: str(c.name), sub: str(c.issuer), date: str(c.year), lines: [] })),
    skills: p.skills.filter((s) => has(s.name)).map((s) => ({ name: str(s.name), level: s.level, levelName: levelBucket(s.level)[cv.lang === 'en' ? 2 : 1] })),
    langs: p.languages.filter((l) => has(l.name)).map((l) => ({ name: str(l.name), level: langName(l.level) })),
    interests: p.interests.map(str).filter(Boolean)
  };
}
function dateRange(e, lab) {
  const a = str(e.start), b = e.current ? lab.present : str(e.end);
  return a && b && a !== b ? `${a} – ${b}` : a || b;
}
const bulletLines = (t) => str(t).split(/\n+/).map((l) => l.replace(/^\s*[-•*▪●–]\s*/, '').trim()).filter(Boolean);

/* Colonne de texte qui passe automatiquement à la page suivante. */
class Flow {
  constructor(doc, o) { Object.assign(this, { doc, page: 0, nextTop: o.top }, o); this.y = o.y == null ? o.top : o.y; this.fresh = true; }
  ops() { return this.doc.page(this.page); }
  ensure(need) {
    if (this.y + need <= this.bottom || this.fresh) return false;
    this.page++; this.doc.page(this.page); this.y = this.nextTop; this.fresh = true; return true;
  }
  gap(v) { if (!this.fresh) this.y += v; }
  lines(lines, st, o = {}) {
    const lh = st.size * (o.lh || 1.38); const x = this.x + (o.indent || 0); const w = this.w - (o.indent || 0);
    lines.forEach((line, i) => {
      this.ensure(lh);
      const ax = o.align === 'center' ? x + w / 2 : o.align === 'right' ? x + w : x;
      /* La puce est un vrai caractère : un logiciel qui relit le PDF reconnaît la liste. */
      if (o.bullet && i === 0) Engine.text(this.ops(), '•', x - 8.2, this.y + st.size * 0.86, { f: 'sans', size: st.size, wt: 700, c: o.bullet });
      Engine.text(this.ops(), line, ax, this.y + st.size * 0.86, Object.assign({}, st, o.link ? { link: o.link } : null), o.align);
      this.y += lh; this.fresh = false;
    });
  }
  text(text, st, o = {}) { if (str(text)) this.lines(Engine.wrap(text, st, this.w - (o.indent || 0)), st, o); }
}

function buildCV(data, tpl, s) {
  const T = tpl; const W = A4.w, H = A4.h; const f = T.font;
  const ink = '#1c2030', soft = '#555c70';
  const st = (size, wt = 400, c = ink, extra) => Object.assign({ f, size: size * s, wt, c }, extra);
  const body = st(9.4), bodySoft = st(9.4, 400, soft);

  function heading(fl, label, o = {}) {
    const accent = o.accent || T.accent; const size = (o.size || 10.6) * s;
    const style = T.head === 'plain' || T.head === 'rule' ? { f, size: size * 0.92, wt: 700, c: accent, ls: 0.9 * s } : { f, size, wt: 700, c: accent };
    const up = T.head === 'plain' || T.head === 'rule';
    const lines = Engine.wrap(up ? label.toLocaleUpperCase('fr') : label, style, fl.w - 12);
    fl.gap(11 * s); fl.ensure(size * 1.4 * lines.length + 9 * s + (o.keep || 28 * s));
    if (T.head === 'bar') { fl.ops().push({ t: 'rect', x: fl.x, y: fl.y + 1, w: 3.2 * s, h: size * 1.15, r: 1.5, fill: accent }); fl.lines(lines, style, { indent: 9 * s }); fl.y += 3 * s; }
    else if (T.head === 'pill') {
      const w = Math.min(fl.w, Engine.width(lines[0], style) + 18 * s);
      fl.ops().push({ t: 'rect', x: fl.x, y: fl.y, w, h: size * 1.65, r: size * 0.82, fill: accent });
      fl.y += size * 0.2; fl.lines([lines[0]], Object.assign({}, style, { c: '#ffffff' }), { indent: 9 * s }); fl.y += size * 0.25 + 4 * s;
    } else {
      fl.lines(lines, style, { align: o.align });
      fl.ops().push({ t: 'line', x1: fl.x, y1: fl.y + 1.5 * s, x2: fl.x + fl.w, y2: fl.y + 1.5 * s, stroke: accent, sw: T.head === 'plain' ? 0.9 : 0.7, op: T.head === 'plain' ? 1 : 0.55 });
      fl.y += 7 * s;
    }
  }
  function entry(fl, e, accent = T.accent) {
    const titleSt = st(10.2, 700), subSt = st(9.3, 400, accent === '#111111' ? ink : accent), dateSt = st(8.6, 400, soft);
    const inlineDate = e.date && fl.w > 280 && Engine.width(e.date, dateSt) < fl.w * 0.36;
    const titleLines = Engine.wrap(e.title, titleSt, inlineDate ? fl.w - Engine.width(e.date, dateSt) - 12 : fl.w);
    const keep = titleLines.length * titleSt.size * 1.35 + (e.sub ? subSt.size * 1.35 : 0) + (e.lines.length ? body.size * 2.8 : 0);
    fl.ensure(keep);
    if (inlineDate) Engine.text(fl.ops(), e.date, fl.x + fl.w, fl.y + titleSt.size * 0.86, dateSt, 'right');
    fl.lines(titleLines, titleSt, { lh: 1.35 });
    fl.text(e.sub, subSt, { lh: 1.35 });
    if (e.date && !inlineDate) fl.text(e.date, dateSt, { lh: 1.35 });
    if (e.lines.length) fl.y += 2 * s;
    if (e.lines.length === 1) fl.text(e.lines[0], bodySoft);
    else for (const l of e.lines) fl.text(l, bodySoft, { indent: 10 * s, bullet: accent });
    fl.y += 6 * s;
  }
  function section(fl, label, list, o) { if (!list.length) return; heading(fl, label, o); list.forEach((e) => entry(fl, e, o && o.accent)); }
  function pills(fl, names, o = {}) {
    const ps = st(8.7, 400, o.ink || ink); const hgt = ps.size * 1.85, pad = 7 * s; let x = fl.x; fl.ensure(hgt);
    for (let name of names) {
      if (Engine.width(name, ps) > fl.w - pad * 2) { if (x > fl.x) { x = fl.x; fl.y += hgt + 4 * s; } fl.text(name, ps); continue; }
      const w = Engine.width(name, ps) + pad * 2;
      if (x + w > fl.x + fl.w + 0.1) { x = fl.x; fl.y += hgt + 4 * s; fl.ensure(hgt); }
      fl.ops().push({ t: 'rect', x, y: fl.y, w, h: hgt, r: 3.5, fill: o.fill || '#ffffff', stroke: o.stroke || '#c9cfdc', sw: 0.6 });
      Engine.text(fl.ops(), name, x + pad, fl.y + hgt * 0.66, ps); x += w + 4 * s; fl.fresh = false;
    }
    fl.y += hgt + 3 * s;
  }
  function skillBlock(fl, o = {}) {
    if (!data.skills.length) return;
    heading(fl, data.lab.skills, o);
    const c = o.ink || ink;
    if (data.showLevels) for (const k of data.skills) {
      const nameSt = st(9, 400, c); const lines = Engine.wrap(k.name, nameSt, fl.w - 40 * s); fl.ensure(lines.length * nameSt.size * 1.38 + 2);
      const n = SKILL_LEVELS.findIndex((l) => l[1] === levelBucket(k.level)[1]) + 1;
      for (let i = 0; i < 4; i++) fl.ops().push({ t: 'rect', x: fl.x + fl.w - 34 * s + i * 9 * s, y: fl.y + nameSt.size * 0.35, w: 7 * s, h: 3.6 * s, r: 1.5, fill: i < n ? o.accent || T.accent : c, op: i < n ? 1 : 0.2 });
      const w = fl.w; fl.w = w - 40 * s; fl.lines(lines, nameSt); fl.w = w; fl.y += 1.5 * s;
    }
    else if (o.mode === 'pills') pills(fl, data.skills.map((k) => k.name), o);
    else if (o.mode === 'inline') fl.text(data.skills.map((k) => k.name).join(', '), st(9.4, 400, c));
    else for (const k of data.skills) fl.text(k.name, st(9.2, 400, c), { indent: 9 * s, bullet: o.accent || T.accent });
  }
  function langBlock(fl, o = {}) {
    if (!data.langs.length) return; heading(fl, data.lab.langs, o);
    const c = o.ink || ink;
    if (o.mode === 'inline') fl.text(data.langs.map((l) => (l.level ? `${l.name} (${l.level.toLowerCase()})` : l.name)).join(', '), st(9.4, 400, c));
    else for (const l of data.langs) { fl.text(l.name, st(9.2, 700, c)); fl.text(l.level, st(8.6, 400, c, { op: 0.82 })); fl.y += 2.5 * s; }
  }
  function interestBlock(fl, o = {}) {
    if (!data.interests.length) return; heading(fl, data.lab.interests, o);
    fl.text(data.interests.join(', '), st(9.2, 400, o.ink || ink));
  }
  function summaryBlock(fl, o) { if (!data.summary) return; heading(fl, data.lab.profile, o); fl.text(data.summary, body, { lh: 1.46 }); }
  function refsBlock(fl, o) { if (!data.refs) return; heading(fl, data.lab.refs, o); fl.text(data.refs, body); }
  function mainBlocks(fl, o) { section(fl, data.lab.exp, data.exps, o); section(fl, data.lab.edu, data.edus, o); section(fl, data.lab.certs, data.certs, o); }
  /* Coordonnées réparties sur autant de lignes que nécessaire. */
  function contactRows(maxW, cs) {
    const rows = []; let row = [], w = 0; const gap = 15 * s;
    for (const it of data.items) {
      const iw = Engine.width(Engine.clean(it.value), cs);
      if (row.length && w + gap + iw > maxW) { rows.push(row); row = []; w = 0; }
      row.push(Object.assign({ w: iw }, it)); w += (row.length > 1 ? gap : 0) + iw;
    }
    if (row.length) rows.push(row);
    return rows;
  }
  function drawContact(ops, rows, x, y, maxW, cs, centered) {
    const gap = 15 * s;
    for (const row of rows) {
      const total = row.reduce((n, it) => n + it.w, 0) + gap * (row.length - 1);
      let cx = centered ? x + (maxW - total) / 2 : x;
      row.forEach((it, i) => {
        if (it.w > maxW) { for (const l of Engine.wrap(it.value, cs, maxW)) { Engine.text(ops, l, cx, y + cs.size, cs); y += cs.size * 1.5; } return; }
        Engine.text(ops, it.value, cx, y + cs.size, Object.assign({ link: it.link }, cs)); cx += it.w;
        if (i < row.length - 1) { ops.push({ t: 'circle', cx: cx + gap / 2, cy: y + cs.size * 0.66, r: 1.2, fill: cs.c, op: 0.6 }); cx += gap; }
      });
      y += cs.size * 1.55;
    }
    return y;
  }
  const nameText = data.name || data.lab.yourName;
  const photoOp = (x, y, size, circle = true) => data.photo && { t: 'img', x, y, w: size, h: size, iw: data.photo.w, ih: data.photo.h, src: data.photo.src, circle, r: circle ? 0 : 5 };
  let doc;

  if (T.layout === 'sidebar') {
    const sw = 190;
    doc = Engine.doc(W, H, (ops) => { ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }, { t: 'rect', x: 0, y: 0, w: sw, h: H, fill: T.side }); });
    doc.page(0);
    const side = new Flow(doc, { x: 22, w: sw - 42, top: 34, bottom: H - 30 });
    const so = { ink: T.sideInk, accent: T.sideAccent, size: 10, mode: 'list', fill: T.side, stroke: T.sideAccent };
    if (data.photo) { side.ops().push(photoOp((sw - 100) / 2, side.y, 100)); side.y += 108; side.fresh = false; }
    if (data.items.length) {
      heading(side, data.lab.contact, so);
      for (const it of data.items) { side.ensure(26 * s); side.text(it.label, st(7.8, 700, T.sideAccent)); side.text(it.value, st(8.9, 400, T.sideInk), { link: it.link }); side.y += 4 * s; }
    }
    skillBlock(side, so); langBlock(side, so); interestBlock(side, so);
    const main = new Flow(doc, { x: sw + 28, w: W - sw - 28 - 32, top: 36, bottom: H - 38 });
    main.text(nameText, Object.assign(Engine.fit(nameText, st(25, 700, T.accent === '#7a5c3e' ? '#29231d' : T.accent), W - sw - 60, 2, 15).st), { lh: 1.15 });
    main.y += 3 * s; main.text(data.job, st(12.4, 400, T.accent));
    summaryBlock(main); mainBlocks(main); refsBlock(main);
  } else if (T.layout === 'band') {
    doc = Engine.doc(W, H, (ops, i) => { ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }); if (i) ops.push({ t: 'rect', x: 0, y: 0, w: W, h: 7, fill: T.band }); });
    const ops = doc.page(0);
    const ph = data.photo ? 84 : 0; const tw = W - 72 - (ph ? ph + 20 : 0);
    const name = Engine.fit(nameText, st(27, 700, '#ffffff'), tw, 2, 16);
    const jobSt = st(12.4, 400, '#ffffff'); const jobLines = data.job ? Engine.wrap(data.job, jobSt, tw) : [];
    const cs = st(8.8, 400, '#ffffff'); const rows = contactRows(tw, cs);
    const textH = name.lines.length * name.st.size * 1.18 + jobLines.length * jobSt.size * 1.4 + rows.length * cs.size * 1.55 + 10 * s;
    const bandH = Math.max(textH, ph) + 52 * s;
    ops.push({ t: 'rect', x: 0, y: 0, w: W, h: bandH, fill: T.band });
    let y = (bandH - textH) / 2;
    for (const l of name.lines) { Engine.text(ops, l, 36, y + name.st.size * 0.92, name.st); y += name.st.size * 1.18; }
    for (const l of jobLines) { Engine.text(ops, l, 36, y + jobSt.size, jobSt); y += jobSt.size * 1.4; }
    drawContact(ops, rows, 36, y + 8 * s, tw, cs);
    if (ph) ops.push(photoOp(W - 36 - ph, (bandH - ph) / 2, ph));
    const common = { y: bandH + 8, top: bandH + 8, nextTop: 36, bottom: H - 38 };
    const main = new Flow(doc, Object.assign({ x: 36, w: 338 }, common));
    const aside = new Flow(doc, Object.assign({ x: 398, w: 163 }, common));
    summaryBlock(main); mainBlocks(main); refsBlock(main);
    const ao = { mode: T.head === 'pill' || T.head === 'bar' ? 'pills' : 'list' };
    skillBlock(aside, ao); langBlock(aside, ao); interestBlock(aside, ao);
  } else if (T.layout === 'split') {
    let headerH = 0;
    doc = Engine.doc(W, H, (ops, i) => { ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }); if (i) ops.push({ t: 'rect', x: 392, y: 0, w: W - 392, h: H, fill: T.panel }); });
    const ops = doc.page(0);
    const tw = W - 72 - (data.photo ? 96 : 0);
    const head = new Flow(doc, { x: 36, w: tw, top: 34, bottom: H });
    head.text(nameText, Engine.fit(nameText, st(27, 700, T.accent), tw, 2, 16).st, { lh: 1.15 }); head.y += 2; head.text(data.job, st(12.4, 400, soft));
    headerH = Math.max(head.y + 18 * s, data.photo ? 122 : 0);
    if (data.photo) ops.push(photoOp(W - 36 - 82, (headerH - 82) / 2, 82, false));
    ops.push({ t: 'rect', x: 392, y: headerH, w: W - 392, h: H - headerH, fill: T.panel }, { t: 'rect', x: 0, y: headerH - 2.5, w: W, h: 2.5, fill: T.accent });
    const common = { y: headerH + 6, top: headerH + 6, nextTop: 36, bottom: H - 38 };
    const main = new Flow(doc, Object.assign({ x: 36, w: 332 }, common));
    const aside = new Flow(doc, Object.assign({ x: 410, w: 154 }, common));
    summaryBlock(main); mainBlocks(main); refsBlock(main);
    if (data.items.length) { heading(aside, data.lab.contact); for (const it of data.items) { aside.ensure(26 * s); aside.text(it.label, st(7.8, 700, T.accent)); aside.text(it.value, st(8.9), { link: it.link }); aside.y += 4 * s; } }
    skillBlock(aside, { mode: 'list' }); langBlock(aside); interestBlock(aside);
  } else {
    const M = 48;
    doc = Engine.doc(W, H, (ops) => { ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }); if (T.topBar) ops.push({ t: 'rect', x: 0, y: 0, w: W, h: 9, fill: T.accent }); });
    const ops = doc.page(0);
    const ph = data.photo && !T.noPhoto ? 82 : 0; const tw = W - M * 2 - (ph ? ph + 18 : 0);
    const fl = new Flow(doc, { x: M, w: tw, top: 42, bottom: H - 42 });
    const align = T.centered ? 'center' : undefined;
    const nameSt = Engine.fit(nameText, st(T.plain ? 22 : 26, 700, T.plain ? '#111111' : ink), tw, 2, 15).st;
    fl.text(nameText, nameSt, { align, lh: 1.16 }); fl.y += 2; fl.text(data.job, st(12.2, T.plain ? 700 : 400, T.accent), { align });
    const cs = st(9, 400, soft); const y = drawContact(ops, contactRows(tw, cs), M, fl.y + 6 * s, tw, cs, T.centered);
    fl.y = Math.max(y, ph ? 42 + ph : 0) + 4; fl.fresh = false; fl.w = W - M * 2;
    if (ph) ops.push(photoOp(W - M - ph, 38, ph, false));
    if (T.centered) ops.push({ t: 'rect', x: M, y: fl.y, w: fl.w, h: 2, fill: T.accent });
    summaryBlock(fl); mainBlocks(fl);
    skillBlock(fl, { mode: T.plain || data.skills.length > 18 ? 'inline' : 'pills' });
    langBlock(fl, { mode: 'inline' }); interestBlock(fl); refsBlock(fl);
  }
  if (doc.pages.length > 1) doc.pages.forEach((ops, i) => {
    const label = `${data.name ? data.name + ', ' : ''}page ${i + 1}/${doc.pages.length}`;
    const dark = T.layout === 'sidebar';
    Engine.text(ops, label, W - 30, H - 16, { f, size: 7.5, c: dark ? '#555c70' : '#555c70' }, 'right');
  });
  return doc;
}

/* Choisit la densité pour respecter le nombre de pages demandé, sans jamais supprimer de contenu. */
function layoutCV(profile, cv, assets) {
  const base = CV_TEMPLATES[cv.template] || CV_TEMPLATES.executive;
  const tpl = Object.assign({}, base);
  if (cv.accent) { tpl.accent = cv.accent; if (tpl.band) tpl.band = cv.accent; if (tpl.layout === 'sidebar' && base.side === '#14213d') tpl.side = cv.accent; }
  const data = cvData(profile, cv, assets); data.showLevels = cv.showLevels;
  const natural = buildCV(data, tpl, 1);
  const target = cv.pages === 'auto' ? (natural.pages.length > 1 ? natural.pages.length - 1 : 0) : +cv.pages;
  if (!target || natural.pages.length <= target) return { doc: natural, scale: 1, over: false, data };
  const scales = cv.pages === 'auto' ? [0.96, 0.92] : [0.96, 0.92, 0.88, 0.84];
  let last = natural, lastScale = 1;
  for (const s of scales) { last = buildCV(data, tpl, s); lastScale = s; if (last.pages.length <= target) return { doc: last, scale: s, over: false, data }; }
  if (cv.pages === 'auto') return { doc: natural, scale: 1, over: false, data };
  return { doc: last, scale: lastScale, over: true, data };
}

/* Points de contrôle expliqués : aucun « score ATS » trompeur. */
function cvChecks(p, cv, result) {
  const list = []; const add = (ok, level, label, section) => list.push({ ok: !!ok, level, label, section });
  add(str(p.fullName), 'required', L('Votre nom complet', 'Your full name'), 'infos');
  add(isEmail(p.email) || (!str(p.email) && str(p.phone)), 'required', str(p.email) && !isEmail(p.email) ? L('Corriger l’adresse e-mail', 'Fix the email address') : L('Un moyen de vous joindre', 'A way to reach you'), 'infos');
  add(str(p.phone), 'advice', L('Un numéro de téléphone', 'A phone number'), 'infos');
  add(str(p.jobTitle), 'advice', L('Le poste recherché', 'The job you are targeting'), 'infos');
  const n = str(p.summary).length;
  add(n >= 80 && n <= 600, 'advice', n > 600 ? L('Raccourcir le profil (600 caractères maximum)', 'Shorten the profile (600 characters max)') : L('Un profil de 2 à 4 phrases', 'A 2 to 4 sentence profile'), 'resume');
  const exps = p.experiences.filter((e) => str(e.title));
  add(exps.length || p.educations.some((e) => str(e.degree) || str(e.school)), 'advice', L('Au moins une expérience ou une formation', 'At least one experience or education'), 'exp');
  if (exps.length) {
    add(exps.every((e) => str(e.start) || str(e.end) || e.current), 'advice', L('Des dates sur chaque expérience', 'Dates on every experience'), 'exp');
    add(exps.every((e) => str(e.description)), 'advice', L('Des missions décrites pour chaque expérience', 'Tasks described for every experience'), 'exp');
    add(exps.some((e) => /\d/.test(e.description || '')), 'advice', L('Au moins un résultat chiffré (ex. « 30 clients par jour »)', 'At least one measurable result (e.g. “30 customers a day”)'), 'exp');
  }
  add(p.skills.filter((s) => str(s.name)).length >= 3, 'advice', L('Au moins 3 compétences', 'At least 3 skills'), 'skills');
  add(p.languages.some((l) => str(l.name)), 'advice', L('Les langues parlées', 'Languages you speak'), 'lang');
  if (result && result.over) add(false, 'advice', L(`Le contenu dépasse ${cv.pages} page(s) : ${result.doc.pages.length} pages seront exportées, rien n’est coupé`, `Content exceeds ${cv.pages} page(s): ${result.doc.pages.length} pages will be exported, nothing is cut`), 'design');
  if (Engine.hasUnprintable(JSON.stringify([p.fullName, p.jobTitle, p.summary, p.experiences, p.educations, p.skills, p.interests]).replace(/\\n/g, ' '))) add(false, 'advice', L('Retirer les émojis et symboles spéciaux : ils ne s’impriment pas', 'Remove emojis and special symbols: they will not print'), 'infos');
  return list;
}

/* ===== 04-docx.js ===== */
/* Vrais fichiers Word (.docx) modifiables, et lecture des .docx importés — sans bibliothèque externe. */
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC_TABLE[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function zipStore(files, type) {
  const enc = new TextEncoder(); const parts = []; const central = []; let offset = 0;
  const head = (len) => { const b = new Uint8Array(len); return { b, v: new DataView(b.buffer) }; };
  for (const f of files) {
    const name = enc.encode(f.name); const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data; const crc = crc32(data);
    const l = head(30); l.v.setUint32(0, 0x04034b50, true); l.v.setUint16(4, 20, true); l.v.setUint16(6, 0x0800, true); l.v.setUint16(12, 0x21, true);
    l.v.setUint32(14, crc, true); l.v.setUint32(18, data.length, true); l.v.setUint32(22, data.length, true); l.v.setUint16(26, name.length, true);
    parts.push(l.b, name, data);
    const c = head(46); c.v.setUint32(0, 0x02014b50, true); c.v.setUint16(4, 20, true); c.v.setUint16(6, 20, true); c.v.setUint16(8, 0x0800, true); c.v.setUint16(14, 0x21, true);
    c.v.setUint32(16, crc, true); c.v.setUint32(20, data.length, true); c.v.setUint32(24, data.length, true); c.v.setUint16(28, name.length, true); c.v.setUint32(42, offset, true);
    central.push(c.b, name); offset += 30 + name.length + data.length;
  }
  const size = central.reduce((n, p) => n + p.length, 0);
  const e = head(22); e.v.setUint32(0, 0x06054b50, true); e.v.setUint16(8, files.length, true); e.v.setUint16(10, files.length, true); e.v.setUint32(12, size, true); e.v.setUint32(16, offset, true);
  return new Blob([...parts, ...central, e.b], { type });
}
async function unzipEntry(buffer, wanted) {
  const v = new DataView(buffer); let eocd = -1;
  for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 70000); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error(L('Ce fichier Word est illisible.', 'This Word file cannot be read.'));
  let p = v.getUint32(eocd + 16, true); const count = v.getUint16(eocd + 10, true); const dec = new TextDecoder();
  for (let i = 0; i < count; i++) {
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true), nlen = v.getUint16(p + 28, true), xlen = v.getUint16(p + 30, true), clen = v.getUint16(p + 32, true), local = v.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(buffer, p + 46, nlen));
    if (name === wanted) {
      const start = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
      const data = new Uint8Array(buffer, start, csize);
      if (method === 0) return dec.decode(data);
      if (typeof DecompressionStream === 'undefined') throw new Error(L('Ce navigateur est trop ancien pour lire un .docx. Collez le texte à la place.', 'This browser is too old to read .docx. Paste the text instead.'));
      return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    }
    p += 46 + nlen + xlen + clen;
  }
  throw new Error(L('Aucun texte trouvé dans ce fichier Word.', 'No text found in this Word file.'));
}
async function docxText(file) {
  const xml = new DOMParser().parseFromString(await unzipEntry(await file.arrayBuffer(), 'word/document.xml'), 'application/xml');
  /* Les zones de texte sont écrites deux fois par Word : la copie de repli est ignorée. */
  const fallback = (n) => { for (let a = n; a; a = a.parentNode) if (a.nodeName === 'mc:Fallback') return true; return false; };
  const own = (n, p) => { for (let a = n.parentNode; a && a !== p; a = a.parentNode) if (a.nodeName === 'w:p' || a.nodeName === 'mc:Fallback') return false; return true; };
  return [...xml.getElementsByTagName('w:p')].filter((p) => !fallback(p)).map((p) => {
    const parts = [...p.getElementsByTagName('*')].filter((n) => own(n, p));
    const t = parts.map((n) => (n.nodeName === 'w:t' ? n.textContent : n.nodeName === 'w:tab' && n.parentNode.nodeName === 'w:r' ? ' ' : n.nodeName === 'w:br' ? '\n' : '')).join('');
    const list = parts.some((n) => n.nodeName === 'w:numPr' || (n.nodeName === 'w:pStyle' && /^(ListBullet|ListNumber|Listepuces|Puce)/i.test(n.getAttribute('w:val') || '')));
    return list && t.trim() && !/^\s*[•*▪●–-]/.test(t) ? '• ' + t : t;
  }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function docxBlob(blocks, { title = 'Document', accent = '#14213d', font = 'Calibri', margins = null } = {}) {
  const x = (s) => String(s == null ? '' : s).replace(/[^\t\n\r -\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const hex = (c) => String(c || '000000').replace('#', '').toUpperCase();
  const col = hex(accent);
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const run = (text, r = {}) => {
    const pr = (r.bold ? '<w:b/>' : '') + (r.italic ? '<w:i/>' : '') + (r.caps ? '<w:caps/>' : '') + (r.color ? `<w:color w:val="${hex(r.color)}"/>` : '') + (r.spacing ? `<w:spacing w:val="${r.spacing}"/>` : '') + (r.size ? `<w:sz w:val="${Math.round(r.size * 2)}"/>` : '');
    return `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ''}${String(text).split('\n').map((l) => l.split('\t').map((t) => `<w:t xml:space="preserve">${x(t)}</w:t>`).join('<w:tab/>')).join('<w:br/>')}</w:r>`;
  };
  let media = null;
  /* Paragraphe presque invisible : Word en exige un après un tableau, et entre deux tableaux qui sinon fusionneraient. */
  const tiny = '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>';
  const img = (b) => {
    const m = /^data:image\/(png|jpeg);base64,(.+)$/.exec(b.src || ''); if (!m) return '';
    media = { ext: m[1], bytes: Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0)) };
    const cx = Math.round(b.w * 12700), cy = Math.round(b.h * 12700);
    return `<w:p><w:pPr><w:spacing w:before="0" w:after="${b.after != null ? b.after : 80}"/><w:jc w:val="${b.align || 'left'}"/></w:pPr><w:r><w:drawing><wp:inline><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="1" name="Photo"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="Photo"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdImg"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
  };
  const para = (b) => {
    const style = { title: 'Title', h: 'Heading1', li: 'ListBullet' }[b.type];
    const bd = (b.bdrLeft ? `<w:left w:val="single" w:sz="${b.bdrLeft.sz || 12}" w:space="${b.bdrLeft.space == null ? 4 : b.bdrLeft.space}" w:color="${hex(b.bdrLeft.color)}"/>` : '') + (b.bdrBottom ? `<w:bottom w:val="single" w:sz="${b.bdrBottom.sz || 6}" w:space="${b.bdrBottom.space == null ? 2 : b.bdrBottom.space}" w:color="${hex(b.bdrBottom.color)}"/>` : '');
    const sp = b.before != null || b.after != null || b.line;
    const pr = (style ? `<w:pStyle w:val="${style}"/>` : '') + (b.keep ? '<w:keepNext/>' : '') + (bd ? `<w:pBdr>${bd}</w:pBdr>` : '') + (b.shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${hex(b.shade)}"/>` : '')
      + (b.tabs ? `<w:tabs>${b.tabs.map((t) => `<w:tab w:val="${t.val || 'right'}" w:pos="${t.pos}"/>`).join('')}</w:tabs>` : '')
      + (sp ? `<w:spacing${b.before != null ? ` w:before="${b.before}"` : ''}${b.after != null ? ` w:after="${b.after}"` : ''}${b.line ? ` w:line="${b.line}" w:lineRule="${b.lineRule || 'auto'}"` : ''}/>` : '')
      + (b.ind ? `<w:ind${b.ind.left != null ? ` w:left="${b.ind.left}"` : ''}${b.ind.right != null ? ` w:right="${b.ind.right}"` : ''}/>` : '') + (b.align ? `<w:jc w:val="${b.align}"/>` : '');
    const runs = b.runs ? b.runs.map(([t, r]) => run(t, r)).join('') : run(b.text || '', b);
    return `<w:p><w:pPr>${pr}</w:pPr>${runs}</w:p>`;
  };
  const tbl = (t) => {
    const total = t.widths.reduce((a, c) => a + c, 0);
    const none = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map((k) => `<w:${k} w:val="nil"/>`).join('');
    const rows = t.rows.map((r) => {
      const trPr = (r.cantSplit ? '<w:cantSplit/>' : '') + (r.height ? `<w:trHeight w:val="${r.height}" w:hRule="${r.rule || 'atLeast'}"/>` : '');
      const cells = r.cells.map((c, i) => {
        const p = c.pad || [0, 0, 0, 0];
        const tcPr = `<w:tcW w:w="${t.widths[i]}" w:type="dxa"/>` + (c.borderBottom ? `<w:tcBorders><w:bottom w:val="single" w:sz="${c.borderBottom.sz || 12}" w:space="0" w:color="${hex(c.borderBottom.color)}"/></w:tcBorders>` : '') + (c.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${hex(c.fill)}"/>` : '')
          + `<w:tcMar><w:top w:w="${p[0]}" w:type="dxa"/><w:left w:w="${p[3]}" w:type="dxa"/><w:bottom w:w="${p[2]}" w:type="dxa"/><w:right w:w="${p[1]}" w:type="dxa"/></w:tcMar>` + (c.valign ? `<w:vAlign w:val="${c.valign}"/>` : '');
        return `<w:tc><w:tcPr>${tcPr}</w:tcPr>${render(c.blocks || [], true)}</w:tc>`;
      }).join('');
      return `<w:tr>${trPr ? `<w:trPr>${trPr}</w:trPr>` : ''}${cells}</w:tr>`;
    }).join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblInd w:w="${t.indent || 0}" w:type="dxa"/><w:tblBorders>${none}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${t.widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${rows}</w:tbl>`;
  };
  const one = (b) => (b.type === 'img' ? img(b) : b.type === 'table' ? tbl(b) : b.type === 'gap' ? tiny : para(b));
  /* Une cellule, comme le document, doit se terminer par un paragraphe. */
  const render = (list, cell) => { const out = [list].flat(Infinity).filter(Boolean).map(one).join(''); return out.endsWith('</w:p>') ? out : out + tiny; };
  const body = render(blocks, true);
  const m = margins || { t: 1000, r: 1050, b: 1000, l: 1050 };
  const sty = (id, name, ppr, rpr) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${ppr}</w:pPr><w:rPr>${rpr}</w:rPr></w:style>`;
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const files = [
    { name: '[Content_Types].xml', data: `${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>` },
    { name: '_rels/.rels', data: `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>` },
    { name: 'docProps/core.xml', data: `${X}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${x(title)}</dc:title><dc:creator>Innovate</dc:creator></cp:coreProperties>` },
    { name: 'word/document.xml', data: `${X}<w:document ${NS}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="${m.t}" w:right="${m.r}" w:bottom="${m.b}" w:left="${m.l}" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>` },
    { name: 'word/styles.xml', data: `${X}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}"/><w:sz w:val="21"/><w:lang w:val="fr-FR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="259" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${sty('Title', 'Title', '<w:spacing w:after="40"/>', `<w:b/><w:color w:val="${col}"/><w:sz w:val="44"/>`)}${sty('Heading1', 'heading 1', `<w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="${col}"/></w:pBdr><w:spacing w:before="220" w:after="100"/><w:outlineLvl w:val="0"/>`, `<w:b/><w:color w:val="${col}"/><w:sz w:val="25"/>`)}${sty('ListBullet', 'List Bullet', '<w:numPr><w:numId w:val="1"/></w:numPr><w:spacing w:after="30"/>', '')}</w:styles>` },
    { name: 'word/numbering.xml', data: `${X}<w:numbering ${NS}><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="240"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>` },
    { name: 'word/_rels/document.xml.rels', data: `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>${media ? `<Relationship Id="rIdImg" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/photo.${media.ext}"/>` : ''}</Relationships>` }
  ];
  if (media) files.push({ name: `word/media/photo.${media.ext}`, data: media.bytes });
  return zipStore(files, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
}

/* CV Word « simple » : une colonne, titres natifs, sans couleur, lu sans erreur par les logiciels de recrutement. */
function cvDocxPlain(d, T, cv) {
  const accent = cv.accent || T.accent;
  const entries = (label, list) => (list.length ? [{ type: 'h', text: label }, list.map((e) => [
    { keep: true, after: 0, runs: [[e.title, { bold: true }], [e.date ? `   (${e.date})` : '', { color: '#555C70' }]] },
    e.sub && { text: e.sub, color: accent, after: e.lines.length ? 40 : 100, keep: e.lines.length > 0 },
    e.lines.map((l) => ({ type: 'li', text: l }))
  ])] : []);
  let photo = null;
  if (d.photo && !T.noPhoto) { const k = 80 / Math.max(d.photo.w, d.photo.h); photo = { type: 'img', src: d.photo.src, w: d.photo.w * k, h: d.photo.h * k }; }
  const blocks = [photo, { type: 'title', text: d.name || d.lab.yourName }, d.job && { text: d.job, color: accent, size: 13, after: 60 },
    d.items.length && { text: d.items.map((i) => i.value).join('  |  '), color: '#555C70', size: 9.5 },
    d.summary && [{ type: 'h', text: d.lab.profile }, { text: d.summary }],
    entries(d.lab.exp, d.exps), entries(d.lab.edu, d.edus), entries(d.lab.certs, d.certs),
    d.skills.length && [{ type: 'h', text: d.lab.skills }, { text: d.skills.map((s) => (cv.showLevels ? `${s.name} (${s.levelName.toLowerCase()})` : s.name)).join(', ') }],
    d.langs.length && [{ type: 'h', text: d.lab.langs }, { text: d.langs.map((l) => (l.level ? `${l.name} (${l.level.toLowerCase()})` : l.name)).join(', ') }],
    d.interests.length && [{ type: 'h', text: d.lab.interests }, { text: d.interests.join(', ') }],
    d.refs && [{ type: 'h', text: d.lab.refs }, { text: d.refs }]
  ].flat(Infinity).filter(Boolean);
  return docxBlob(blocks, { title: 'CV ' + d.name, accent });
}

/* CV Word avec le design du modèle : bandeau ou colonne colorée, couleurs, photo, barres de compétences. Entièrement modifiable dans Word.
   o.plain : version simple pour les logiciels de recrutement (le modèle ATS passe toujours par elle). */
function cvDocx(profile, cv, assets, o = {}) {
  const d = cvData(profile, cv, assets); const base = CV_TEMPLATES[cv.template] || CV_TEMPLATES.executive;
  if (o.plain || base.plain) return cvDocxPlain(d, base, cv);
  const T = Object.assign({}, base);
  if (cv.accent) { T.accent = cv.accent; if (T.band) T.band = cv.accent; if (T.layout === 'sidebar' && base.side === '#14213d') T.side = cv.accent; }
  const tw = (pt) => Math.round(pt * 20); const PW = 11906, PH = 16838;
  const font = T.font === 'serif' ? 'Cambria' : 'Calibri';
  const ink = '#1C2030', soft = '#555C70', white = '#FFFFFF';
  const mix = (a, b, t) => { const p = (h, i) => parseInt(h.replace('#', '').substr(i, 2), 16); return '#' + [0, 2, 4].map((i) => Math.round(p(a, i) * (1 - t) + p(b, i) * t).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  const hasPhoto = !!(d.photo && !T.noPhoto);
  const photo = (size, align) => { if (!hasPhoto) return null; const k = size / Math.max(d.photo.w, d.photo.h); return { type: 'img', src: d.photo.src, w: d.photo.w * k, h: d.photo.h * k, align, after: 0 }; };
  const name = d.name || d.lab.yourName;
  const heading = (text, h = {}) => {
    const c = h.accent || T.accent; const up = T.head === 'plain' || T.head === 'rule';
    const g = { text: up ? text.toLocaleUpperCase('fr') : text, bold: true, keep: true, before: h.first ? 0 : 220, after: 80 };
    if (T.head === 'bar') return Object.assign(g, { color: c, size: 11.5, bdrLeft: { color: c, sz: 24, space: 6 } });
    if (T.head === 'pill') return Object.assign(g, { color: h.pillInk || white, size: 10.5, shade: c, ind: { left: 60 } });
    return Object.assign(g, { color: c, size: 10, spacing: 18, bdrBottom: { color: c, sz: 6, space: 2 } });
  };
  const entry = (e, w, c) => [
    { keep: true, before: 60, after: 0, tabs: e.date ? [{ pos: w, val: 'right' }] : null, runs: [[e.title, { bold: true, size: 10.5, color: ink }], e.date && ['\t' + e.date, { size: 9, color: soft }]].filter(Boolean) },
    e.sub && { text: e.sub, color: c, size: 9.5, after: e.lines.length ? 30 : 60, keep: e.lines.length > 0 },
    e.lines.length === 1 ? { text: e.lines[0], size: 9.5, color: soft, after: 60 } : e.lines.map((l) => ({ type: 'li', text: l, size: 9.5, color: soft }))
  ];
  const section = (label, list, w) => (list.length ? [heading(label), list.map((e) => entry(e, w, T.accent))] : []);
  const summary = () => d.summary && [heading(d.lab.profile), { text: d.summary, size: 9.5, color: ink, line: 276, after: 60 }];
  const mainParts = (w) => [summary(), section(d.lab.exp, d.exps, w), section(d.lab.edu, d.edus, w), section(d.lab.certs, d.certs, w), d.refs && [heading(d.lab.refs), { text: d.refs, size: 9.5, color: ink }]];
  /* Barre de niveau : quatre cases, remplies selon le niveau. */
  const levelBar = (level, fill, track) => { const n = SKILL_LEVELS.findIndex((l) => l[1] === levelBucket(level)[1]) + 1; const cells = []; const widths = []; for (let i = 0; i < 4; i++) { if (i) { widths.push(50); cells.push({ blocks: [] }); } widths.push(380); cells.push({ fill: i < n ? fill : track, blocks: [] }); } return { type: 'table', widths, rows: [{ height: 70, rule: 'exact', cells }] }; };
  const skills = (s = {}) => {
    if (!d.skills.length) return [];
    const c = s.ink || ink; const fill = s.accent || T.accent; const track = mix(s.bg || white, c, 0.2);
    return [heading(d.lab.skills, s), cv.showLevels
      ? d.skills.map((k) => [{ text: k.name, size: 9.2, color: c, before: 50, after: 20, keep: true }, levelBar(k.level, fill, track)])
      : (s.inline ? { text: d.skills.map((k) => k.name).join('  ·  '), size: 9.5, color: c } : d.skills.map((k) => ({ type: 'li', text: k.name, size: 9.2, color: c })))];
  };
  const langs = (s = {}) => d.langs.length ? [heading(d.lab.langs, s), s.inline ? { text: d.langs.map((l) => (l.level ? `${l.name} (${l.level.toLowerCase()})` : l.name)).join(', '), size: 9.5, color: s.ink || ink } : d.langs.map((l) => ({ runs: [[l.name, { bold: true, size: 9.2, color: s.ink || ink }], l.level && ['   ' + l.level, { size: 8.6, color: s.ink || ink }]].filter(Boolean), after: 40 }))] : [];
  const interests = (s = {}) => d.interests.length ? [heading(d.lab.interests, s), { text: d.interests.join(', '), size: 9.2, color: s.ink || ink }] : [];
  const contacts = (s = {}) => d.items.length ? [heading(d.lab.contact, s), d.items.map((it) => [{ text: it.label, bold: true, size: 7.8, color: s.accent || T.accent, before: 50, after: 0, keep: true }, { text: it.value, size: 9, color: s.ink || ink, after: 30 }])] : [];
  const title = 'CV ' + d.name; const opts = { title, accent: T.accent, font, margins: { t: 0, r: 0, b: 0, l: 0 } };
  const photoCol = hasPhoto ? tw(84) + tw(36) + tw(24) : 0;

  if (T.layout === 'sidebar') {
    const sw = tw(190), mw = PW - sw; const so = { accent: T.sideAccent, ink: T.sideInk, pillInk: T.side, bg: T.side };
    const left = [photo(100, 'center'), contacts(Object.assign({ first: !hasPhoto }, so)), skills(so), langs(so), interests(so)];
    const right = [{ text: name, bold: true, size: 25, color: T.accent === '#7a5c3e' ? '#29231D' : T.accent, after: 30, line: 240 }, d.job && { text: d.job, size: 12.4, color: T.accent, after: 60 }, mainParts(mw - tw(60))];
    return docxBlob([{ type: 'table', widths: [sw, mw], rows: [{ height: PH - 80, rule: 'atLeast', cells: [{ fill: T.side, pad: [tw(34), tw(21), tw(20), tw(22)], blocks: left }, { pad: [tw(36), tw(32), tw(20), tw(28)], blocks: right }] }] }], opts);
  }
  if (T.layout === 'band') {
    const text = [{ text: name, bold: true, size: 27, color: white, after: 20, line: 240 }, d.job && { text: d.job, size: 12.4, color: white, after: 60 }, d.items.length && { text: d.items.map((i) => i.value).join('   ·   '), size: 8.8, color: white, before: 80, after: 0 }];
    const head = { type: 'table', widths: hasPhoto ? [PW - photoCol, photoCol] : [PW], rows: [{ cells: [{ fill: T.band, pad: [tw(26), tw(20), tw(26), tw(36)], valign: 'center', blocks: text }].concat(hasPhoto ? [{ fill: T.band, pad: [tw(26), tw(36), tw(26), 0], valign: 'center', blocks: photo(84, 'right') }] : []) }] };
    const mw = tw(340), aw = tw(165);
    const aside = [skills({ first: true }), langs(), interests()];
    return docxBlob([head, { type: 'gap' }, { type: 'table', indent: tw(36), widths: [mw, tw(18), aw], rows: [{ cells: [{ pad: [tw(8), 0, tw(20), 0], blocks: mainParts(mw) }, { blocks: [] }, { pad: [tw(8), 0, tw(20), 0], blocks: aside }] }] }], opts);
  }
  if (T.layout === 'split') {
    const lw = tw(392), rw = PW - lw; const bb = { color: T.accent, sz: 18 };
    const text = [{ text: name, bold: true, size: 27, color: T.accent, after: 20, line: 240 }, d.job && { text: d.job, size: 12.4, color: soft, after: 40 }];
    const head = { type: 'table', widths: hasPhoto ? [PW - photoCol, photoCol] : [PW], rows: [{ cells: [{ pad: [tw(34), tw(20), tw(16), tw(36)], valign: 'center', borderBottom: bb, blocks: text }].concat(hasPhoto ? [{ pad: [tw(26), tw(36), tw(16), 0], valign: 'center', borderBottom: bb, blocks: photo(82, 'right') }] : []) }] };
    const aside = [contacts({ first: true }), skills({ bg: T.panel }), langs(), interests()];
    return docxBlob([head, { type: 'gap' }, { type: 'table', widths: [lw, rw], rows: [{ height: 13000, rule: 'atLeast', cells: [{ pad: [tw(10), tw(18), tw(20), tw(36)], blocks: mainParts(lw - tw(54)) }, { fill: T.panel, pad: [tw(10), tw(36), tw(20), tw(18)], blocks: aside }] }] }], opts);
  }
  /* Une colonne : barre de couleur en haut selon le modèle, puis le texte sur toute la largeur. */
  const side = tw(48); const al = T.centered ? 'center' : undefined; const cw = PW - side * 2;
  const text = [{ text: name, bold: true, size: 26, color: ink, after: 20, align: al, line: 240 }, d.job && { text: d.job, size: 12.2, color: T.accent, after: 60, align: al }, d.items.length && { text: d.items.map((i) => i.value).join('   ·   '), size: 9, color: soft, before: 60, after: 120, align: al, bdrBottom: T.centered ? { color: T.accent, sz: 16, space: 6 } : null }];
  const blocks = [];
  if (T.topBar) blocks.push({ type: 'table', widths: [PW], rows: [{ height: 180, rule: 'exact', cells: [{ fill: T.accent, blocks: [] }] }] }, { type: 'gap' });
  blocks.push({ type: 'table', widths: hasPhoto ? [PW - photoCol - side, photoCol + side] : [PW], rows: [{ cells: [{ pad: [tw(T.topBar ? 24 : 40), tw(20), 0, side], valign: 'center', blocks: text }].concat(hasPhoto ? [{ pad: [tw(T.topBar ? 20 : 36), side, 0, 0], valign: 'center', blocks: photo(82, 'right') }] : []) }] }, { type: 'gap' });
  const inline = d.skills.length > 18;
  blocks.push({ type: 'table', widths: [PW], rows: [{ cells: [{ pad: [0, side, tw(34), side], blocks: [mainParts(cw), skills({ inline: !cv.showLevels && inline, first: false }), langs({ inline: true }), interests(), ] }] }] });
  return docxBlob(blocks, opts);
}

/* ===== 05-view-cv.js ===== */
/* Accueil et éditeur de CV. */
const Docs = {
  /* o.force : copie de sécurité faite avant de remplacer un contenu. Elle ne compte pas dans la limite de CV, pour ne jamais perdre de données. */
  save(type, name, data, o = {}) {
    const list = S().documents; const json = JSON.stringify(data);
    const i = list.findIndex((d) => d.type === type && d.name === name && JSON.stringify(d.data) === json);
    if (i < 0 && type === 'cv' && !o.force && !Plan.cvRoom()) return null;
    const doc = i >= 0 ? list.splice(i, 1)[0] : { id: uid('d'), type, name, data: clone(data) };
    if (i < 0 && o.force) doc.auto = true;
    doc.createdAt = new Date().toISOString(); list.unshift(doc); Store.touch(); return doc;
  },
  cv(name, o) { const p = S().profile; return this.save('cv', name || `CV ${p.fullName || ''}${p.jobTitle ? ', ' + p.jobTitle : ''}`.trim(), { profile: p, cv: S().cv }, o); },
  /* Message affiché quand la formule ne permet plus d'enregistrer un CV de plus. */
  cvFull() {
    const m = Plan.ent().cvMax;
    modal(L('Votre place pour les CV enregistrés est pleine', 'Your saved CV slots are full'), (body, foot, close) => {
      append(body, [h('p', {}, L(`Votre formule garde ${m} CV enregistré${m > 1 ? 's' : ''} dans Documents. Supprimez-en un pour en ajouter un autre, ou passez à une formule qui en garde davantage (5 avec Essentiel, illimité avec Premium).`, `Your plan keeps ${m} saved CV${m > 1 ? 's' : ''}. Delete one to add another, or upgrade (3 with Essentiel, unlimited with Premium).`)), h('p', { class: 'muted' }, L('Votre CV en cours de modification reste toujours disponible et téléchargeable.', 'The CV you are editing is always available to download.'))]);
      append(foot, [btn(L('Gérer mes documents', 'Manage documents'), () => { close(); go('documents'); }), btn(L('Voir les formules', 'View plans'), () => { close(); Plan.plans(); }, 'primary')]);
    });
    return null;
  }
};

const SAMPLE_PROFILE = {
  fullName: 'Aya Konan', jobTitle: 'Assistante de gestion', email: 'aya.konan@exemple.ci', phone: '+225 07 00 00 00 00', address: 'Abidjan, Cocody', summary: 'Rigoureuse et organisée, j’accompagne les équipes dans le suivi administratif et la relation client.',
  experiences: [{ title: 'Assistante administrative', company: 'Cabinet Horizon', start: '2023', end: '', current: true, description: 'Accueil des visiteurs\nSuivi des factures\nOrganisation des réunions' }, { title: 'Stagiaire', company: 'Entreprise Lagune', start: '2022', end: '2022', description: 'Saisie et classement' }],
  educations: [{ degree: 'BTS Assistanat de direction', school: 'Institut du Plateau', period: '2020 – 2022' }], certifications: [],
  skills: [{ name: 'Excel', level: 75 }, { name: 'Facturation', level: 50 }, { name: 'Organisation', level: 100 }], languages: [{ name: 'Français', level: 'Natif' }, { name: 'Anglais', level: 'Intermédiaire' }], interests: ['Lecture', 'Bénévolat'],
  nationality: '', birthDate: '', license: '', availability: '', salary: '', linkedin: '', website: '', references: '', photoId: ''
};

function cvIssues() {
  const result = layoutCV(S().profile, S().cv);
  return { result, checks: cvChecks(S().profile, S().cv, result) };
}
/* ---------- Autres formats du CV : texte, page web, image ---------- */
const htmlEsc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function cvTxt(profile, cv) {
  const d = cvData(profile, cv, {}); const out = [];
  out.push(d.name || d.lab.yourName); if (d.job) out.push(d.job);
  if (d.items.length) out.push(d.items.map((i) => i.value).join(' | '));
  const section = (label, lines) => { if (lines.length) out.push('', label.toLocaleUpperCase(cv.lang === 'en' ? 'en' : 'fr'), ...lines); };
  const entries = (list) => list.flatMap((e) => [`${e.title}${e.date ? ' (' + e.date + ')' : ''}`, ...(e.sub ? [e.sub] : []), ...e.lines.map((l) => '- ' + l), '']).slice(0, -1);
  if (d.summary) section(d.lab.profile, [d.summary]);
  section(d.lab.exp, entries(d.exps)); section(d.lab.edu, entries(d.edus)); section(d.lab.certs, entries(d.certs));
  if (d.skills.length) section(d.lab.skills, [d.skills.map((x) => (cv.showLevels ? `${x.name} (${x.levelName.toLowerCase()})` : x.name)).join(', ')]);
  if (d.langs.length) section(d.lab.langs, [d.langs.map((x) => (x.level ? `${x.name} (${x.level.toLowerCase()})` : x.name)).join(', ')]);
  if (d.interests.length) section(d.lab.interests, [d.interests.join(', ')]);
  if (d.refs) section(d.lab.refs, [d.refs]);
  return new Blob(['﻿' + out.join('\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' });
}
/* Page web : un seul fichier, lisible sur téléphone, qui s'imprime proprement. */
function cvHtml(profile, cv) {
  const d = cvData(profile, cv, {}); const T = CV_TEMPLATES[cv.template] || CV_TEMPLATES.executive; const accent = /^#[0-9a-f]{6}$/i.test(cv.accent || '') ? cv.accent : (/^#[0-9a-f]{6}$/i.test(T.accent) ? T.accent : '#33384a');
  const serif = T.font === 'serif';
  const li = (l) => `<li>${htmlEsc(l)}</li>`;
  const entries = (label, list) => (list.length ? `<section><h2>${htmlEsc(label)}</h2>${list.map((e) => `<article><h3>${htmlEsc(e.title)}${e.date ? ` <span class="date">${htmlEsc(e.date)}</span>` : ''}</h3>${e.sub ? `<p class="sub">${htmlEsc(e.sub)}</p>` : ''}${e.lines.length ? `<ul>${e.lines.map(li).join('')}</ul>` : ''}</article>`).join('')}</section>` : '');
  const contact = d.items.map((i) => (i.link ? `<a href="${htmlEsc(i.link)}">${htmlEsc(i.value)}</a>` : `<span>${htmlEsc(i.value)}</span>`)).join('');
  const photo = d.photo && !T.noPhoto && /^data:image\/(png|jpeg|webp);base64,/.test(d.photo.src || '') ? `<img class="photo" src="${htmlEsc(d.photo.src)}" alt="">` : '';
  const html = `<!doctype html><html lang="${cv.lang === 'en' ? 'en' : 'fr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="generator" content="Innovate"><title>CV ${htmlEsc(d.name)}</title><style>
:root{--accent:${accent}}*{box-sizing:border-box}body{margin:0;background:#eef0f6;color:#1d2233;font:16px/1.55 ${serif ? 'Georgia,"Times New Roman",serif' : 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif'}}
.cv{max-width:820px;margin:24px auto;background:#fff;padding:40px 44px;border-top:8px solid var(--accent);border-radius:6px;box-shadow:0 6px 24px #0001}
header{display:flex;gap:20px;align-items:center;margin-bottom:8px}.photo{width:96px;height:96px;object-fit:cover;border-radius:50%}
h1{margin:0;font-size:2rem;line-height:1.15;color:var(--accent)}.job{margin:2px 0 0;font-size:1.1rem;color:#555c70}
.contact{display:flex;flex-wrap:wrap;gap:4px 18px;margin:10px 0 0;padding:0;font-size:.92rem;color:#555c70}.contact a{color:inherit}
h2{margin:26px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--accent);font-size:.95rem;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
h3{margin:12px 0 0;font-size:1.02rem}.date{font-weight:400;font-size:.88rem;color:#555c70;margin-left:6px}.sub{margin:0;color:var(--accent);font-weight:600;font-size:.92rem}
ul{margin:6px 0 0;padding-left:20px}p{margin:6px 0}@media print{body{background:#fff}.cv{margin:0;box-shadow:none;border-radius:0;max-width:none}}@media(max-width:560px){.cv{margin:0;padding:24px 18px;border-radius:0}header{flex-direction:column;align-items:flex-start}}
</style></head><body><main class="cv"><header>${photo}<div><h1>${htmlEsc(d.name || d.lab.yourName)}</h1>${d.job ? `<p class="job">${htmlEsc(d.job)}</p>` : ''}</div></header>
${contact ? `<p class="contact">${contact}</p>` : ''}
${d.summary ? `<section><h2>${htmlEsc(d.lab.profile)}</h2><p>${htmlEsc(d.summary)}</p></section>` : ''}
${entries(d.lab.exp, d.exps)}${entries(d.lab.edu, d.edus)}${entries(d.lab.certs, d.certs)}
${d.skills.length ? `<section><h2>${htmlEsc(d.lab.skills)}</h2><p>${htmlEsc(d.skills.map((x) => (cv.showLevels ? `${x.name} (${x.levelName.toLowerCase()})` : x.name)).join(', '))}</p></section>` : ''}
${d.langs.length ? `<section><h2>${htmlEsc(d.lab.langs)}</h2><p>${htmlEsc(d.langs.map((x) => (x.level ? `${x.name} (${x.level.toLowerCase()})` : x.name)).join(', '))}</p></section>` : ''}
${d.interests.length ? `<section><h2>${htmlEsc(d.lab.interests)}</h2><p>${htmlEsc(d.interests.join(', '))}</p></section>` : ''}
${d.refs ? `<section><h2>${htmlEsc(d.lab.refs)}</h2><p>${htmlEsc(d.refs)}</p></section>` : ''}
</main></body></html>`;
  return new Blob([html], { type: 'text/html;charset=utf-8' });
}
async function pngToJpeg(blob) {
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image(); await new Promise((ok, ko) => { img.onload = ok; img.onerror = () => ko(new Error('JPG')); img.src = url; });
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0);
    return await new Promise((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error('JPG'))), 'image/jpeg', 0.9));
  } finally { URL.revokeObjectURL(url); }
}
/* Une image par page. Plusieurs pages : elles sont réunies dans un ZIP. */
async function docImages(doc, name, kind) {
  const jpg = kind === 'jpg'; const files = [];
  for (let i = 0; i < doc.pages.length; i++) {
    let b = await Engine.png(doc, 2.5, i); if (jpg) b = await pngToJpeg(b);
    files.push({ name: `${name}${doc.pages.length > 1 ? '_page' + (i + 1) : ''}.${jpg ? 'jpg' : 'png'}`, blob: b });
  }
  if (files.length === 1) return { blob: files[0].blob, name: files[0].name, info: jpg ? 'JPG' : 'PNG' };
  const data = []; for (const f of files) data.push({ name: f.name, data: new Uint8Array(await f.blob.arrayBuffer()) });
  return { blob: zipStore(data, 'application/zip'), name: `${name}_images.zip`, info: L(`${files.length} images dans un ZIP`, `${files.length} images in a ZIP`) };
}
/* kind : pdf, docx (mis en forme), docx-simple (logiciels de recrutement), txt, html, png, jpg. */
async function cvFile(kind) {
  const p = S().profile;
  if (!str(p.fullName)) { toast(L('Ajoutez votre nom avant d’exporter le CV.', 'Add your name before exporting the CV.'), { type: 'error' }); return null; }
  const cv = S().cv, name = `CV_${slug(p.fullName)}`;
  if (kind === 'docx') return { blob: cvDocx(p, cv), name: name + '.docx', info: L('Word mis en forme', 'Designed Word') };
  if (kind === 'docx-simple') return { blob: cvDocx(p, cv, undefined, { plain: true }), name: name + '_simple.docx', info: L('Word simple', 'Plain Word') };
  if (kind === 'txt') return { blob: cvTxt(p, cv), name: name + '.txt', info: 'TXT' };
  if (kind === 'html') return { blob: cvHtml(p, cv), name: name + '.html', info: L('page web', 'web page') };
  const { doc } = layoutCV(p, cv);
  if (kind === 'png' || kind === 'jpg') return docImages(doc, name, kind);
  return { blob: Engine.pdfBlob(doc, { title: 'CV ' + p.fullName }), name: name + '.pdf', info: `PDF, ${doc.pages.length} page${doc.pages.length > 1 ? 's' : ''}` };
}
/* Un format est-il ouvert par la formule ? Sinon on explique, sans rien perdre. */
const FORMAT_KEY = { docx: 'docx', 'docx-simple': 'docx', txt: 'txt', html: 'html', png: 'png', jpg: 'png', pdf: 'pdf' };
function formatOpen(kind) {
  const f = FORMAT_KEY[kind] || 'pdf';
  return f === 'docx' ? !!Plan.ent().word : Plan.hasFormat(f);
}
function formatBlocked(kind) {
  if (formatOpen(kind)) return false;
  const f = FORMAT_KEY[kind];
  if (f === 'docx') { wordAllowed('x.docx'); return true; }
  const name = { txt: L('Le texte brut', 'Plain text'), html: L('La page web', 'The web page'), png: L('L’image', 'The image') }[f];
  Plan.upsell(L(`${name} fait partie d’Essentiel`, `${name} is part of Essentiel`), L('Avec votre formule actuelle, vous téléchargez le CV en PDF. Les autres formats (Word, texte, page web, image) s’ouvrent avec Essentiel et Premium.', 'With your current plan you download the CV as PDF. Other formats (Word, text, web page, image) come with Essentiel and Premium.'));
  return true;
}
/* Modèle verrouillé : on propose de changer de modèle ou de passer à la formule qui l'inclut. */
function templateBlocked(k) {
  if (!tplLocked(k)) return false;
  const t = CV_TEMPLATES[k], need = Plan.need(tplTier(k));
  modal(L(`Le modèle « ${t.fr} » fait partie de la formule ${need}`, `The “${t.en}” template is part of the ${need} plan`), (body, foot, close) => {
    append(body, h('p', {}, L('Votre CV n’est pas modifié. Choisissez un modèle de la formule Gratuit (Professionnel, Étudiant ou ATS) pour le télécharger, ou passez à une formule payante pour garder celui-ci.', 'Your CV is unchanged. Pick a Free-plan template (Professional, Student or ATS) to download, or upgrade to keep this one.')));
    append(foot, [btn(L('Choisir un autre modèle', 'Pick another template'), () => { close(); go('cv', 'design'); }), btn(L('Voir les formules', 'View plans'), () => { close(); Plan.plans(); }, 'primary')]);
  });
  return true;
}
async function exportCV(kind, share) {
  if (formatBlocked(kind)) return;
  if (templateBlocked(S().cv.template)) return;
  try {
    const f = await cvFile(kind); if (!f) return;
    if (share) { if (!await shareFile(f.blob, f.name, 'CV')) return; } else { if (!download(f.blob, f.name)) return; }
    const kept = Docs.cv();
    if (!share) toast(kept ? L(`CV téléchargé (${f.info}). Une copie est gardée dans Documents.`, `CV downloaded (${f.info}). A copy is kept in Documents.`) : L(`CV téléchargé (${f.info}). Aucune copie ajoutée : vos CV enregistrés sont au maximum de votre formule.`, `CV downloaded (${f.info}). No copy added: your saved CVs are at your plan’s maximum.`));
    Store.log(L(`CV exporté (${f.info})`, `CV exported (${f.info})`));
  } catch (e) { console.error(e); toast(L('L’export a échoué : ', 'Export failed: ') + e.message, { type: 'error' }); }
}
/* Fenêtre « Autres formats » : chaque format avec sa raison d'être ; un cadenas indique ceux que la formule n'ouvre pas. */
function formatsModal() {
  const rows = [
    ['docx', L('Word, mis en forme', 'Word, designed'), L('Reprend votre modèle : couleurs, colonnes, barres de compétences. Modifiable dans Word.', 'Follows your template: colours, columns, skill bars. Editable in Word.')],
    ['docx-simple', L('Word simple', 'Plain Word'), L('Sans mise en page : lu sans erreur par les logiciels de tri de CV (ATS).', 'No layout: read cleanly by CV-screening software (ATS).')],
    ['txt', L('Texte (.txt)', 'Text (.txt)'), L('Pour copier-coller dans un formulaire de candidature en ligne.', 'To paste into an online application form.')],
    ['html', L('Page web (.html)', 'Web page (.html)'), L('Un seul fichier qui s’ouvre dans n’importe quel navigateur, sur téléphone aussi.', 'One file that opens in any browser, phone included.')],
    ['png', L('Image PNG', 'PNG image'), L('Pour WhatsApp, LinkedIn ou une publication. Plusieurs pages : un ZIP.', 'For WhatsApp, LinkedIn or a post. Several pages: a ZIP.')],
    ['jpg', L('Image JPG', 'JPG image'), L('Plus légère que le PNG.', 'Lighter than PNG.')]
  ];
  modal(L('Autres formats', 'Other formats'), (body, foot, close) => {
    append(body, h('div', { class: 'fmt-list' }, rows.map(([k, t, d]) => h('button', { type: 'button', class: 'fmt-item' + (formatOpen(k) ? '' : ' locked'), onclick: () => { close(); exportCV(k); } }, h('b', {}, t, !formatOpen(k) && h('em', { class: 'tpl-tag' }, 'Essentiel')), h('span', {}, d)))));
    append(foot, [btn(L('Fermer', 'Close'), () => close())]);
  });
}

/* ---------- Accueil ---------- */
function nextAction() {
  const st = S(), p = st.profile; const today = isoToday();
  const late = st.applications.find((a) => a.followUp && a.followUp <= today && !['rejected', 'closed'].includes(a.status));
  if (!str(p.fullName) || !(str(p.email) || str(p.phone))) return { title: L('Commencez par vos coordonnées', 'Start with your contact details'), text: L('Votre profil est saisi une seule fois, puis réutilisé partout.', 'Enter your profile once and reuse it everywhere.'), label: L('Remplir mon profil', 'Fill in my profile'), go: () => go('cv', 'infos') };
  if (!p.experiences.some((e) => str(e.title)) && !p.educations.some((e) => str(e.degree) || str(e.school))) return { title: L('Ajoutez votre parcours', 'Add your background'), text: L('Une expérience, un stage ou un diplôme suffit pour démarrer.', 'One job, internship or degree is enough to start.'), label: L('Ajouter une expérience', 'Add experience'), go: () => go('cv', 'exp') };
  if (FEATURES.applications && late) return { title: L(`Relancez ${late.company}`, `Follow up with ${late.company}`), text: L(`Relance prévue le ${formatDate(late.followUp)} pour le poste « ${late.position} ».`, `Follow-up planned on ${formatDate(late.followUp)} for “${late.position}”.`), label: L('Voir la candidature', 'Open application'), go: () => go('candidatures', late.id) };
  if (!st.documents.some((d) => d.type === 'cv')) return { title: L('Votre CV est prêt à relire', 'Your CV is ready to review'), text: L('Vérifiez l’aperçu, puis téléchargez le PDF.', 'Check the preview, then download the PDF.'), label: L('Relire et télécharger', 'Review and download'), go: () => go('cv', 'apercu') };
  if (!st.documents.some((d) => d.type === 'letter')) return { title: L('Préparez votre première lettre', 'Prepare your first letter'), text: L('Indiquez l’entreprise et le poste : la lettre se construit avec votre profil.', 'Give the company and role: the letter is built from your profile.'), label: L('Écrire une lettre', 'Write a letter'), go: () => go('lettre') };
  if (!FEATURES.applications) return { title: L('Votre dossier est prêt', 'Your application is ready'), text: L('Pour une nouvelle offre, adaptez la lettre à l’entreprise puis téléchargez-la.', 'For a new job, adapt the letter to the company, then download it.'), label: L('Adapter ma lettre', 'Adapt my letter'), go: () => go('lettre') };
  if (!st.applications.length) return { title: L('Suivez vos candidatures', 'Track your applications'), text: L('Notez chaque envoi pour savoir quand relancer.', 'Record each application so you know when to follow up.'), label: L('Ajouter une candidature', 'Add an application'), go: () => go('candidatures', 'nouvelle') };
  return { title: L('Tout est à jour', 'You are up to date'), text: L('Aucune relance en retard. Ajoutez une nouvelle opportunité quand vous en trouvez une.', 'No overdue follow-ups. Add new opportunities as you find them.'), label: L('Ajouter une candidature', 'Add an application'), go: () => go('candidatures', 'nouvelle') };
}
IN.views.accueil = (main) => {
  const st = S(), p = st.profile; const { result, checks } = cvIssues(); const done = checks.filter((c) => c.ok).length; const next = nextAction();
  const paper = h('div', { class: 'hero-paper' });
  paper.innerHTML = Engine.svg(str(p.fullName) ? result.doc : layoutCV(SAMPLE_PROFILE, st.cv, {}).doc, 0);
  paper.append(h('button', { type: 'button', class: 'cover', 'aria-label': L('Ouvrir mon CV', 'Open my CV'), onclick: () => go('cv') }));
  if (!str(p.fullName)) paper.append(h('span', { class: 'paper-tag' }, L('Exemple', 'Sample')));
  const first = str(p.fullName).split(/\s+/)[0];
  const counts = APP_STATUSES.map(([k, fr, en]) => ({ k, label: L(fr, en), n: st.applications.filter((a) => a.status === k).length }));
  const soon = st.applications.filter((a) => a.followUp && a.followUp <= isoToday(7) && !['rejected', 'closed'].includes(a.status)).sort((a, b) => a.followUp.localeCompare(b.followUp)).slice(0, 4);
  const backupAge = st.settings.lastBackupAt ? (Date.now() - Date.parse(st.settings.lastBackupAt)) / 864e5 : Infinity;
  const tracking = FEATURES.applications && [
    h('section', { class: 'block' }, h('h2', {}, L('Suivi des candidatures', 'Application tracking')),
      h('div', { class: 'pipeline' }, counts.map((c) => h('button', { type: 'button', class: c.n ? 'has' : '', onclick: () => { IN.appFilter = c.k; go('candidatures'); } }, h('b', {}, c.n), h('span', {}, c.label))))),
    h('section', { class: 'block' }, h('h2', {}, L('À relancer cette semaine', 'Follow-ups this week')),
      soon.length ? h('ul', { class: 'rows' }, soon.map((a) => h('li', {}, h('button', { type: 'button', onclick: () => go('candidatures', a.id) }, h('strong', {}, a.company), h('span', {}, a.position), h('time', { class: a.followUp <= isoToday() ? 'late' : '' }, formatDate(a.followUp, IN.lang, true)))))) : h('p', { class: 'muted' }, L('Aucune relance prévue.', 'No follow-ups planned.')))];
  append(main, [
    pageHead(first ? L(`Bonjour ${first}`, `Hello ${first}`) : L('Votre CV et votre lettre, prêts à envoyer', 'Your résumé and letter, ready to send'),
      Account.user ? L('Votre travail est enregistré dans votre compte.', 'Your work is saved in your account.') : L('Remplissez votre profil une fois, puis téléchargez en PDF ou en Word.', 'Fill in your profile once, then download as PDF or Word.')),
    !Account.user && h('div', { class: 'notice guest' }, h('span', {}, h('strong', {}, L('Vous n’êtes pas connecté.', 'You are not signed in.')), ' ', L('Connectez-vous pour sauvegarder votre travail et télécharger vos documents.', 'Sign in to save your work and download your documents.')),
      h('span', { class: 'row' }, btn(L('Créer un compte', 'Create an account'), () => go('compte', 'inscription'), 'sm primary'), btn(L('Se connecter', 'Sign in'), () => go('compte', 'connexion'), 'sm'))),
    h('section', { class: 'hero' }, paper,
      h('div', { class: 'hero-side' },
        h('div', { class: 'next' }, h('h2', {}, next.title), h('p', {}, next.text), btn(next.label, next.go, 'primary big')),
        h('div', { class: 'progress' },
          h('div', { class: 'progress-top' }, h('strong', {}, L('État de votre CV', 'Your CV status')), h('span', {}, L(`${done} points sur ${checks.length}`, `${done} of ${checks.length} checks`))),
          h('div', { class: 'bar', role: 'progressbar', 'aria-label': L('Avancement du CV', 'CV completion'), 'aria-valuenow': done, 'aria-valuemin': 0, 'aria-valuemax': checks.length }, h('i', { style: `width:${(done / checks.length) * 100}%` })),
          h('ul', { class: 'todo' }, checks.filter((c) => !c.ok).slice(0, 4).map((c) => h('li', {}, h('button', { type: 'button', onclick: () => go('cv', c.section) }, c.label))))
        ),
        h('div', { class: 'row' }, btn(L('Mon CV', 'My CV'), () => go('cv'), '', 'cv'), btn(L('Ma lettre', 'My letter'), () => go('lettre'), '', 'mail'), importCvControl(),
          FEATURES.studio && btn('Studio', () => go('studio'), '', 'palette'), FEATURES.assistant && btn(L('Analyser un CV', 'Analyse a CV'), () => go('assistant'), '', 'wand'))
      )),
    tracking,
    h('section', { class: 'block' }, h('h2', {}, L('Documents récents', 'Recent documents')),
      st.documents.length ? h('ul', { class: 'rows' }, st.documents.slice(0, 4).map((d) => h('li', {}, h('button', { type: 'button', onclick: () => go('documents') }, h('strong', {}, d.name), h('span', {}, docTypeLabel(d.type)), h('time', {}, formatDate(d.createdAt, IN.lang, true)))))) : h('p', { class: 'muted' }, L('Vos exports apparaîtront ici.', 'Your exports will appear here.'))),
    (!Account.user && str(p.fullName) && backupAge > 14) && h('div', { class: 'notice' }, h('span', {}, L('Vos données n’existent que dans ce navigateur. Téléchargez une sauvegarde, ou créez un compte.', 'Your data only exists in this browser. Download a backup, or create an account.')), btn(L('Sauvegarder', 'Back up'), () => { exportBackup(); render(true); }, '', 'download'))
  ]);
};

/* ---------- Éditeur de CV ---------- */
const openSections = new Set(['infos']);
const thumbCache = {};
function templateThumb(key) {
  const ck = key + S().cv.lang;
  if (!thumbCache[ck]) thumbCache[ck] = Engine.svg(layoutCV(SAMPLE_PROFILE, Object.assign(defaultState().cv, { template: key, lang: S().cv.lang }), {}).doc, 0, { label: key });
  return thumbCache[ck];
}
function listEditor({ items, empty, addLabel, make, row, onChange }) {
  const wrap = h('div', { class: 'list' });
  const draw = (focus) => {
    replace(wrap,
      !items.length && h('p', { class: 'muted' }, empty),
      items.map((it, i) => h('div', { class: 'item' },
        h('div', { class: 'item-tools' },
          h('button', { type: 'button', class: 'btn icon ghost', disabled: i === 0, 'aria-label': L('Monter', 'Move up'), onclick: () => { items.splice(i - 1, 0, items.splice(i, 1)[0]); changed(); } }, icon('up')),
          h('button', { type: 'button', class: 'btn icon ghost', disabled: i === items.length - 1, 'aria-label': L('Descendre', 'Move down'), onclick: () => { items.splice(i + 1, 0, items.splice(i, 1)[0]); changed(); } }, icon('down')),
          h('button', { type: 'button', class: 'btn icon ghost', 'aria-label': L('Supprimer', 'Delete'), onclick: () => { const [gone] = items.splice(i, 1); changed(); toast(L('Élément supprimé.', 'Item deleted.'), { action: L('Annuler', 'Undo'), onAction: () => { items.splice(i, 0, gone); changed(); } }); } }, icon('trash'))),
        row(it, i))),
      btn(addLabel, () => { items.push(make()); changed(true); }, 'add', 'plus'));
    if (focus) { const all = wrap.querySelectorAll('.item'); const el = all[all.length - 1]; if (el) el.querySelector('input,textarea,select').focus(); }
  };
  const changed = (focus) => { Store.touch(); draw(focus); onChange(); };
  draw(); return wrap;
}
function tagEditor(items, { placeholder, label, make, text, extra, onChange }) {
  const wrap = h('div', {}); const input = h('input', { type: 'text', placeholder, 'aria-label': label, enterKeyHint: 'done' });
  const chips = h('div', { class: 'tags' });
  const draw = () => replace(chips, items.map((it, i) => h('span', { class: 'tag' }, text(it), extra && extra(it, () => { Store.touch(); onChange(); }), h('button', { type: 'button', 'aria-label': L('Retirer ', 'Remove ') + text(it), onclick: () => { items.splice(i, 1); Store.touch(); draw(); onChange(); } }, '×'))));
  const add = () => {
    const values = input.value.split(/[,;\n]+/).map(str).filter(Boolean);
    let n = 0; for (const v of values) if (!items.some((it) => deburr(text(it)) === deburr(v))) { items.push(make(v)); n++; }
    input.value = ''; if (n) { Store.touch(); draw(); onChange(); }
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
  input.addEventListener('blur', add);
  draw(); append(wrap, [chips, h('div', { class: 'tag-input' }, input, btn(L('Ajouter', 'Add'), add))]); return wrap;
}
function summaryIdeas(p) {
  const job = str(p.jobTitle) || L('[votre métier]', '[your job]'); const exp = p.experiences.find((e) => str(e.title));
  const skills = p.skills.map((s) => str(s.name)).filter(Boolean).slice(0, 3).join(', ');
  const en = S().cv.lang === 'en';
  const where = exp ? (en ? ` with experience as ${exp.title}${exp.company ? ' at ' + exp.company : ''}` : `, avec une expérience : ${exp.title}${exp.company ? ' chez ' + exp.company : ''}`) : '';
  return en ? [
    `${job}${where}.${skills ? ` Key skills: ${skills}.` : ''} I am looking for a role where I can deliver concrete results and keep learning.`,
    `Motivated ${job.toLowerCase()}${where}. I am organised, reliable and enjoy working in a team.${skills ? ` I work with ${skills}.` : ''}`,
    `Entry-level ${job.toLowerCase()} eager to put recent training into practice.${skills ? ` Skills: ${skills}.` : ''} Available to learn quickly and contribute.`
  ] : [
    `${job}${where}.${skills ? ` Compétences principales : ${skills}.` : ''} Je recherche un poste où apporter des résultats concrets et continuer à progresser.`,
    `Profil motivé au poste de ${job.toLowerCase()}${where}. Sens de l’organisation, fiabilité et goût du travail en équipe.${skills ? ` Je maîtrise ${skills}.` : ''}`,
    `En début de parcours, je souhaite mettre ma formation en pratique comme ${job.toLowerCase()}.${skills ? ` Compétences : ${skills}.` : ''} Capacité à apprendre vite et envie de contribuer.`
  ];
}

IN.views.cv = (main, param) => {
  const p = S().profile, cv = S().cv;
  let pane = param === 'apercu' ? 'view' : param === 'design' ? 'design' : 'edit';
  const preview = h('div', { class: 'sheets' }), checksBox = h('div', { class: 'checks' }), info = h('span', { class: 'muted', 'aria-live': 'polite' });
  const statuses = [];
  const refreshNow = () => {
    const { result, checks } = cvIssues(); Engine.preview(preview, result.doc);
    const n = result.doc.pages.length;
    info.textContent = L(`${n} page${n > 1 ? 's' : ''} A4, identique au PDF`, `${n} A4 page${n > 1 ? 's' : ''}, identical to the PDF`) + (result.scale < 1 ? L(' (mise en page resserrée)', ' (tightened layout)') : '');
    const open = checks.filter((c) => !c.ok);
    replace(checksBox, h('h2', { class: 'sub' }, open.length ? L(`À vérifier avant l’envoi (${open.length})`, `Check before sending (${open.length})`) : L('Tous les points sont vérifiés', 'All checks passed')),
      open.length ? h('ul', {}, open.map((c) => h('li', { class: c.level }, h('button', { type: 'button', onclick: () => showSection(c.section) }, c.label)))) : h('p', { class: 'muted' }, L('Relisez tout de même les dates et l’orthographe.', 'Still, proofread dates and spelling.')));
    statuses.forEach((f) => f());
  };
  const refresh = debounce(() => { if (preview.isConnected) refreshNow(); }, 160);

  const section = (id, title, status, ...content) => {
    const st = h('span', { class: 'sec-status' }); const upd = () => { const [t, ok] = status(); st.textContent = t; st.classList.toggle('ok', !!ok); };
    statuses.push(upd);
    const d = h('details', { class: 'sec', id: 'sec-' + id, open: openSections.has(id) }, h('summary', {}, h('span', { class: 'sec-title' }, title), st), h('div', { class: 'sec-body' }, content));
    d.addEventListener('toggle', () => (d.open ? openSections.add(id) : openSections.delete(id)));
    return d;
  };
  const count = (n) => () => [n() ? String(n()) : L('Vide', 'Empty'), n() > 0];
  const grid = (...c) => h('div', { class: 'grid' }, c);

  const photoBox = h('div', { class: 'photo-box' });
  const drawPhoto = () => {
    const a = Store.asset(p.photoId);
    const file = h('input', { type: 'file', accept: 'image/*', class: 'sr', 'aria-label': L('Choisir une photo', 'Choose a photo'), onchange: async (e) => { try { const img = await readImage(e.target.files[0], 600); p.photoId = Store.addAsset(img.src, img.w, img.h); cv.showPhoto = true; Store.touch(); drawPhoto(); refresh(); } catch (err) { fail(err); } } });
    replace(photoBox, h('div', { class: 'avatar' }, a ? h('img', { src: a.src, alt: L('Votre photo', 'Your photo') }) : icon('cv')),
      h('div', { class: 'row' }, h('label', { class: 'btn' }, icon('upload'), a ? L('Changer la photo', 'Change photo') : L('Ajouter une photo', 'Add a photo'), file),
        a && btn(L('Retirer', 'Remove'), () => { const old = p.photoId; p.photoId = ''; const backup = a; Store.touch(); drawPhoto(); refresh(); toast(L('Photo retirée.', 'Photo removed.'), { action: L('Annuler', 'Undo'), onAction: () => { S().assets[old] = backup; p.photoId = old; Store.touch(); drawPhoto(); refresh(); } }); }, 'ghost')),
      field(L('Afficher la photo sur le CV', 'Show photo on the CV'), cv, 'showPhoto', { type: 'checkbox' }));
  };
  drawPhoto();

  const summaryField = field(L('Votre profil en quelques phrases', 'Your profile in a few sentences'), p, 'summary', { rows: 5, wide: true, hint: L('Qui vous êtes, ce que vous savez faire, ce que vous cherchez.', 'Who you are, what you can do, what you want.') });

  const editPane = h('div', { class: 'pane pane-edit' },
    h('div', { class: 'import-row' }, h('span', {}, L('Vous avez déjà un CV (PDF ou Word) ?', 'Already have a CV (PDF or Word)?')), importCvControl('sm')),
    section('infos', L('Informations personnelles', 'Personal details'), () => { const ok = str(p.fullName) && (isEmail(p.email) || str(p.phone)); return [ok ? L('Complété', 'Done') : L('À compléter', 'To do'), ok]; },
      photoBox,
      grid(field(L('Nom complet', 'Full name'), p, 'fullName', { required: true, autocomplete: 'name', placeholder: 'Aya Konan' }), field(L('Poste recherché', 'Target job'), p, 'jobTitle', { placeholder: L('Assistante de gestion', 'Office assistant') }),
        field('E-mail', p, 'email', { type: 'email', autocomplete: 'email' }), field(L('Téléphone', 'Phone'), p, 'phone', { type: 'tel', autocomplete: 'tel', placeholder: '+225 …' }),
        field(L('Adresse ou ville', 'Address or city'), p, 'address', { placeholder: 'Abidjan, Côte d’Ivoire' }), field(L('Nationalité', 'Nationality'), p, 'nationality', { list: 'nationalities' }),
        field(L('Date de naissance (facultatif)', 'Date of birth (optional)'), p, 'birthDate', { type: 'date' }), field(L('Permis ou véhicule', 'Driving licence'), p, 'license', { placeholder: L('Permis B', 'Class B') }),
        field('LinkedIn', p, 'linkedin', { placeholder: 'linkedin.com/in/…' }), field(L('Site ou portfolio', 'Website or portfolio'), p, 'website'),
        field(L('Disponibilité', 'Availability'), p, 'availability', { placeholder: L('Immédiate', 'Immediate') }), field(L('Prétentions (facultatif)', 'Expected salary (optional)'), p, 'salary')),
      h('datalist', { id: 'nationalities' }, NATIONALITIES.map(([v, t]) => h('option', { value: v }, t))),
      h('fieldset', { class: 'privacy' }, h('legend', {}, L('Ce qui apparaît sur le CV', 'What appears on the CV')),
        field(L('Téléphone', 'Phone'), cv, 'showPhone', { type: 'checkbox' }), field(L('Date de naissance', 'Date of birth'), cv, 'showBirth', { type: 'checkbox' }), field(L('Âge', 'Age'), cv, 'showAge', { type: 'checkbox' }), field(L('Nom en capitales', 'Name in capitals'), cv, 'nameCaps', { type: 'checkbox' }))),
    section('resume', L('Profil', 'Profile'), () => [str(p.summary) ? L(`${str(p.summary).length} caractères`, `${str(p.summary).length} characters`) : L('Vide', 'Empty'), str(p.summary).length >= 80],
      summaryField,
      btn(L('Proposer un point de départ', 'Suggest a starting point'), () => modal(L('Choisissez une base, puis adaptez-la', 'Pick a draft, then adapt it'), (body, foot, close) => {
        append(body, summaryIdeas(p).map((t) => h('button', { type: 'button', class: 'choice', onclick: () => { const old = p.summary; p.summary = t; summaryField.querySelector('textarea').value = t; Store.touch(); refresh(); close(); if (str(old)) toast(L('Profil remplacé.', 'Profile replaced.'), { action: L('Annuler', 'Undo'), onAction: () => { p.summary = old; summaryField.querySelector('textarea').value = old; Store.touch(); refresh(); } }); } }, t)));
        append(body, h('p', { class: 'muted' }, L('Ces phrases sont des modèles construits avec vos informations, pas une rédaction par IA. Vérifiez qu’elles sont vraies.', 'These are templates filled with your information, not AI writing. Make sure they are true.')));
      }), '', 'wand')),
    section('exp', L('Expériences', 'Experience'), count(() => p.experiences.filter((e) => str(e.title)).length),
      listEditor({ items: p.experiences, onChange: refresh, empty: L('Emplois, stages, bénévolat, projets : tout compte.', 'Jobs, internships, volunteering, projects: all count.'), addLabel: L('Ajouter une expérience', 'Add experience'),
        make: () => ({ id: uid('x'), title: '', company: '', location: '', start: '', end: '', current: false, description: '' }),
        row: (e) => {
          const end = field(L('Fin', 'End'), e, 'end', { placeholder: '2025', disabled: e.current });
          return grid(field(L('Poste', 'Job title'), e, 'title'), field(L('Entreprise', 'Company'), e, 'company'), field(L('Début', 'Start'), e, 'start', { placeholder: L('Janv. 2024', 'Jan 2024') }), end,
            field(L('Lieu', 'Location'), e, 'location'), field(L('Poste actuel', 'Current job'), e, 'current', { type: 'checkbox', onChange: (v) => { end.querySelector('input').disabled = v; } }),
            field(L('Missions et résultats', 'Tasks and results'), e, 'description', { rows: 4, wide: true, hint: L('Une ligne par point. Commencez par un verbe : géré, créé, formé, réduit…', 'One line per point. Start with a verb: managed, built, trained, reduced…') }));
        } })),
    section('edu', L('Formations', 'Education'), count(() => p.educations.filter((e) => str(e.degree) || str(e.school)).length),
      listEditor({ items: p.educations, onChange: refresh, empty: L('Diplômes et formations.', 'Degrees and courses.'), addLabel: L('Ajouter une formation', 'Add education'), make: () => ({ id: uid('e'), degree: '', school: '', location: '', period: '', description: '' }),
        row: (e) => grid(field(L('Diplôme', 'Degree'), e, 'degree'), field(L('Établissement', 'School'), e, 'school'), field(L('Période', 'Period'), e, 'period', { placeholder: '2021 – 2024' }), field(L('Lieu', 'Location'), e, 'location'), field(L('Détails (facultatif)', 'Details (optional)'), e, 'description', { rows: 2, wide: true })) })),
    section('skills', L('Compétences', 'Skills'), count(() => p.skills.length),
      tagEditor(p.skills, { label: L('Nouvelle compétence', 'New skill'), placeholder: L('Excel, vente, Photoshop… puis Entrée', 'Excel, sales, Photoshop… then Enter'), onChange: refresh, make: (v) => ({ id: uid('s'), name: v, level: 75 }), text: (s) => s.name,
        extra: (s, done) => h('select', { 'aria-label': L('Niveau de ', 'Level of ') + s.name, value: String(levelBucket(s.level)[0]), onchange: (e) => { s.level = +e.target.value; done(); } }, SKILL_LEVELS.map((l) => h('option', { value: l[0] }, L(l[1], l[2])))) }),
      field(L('Afficher le niveau sur le CV', 'Show levels on the CV'), cv, 'showLevels', { type: 'checkbox' })),
    section('lang', L('Langues', 'Languages'), count(() => p.languages.filter((l) => str(l.name)).length),
      h('datalist', { id: 'languages' }, ['Français', 'Anglais', 'Dioula', 'Baoulé', 'Bété', 'Sénoufo', 'Espagnol', 'Allemand', 'Arabe', 'Chinois', 'Portugais'].map((v) => h('option', { value: v }))),
      listEditor({ items: p.languages, onChange: refresh, empty: L('Langues parlées et niveau.', 'Languages and level.'), addLabel: L('Ajouter une langue', 'Add language'), make: () => ({ id: uid('l'), name: '', level: 'Courant' }),
        row: (l) => grid(field(L('Langue', 'Language'), l, 'name', { list: 'languages' }), field(L('Niveau', 'Level'), l, 'level', { options: LANG_LEVELS.map((x) => [x[0], L(x[0], x[1])]) })) })),
    section('certs', L('Certifications', 'Certifications'), count(() => p.certifications.filter((c) => str(c.name)).length),
      listEditor({ items: p.certifications, onChange: refresh, empty: L('Certificats et attestations (facultatif).', 'Certificates (optional).'), addLabel: L('Ajouter une certification', 'Add certification'), make: () => ({ id: uid('k'), name: '', issuer: '', year: '' }),
        row: (c) => grid(field(L('Intitulé', 'Name'), c, 'name'), field(L('Organisme', 'Issuer'), c, 'issuer'), field(L('Année', 'Year'), c, 'year')) })),
    section('int', L('Centres d’intérêt et références', 'Interests and references'), count(() => p.interests.length),
      tagEditor(p.interests, { label: L('Nouveau centre d’intérêt', 'New interest'), placeholder: L('Football, lecture… puis Entrée', 'Football, reading… then Enter'), onChange: refresh, make: (v) => v, text: (v) => v }),
      field(L('Références (facultatif)', 'References (optional)'), p, 'references', { rows: 2, wide: true, hint: L('Demandez l’accord de la personne avant d’ajouter son contact.', 'Ask permission before listing someone’s contact.') })));

  const tplGrid = h('div', { class: 'tpl-grid' });
  const drawTpl = () => replace(tplGrid, Object.entries(CV_TEMPLATES).map(([k, t]) => {
    const locked = tplLocked(k);
    const b = h('button', { type: 'button', class: 'tpl' + (cv.template === k ? ' on' : '') + (locked ? ' locked' : ''), 'aria-pressed': cv.template === k ? 'true' : 'false', onclick: () => {
      if (locked) return toast(L(`Ce modèle fait partie de la formule ${Plan.need(tplTier(k))}.`, `This template is part of the ${Plan.need(tplTier(k))} plan.`), { action: L('Voir les formules', 'View plans'), onAction: () => Plan.plans() });
      cv.template = k; Store.touch(); drawTpl(); refresh(); } });
    b.innerHTML = templateThumb(k); b.append(h('span', {}, L(t.fr, t.en), locked && h('em', { class: 'tpl-tag' }, Plan.need(tplTier(k))))); return b;
  }));
  const swatches = h('div', { class: 'swatches', role: 'group', 'aria-label': L('Couleur du CV', 'CV colour') });
  const drawSw = () => replace(swatches, ['', '#14213d', '#0b6e99', '#0f6b62', '#2f6b3a', '#5b2fc4', '#9c2a52', '#9b1c1c', '#7a4b12', '#33384a'].map((c) => h('button', { type: 'button', class: (cv.accent === c ? 'on ' : '') + (c ? '' : 'auto'), style: c ? `background:${c}` : '', 'aria-label': c || L('Auto : couleur du modèle', 'Auto: template colour'), 'aria-pressed': cv.accent === c ? 'true' : 'false', onclick: () => { cv.accent = c; Store.touch(); drawSw(); refresh(); } }, c ? '' : L('Auto', 'Auto'))));
  drawTpl(); drawSw();
  const designPane = h('div', { class: 'pane pane-design' },
    grid(field(L('Nombre de pages', 'Page count'), cv, 'pages', { options: [['auto', L('Automatique', 'Automatic')], ['1', '1 page'], ['2', '2 pages'], ['3', '3 pages']] }),
      field(L('Langue des titres du CV', 'CV heading language'), cv, 'lang', { options: [['fr', 'Français'], ['en', 'English']], onChange: () => drawTpl() })),
    h('div', { class: 'lab' }, L('Couleur', 'Colour')), swatches, h('div', { class: 'lab' }, L('Modèle', 'Template')), tplGrid);

  const copyBtn = btn(L('Enregistrer une copie', 'Save a copy'), () => { if (!str(p.fullName)) return toast(L('Ajoutez d’abord votre nom.', 'Add your name first.'), { type: 'error' }); if (!Plan.cvRoom()) return Docs.cvFull(); const name = h('input', { type: 'text', value: `CV ${p.jobTitle || p.fullName}` }); modal(L('Enregistrer une copie', 'Save a copy'), (b, f, close) => { append(b, h('label', { class: 'field' }, h('span', { class: 'lab' }, L('Nom de la copie', 'Copy name')), name)); append(f, btn(L('Enregistrer la copie', 'Save copy'), () => { if (!Docs.cv(str(name.value) || 'CV')) { close(); return Docs.cvFull(); } Store.log(L('Copie du CV enregistrée', 'CV copy saved')); close(); toast(L('Copie enregistrée dans « Mes documents ».', 'Copy saved in “My documents”.')); }, 'primary')); }); }, '', 'folder');
  const viewPane = h('div', { class: 'pane pane-view' },
    h('div', { class: 'preview-head' }, h('h2', { class: 'sub' }, L('Aperçu de votre CV', 'Your CV preview')), h('p', { class: 'muted' }, L('C’est exactement ce que vous allez télécharger.', 'This is exactly what you will download.'))),
    h('div', { class: 'export-bar' }, btn(L('Télécharger le PDF', 'Download PDF'), () => exportCV('pdf'), 'primary', 'download'), btn('Word', () => exportCV('docx'), '', 'download'), btn(L('Autres formats', 'Other formats'), () => formatsModal(), '', 'more'), btn(L('Partager', 'Share'), () => exportCV('pdf', true), '', 'share'), copyBtn),
    info, preview, checksBox);

  const split = h('div', { class: 'split', 'data-pane': pane });
  const stepHint = h('p', { class: 'step-hint' });
  const hints = { edit: L('Remplissez vos informations, une rubrique après l’autre. Votre CV se met à jour tout seul dans l’aperçu.', 'Fill in your details one section at a time. Your CV updates by itself in the preview.'), design: L('Choisissez un modèle et une couleur. L’aperçu change tout de suite.', 'Pick a template and a colour. The preview changes right away.'), view: '' };
  const setHint = (v) => { stepHint.textContent = hints[v] || ''; stepHint.hidden = !hints[v]; };
  const tabs = segmented([['edit', L('1. Mes infos', '1. My details')], ['design', L('2. Modèle', '2. Template')], ['view', L('3. Aperçu', '3. Preview')]], pane, (v) => { split.dataset.pane = v; pane = v; setHint(v); window.scrollTo(0, 0); }, L('Étapes du CV', 'CV steps'));
  tabs.classList.add('cv-tabs'); setHint(pane);
  const goStep = (i) => () => tabs.querySelectorAll('button')[i].click();
  editPane.append(h('div', { class: 'next-step' }, btn(L('Étape suivante : choisir le modèle', 'Next: pick the template'), goStep(1), 'primary', 'arrow-right')));
  designPane.append(h('div', { class: 'next-step to-view' }, btn(L('Étape suivante : voir l’aperçu', 'Next: see the preview'), goStep(2), 'primary', 'arrow-right')));
  const showSection = (id) => {
    const target = id === 'design' ? 'design' : 'edit'; split.dataset.pane = target; tabs.querySelectorAll('button')[target === 'design' ? 1 : 0].click();
    const d = document.getElementById('sec-' + id); if (d) { d.open = true; d.scrollIntoView({ block: 'start', behavior: 'smooth' }); const i = d.querySelector('.sec-body input:not([type=file]):not([type=checkbox]),.sec-body textarea'); if (i) i.focus({ preventScroll: true }); }
  };
  append(split, [h('div', { class: 'col-form' }, editPane, designPane), viewPane]);
  split.addEventListener('input', refresh); split.addEventListener('change', refresh);
  append(main, [pageHead(L('Mon CV', 'My CV'), L('Chaque modification est enregistrée et visible dans l’aperçu.', 'Every change is saved and shown in the preview.')),
  tabs, stepHint, split]);
  refreshNow();
  if (param === 'apercu') setTimeout(() => tabs.querySelectorAll('button')[2].click(), 0);
  if (param && !['apercu', 'design'].includes(param)) setTimeout(() => showSection(param), 30);
};

/* ===== 06-letter.js ===== */
/* Lettre de motivation : texte construit avec les informations réelles, entièrement modifiable. */
const LETTER_TYPES = [['emploi', 'Réponse à une offre', 'Job offer'], ['spontanee', 'Candidature spontanée', 'Speculative application'], ['stage', 'Demande de stage', 'Internship'], ['alternance', 'Alternance', 'Apprenticeship'], ['formation', 'Entrée en formation', 'Training programme'], ['interne', 'Candidature interne', 'Internal application'], ['reconversion', 'Reconversion', 'Career change'], ['international', 'Candidature internationale', 'International application']];
const LETTER_ROLES = ['', 'Directeur', 'Directrice', 'Directeur général', 'Directrice générale', 'Directeur des ressources humaines', 'Directrice des ressources humaines', 'Responsable des ressources humaines', 'Responsable du recrutement', 'Responsable du service', 'Chef de service', 'Cheffe de service', 'Chef d’agence', 'Directeur d’agence', 'Directrice d’agence', 'Responsable administratif', 'Responsable administrative', 'Responsable du personnel', 'Chargé de recrutement', 'Chargée de recrutement', 'Manager', 'Responsable de formation', 'Responsable des admissions', 'Directeur d’établissement', 'Directrice d’établissement', 'Gérant', 'Gérante'];
const LETTER_STYLES = {
  classique: { fr: 'Classique', en: 'Classic', f: 'serif', accent: '#1f1f24', head: 'left' }, moderne: { fr: 'Moderne', en: 'Modern', f: 'sans', accent: '#0e6f8f', head: 'rule' },
  corporate: { fr: 'Corporate', en: 'Corporate', f: 'sans', accent: '#14264a', head: 'band' }, startup: { fr: 'Startup', en: 'Startup', f: 'sans', accent: '#5b2fc4', head: 'bar' },
  elegant: { fr: 'Élégant', en: 'Elegant', f: 'serif', accent: '#7d6129', head: 'center' }, minimaliste: { fr: 'Minimaliste', en: 'Minimal', f: 'sans', accent: '#33363f', head: 'left' },
  premium: { fr: 'Premium', en: 'Premium', f: 'serif', accent: '#5c3d1e', head: 'band' }, international: { fr: 'International', en: 'International', f: 'sans', accent: '#0a5e80', head: 'bar' }
};
/* « de » + nom : gère l’élision (d’Orange) et les articles (du, des). */
function de(x) {
  x = str(x); if (/^le /i.test(x)) return 'du ' + x.slice(3); if (/^les /i.test(x)) return 'des ' + x.slice(4);
  return /^[aàâeéèêëiîïoôuùûœ]/i.test(x) || /^h[ôoée]/.test(x) ? 'd’' + x : 'de ' + x;
}
/* « Assistante de gestion » prend une minuscule au milieu d’une phrase ; « Community Manager » ou « DRH » restent tels quels. */
function inSentence(t) {
  t = str(t); const [first, ...rest] = t.split(/\s+/);
  return /^\p{Lu}\p{Ll}/u.test(first || '') && !rest.some((w) => /^\p{Lu}\p{Ll}/u.test(w)) ? t.charAt(0).toLocaleLowerCase('fr') + t.slice(1) : t;
}
const sentence = (t) => { t = str(t); return !t ? '' : /[.!?…]$/.test(t) ? t : t + '.'; };
const listJoin = (a, and) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${and} ` + a[a.length - 1]);
function salutation(role, en) {
  if (en) return 'Dear Sir or Madam';
  role = str(role);
  if (/^(Directrice|Cheffe|Chargée|Gérante|Responsable administrative)/.test(role)) return 'Madame la ' + role;
  if (/^(Directeur|Chef |Chargé |Gérant|Responsable administratif)/.test(role)) return 'Monsieur le ' + role;
  return 'Madame, Monsieur';
}
function skillsInOffer(offer, skills) { const o = ' ' + deburr(offer).replace(/[^a-z0-9+#]+/g, ' ') + ' '; return skills.filter((s) => { const k = deburr(s).replace(/[^a-z0-9+#]+/g, ' ').trim(); return k && o.includes(' ' + k + ' '); }); }

function generateLetterBody(l, p) {
  const en = l.lang === 'en'; const co = str(l.company), job = str(l.job), role = inSentence(job);
  const exp = p.experiences.find((e) => str(e.title)); const edu = p.educations.find((e) => str(e.degree));
  const skills = p.skills.map((s) => str(s.name)).filter(Boolean);
  const matched = str(l.offer) ? skillsInOffer(l.offer, skills) : [];
  const raw = str(l.strengths);
  const isSentence = /[.!?]\s*$|^(je|j’|j'|i |my )/i.test(raw);
  const strengthList = raw && !isSentence ? raw.split(/[,;\n]+/).map(str).filter(Boolean) : (!raw ? skills.slice(0, 5) : []);
  const sal = salutation(l.role, en);
  const intro = en ? {
    emploi: `I am writing to apply for the position of ${job} at ${co}.`, spontanee: `I would like to submit a speculative application for a ${job} position at ${co}.`,
    stage: `I am looking for an internship as ${job} and would be keen to complete it at ${co}.`, alternance: `I would like to apply for an apprenticeship as ${job} at ${co}.`,
    formation: `I wish to apply to the ${job} programme offered by ${co} in order to develop my skills.`, interne: `As a current member of ${co}, I would like to apply for the position of ${job}.`,
    reconversion: `I am changing career towards the ${job} profession and would like to apply to ${co}.`, international: `I am applying for the position of ${job} at ${co} as part of an international career plan.`
  } : {
    emploi: `Votre offre pour le poste ${de(role)} a retenu toute mon attention et je vous propose ma candidature.`, spontanee: `Je me permets de vous adresser ma candidature spontanée pour un poste ${de(role)} au sein ${de(co)}.`,
    stage: `Je recherche un stage en tant que ${role} et souhaite l’effectuer au sein ${de(co)}.`, alternance: `Je souhaite préparer ma formation en alternance comme ${role} au sein ${de(co)}.`,
    formation: `Je souhaite intégrer la formation « ${job} » proposée par ${co} afin de développer mes compétences et de construire mon projet professionnel.`, interne: `Déjà membre ${de(co)}, je souhaite vous soumettre ma candidature au poste ${de(role)}.`,
    reconversion: `Je réoriente mon projet professionnel vers le métier ${de(role)} et je vous propose ma candidature au sein ${de(co)}.`, international: `Je vous propose ma candidature au poste ${de(role)} au sein ${de(co)}, dans le cadre d’un projet professionnel à dimension internationale.`
  };
  let background = '';
  if (exp) background = en ? `My experience as ${exp.title}${str(exp.company) ? ' at ' + exp.company : ''}${edu ? `, together with my studies (${edu.degree}),` : ''} has given me a practical grounding for this role.` : `Mon expérience ${de(inSentence(exp.title))}${str(exp.company) ? ' chez ' + exp.company : ''}${edu ? `, complétée par ma formation (${edu.degree}),` : ''} m’a donné des bases concrètes pour ce poste.`;
  else if (edu) background = en ? `My studies (${edu.degree}${str(edu.school) ? ', ' + edu.school : ''}) have given me a sound grounding.` : `Ma formation (${edu.degree}${str(edu.school) ? ', ' + edu.school : ''}) m’a permis d’acquérir des bases utiles pour ce poste.`;
  const strengths = isSentence ? sentence(raw) : strengthList.length ? (en ? `In particular, I can rely on the following strengths: ${listJoin(strengthList, 'and')}.` : `Je peux notamment m’appuyer sur les atouts suivants : ${listJoin(strengthList, 'et')}.`) : '';
  const fit = matched.length ? (en ? `Your advertisement mentions ${listJoin(matched.slice(0, 4), 'and')}, which are part of my skills.` : `Votre annonce mentionne ${listJoin(matched.slice(0, 4), 'et')}, que je compte parmi mes compétences.`) : '';
  const avail = str(p.availability) ? (en ? `Availability: ${sentence(p.availability)}` : `Ma disponibilité : ${sentence(p.availability.charAt(0).toLowerCase() + p.availability.slice(1))}`) : '';
  const meet = en ? 'I would welcome the opportunity to discuss my application with you in an interview.' : 'C’est avec plaisir que j’échangerai avec vous sur ma candidature lors d’un entretien.';
  const end = en ? 'Thank you for your consideration.\n\nYours faithfully,' : `Je vous prie d’agréer, ${sal}, l’expression de mes salutations distinguées.`;
  let parts;
  if (l.tone === 'courte') parts = [intro[l.type], sentence(l.why), strengths, [avail, meet].filter(Boolean).join(' ')];
  else if (l.tone === 'percutante') parts = [intro[l.type], [strengths, fit].filter(Boolean).join(' '), background, sentence(l.why), en ? `I am ready to put this to work for ${co} from the start. ${avail}` : `Je souhaite mettre cet engagement au service ${de(co)} dès ma prise de fonction. ${avail}`, meet];
  else parts = [intro[l.type], background, sentence(l.why), strengths, fit, avail, meet];
  return [sal + ',', ...parts.map(str).filter(Boolean), end].join('\n\n');
}
const letterSig = (l) => [l.company, l.job, l.type, l.tone, l.lang, l.role, l.why, l.strengths, l.offer].map(str).join('|');
function letterSender() {
  const l = S().letter, p = S().profile;
  return { name: str(l.senderName) || str(p.fullName), contact: str(l.senderContact) || [p.address, p.phone, p.email].map(str).filter(Boolean).join('\n') };
}
function letterModel() {
  const l = S().letter; const en = l.lang === 'en'; const who = letterSender();
  const date = l.date ? formatDate(l.date, l.lang) : '';
  const type = l.type;
  const subjectText = en ? { stage: 'Internship application', alternance: 'Apprenticeship application', formation: 'Application to your programme', spontanee: 'Speculative application' }[type] || 'Job application'
    : { stage: 'Demande de stage', alternance: 'Candidature en alternance', formation: 'Demande d’admission', spontanee: 'Candidature spontanée' }[type] || 'Candidature';
  const custom = str(l.subject);
  return {
    en, who,
    to: [str(l.recipient), str(l.role), str(l.company)].filter(Boolean),
    dateLine: date ? (str(l.city) ? (en ? `${l.city}, ${date}` : `${l.city}, le ${date}`) : (en ? date : `Le ${date}`)) : str(l.city),
    subject: custom ? (/^(objet|subject)\s*:/i.test(custom) ? custom : (en ? 'Subject: ' : 'Objet : ') + custom)
      : (str(l.job) ? (en ? `Subject: ${subjectText}, ${l.job}` : `Objet : ${subjectText.toLocaleLowerCase('fr').replace(/^./, (c) => c.toUpperCase())}, ${l.job}`) : ''),
    ref: str(l.ref), attachments: str(l.attachments), signature: str(l.signature) || who.name,
    body: str(l.body)
  };
}
function buildLetter(m, style, s) {
  const T = style; const W = A4.w, H = A4.h, M = 62; const ink = '#1d1f27';
  const st = (size, wt = 400, c = ink, extra) => Object.assign({ f: T.f, size: size * s, wt, c }, extra);
  const doc = Engine.doc(W, H, (ops) => { ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }); if (T.head === 'bar') ops.push({ t: 'rect', x: 0, y: 0, w: 12, h: H, fill: T.accent }); });
  const fl = new Flow(doc, { x: M, w: W - M * 2, top: 54, bottom: H - 54 }); const ops = doc.page(0);
  const contact = m.who.contact.split('\n').map(str).filter(Boolean);
  if (T.head === 'band') {
    const at = ops.length; fl.y = 30;
    fl.text(m.who.name, st(19, 700, '#ffffff')); fl.y += 4; fl.text(contact.join('   |   '), st(9.2, 400, '#ffffff'));
    const bh = Math.max(fl.y + 26, 82);
    ops.splice(at, 0, { t: 'rect', x: 0, y: 0, w: W, h: bh, fill: T.accent });
    fl.y = bh + 28;
  } else {
    const align = T.head === 'center' ? 'center' : undefined;
    fl.text(m.who.name, st(T.head === 'center' ? 19 : 14, 700, T.accent), { align });
    if (T.head === 'center') fl.text(contact.join('   |   '), st(9.2, 400, '#575c6b'), { align });
    else for (const c of contact) fl.text(c, st(9.6, 400, '#4a4f5e'));
    if (T.head === 'rule' || T.head === 'center') { fl.ops().push({ t: 'line', x1: M, y1: fl.y + 8, x2: W - M, y2: fl.y + 8, stroke: T.accent, sw: T.head === 'rule' ? 1.6 : 0.7 }); fl.y += 10; }
    fl.y += 20 * s;
  }
  const right = (t, o) => { const w = fl.w, x = fl.x; fl.x = W - M - 220; fl.w = 220; fl.text(t, o); fl.w = w; fl.x = x; };
  for (const [i, t] of m.to.entries()) right(t, st(10.4, i === m.to.length - 1 ? 700 : 400));
  if (m.dateLine) { fl.y += 12 * s; right(m.dateLine, st(10, 400, '#4a4f5e')); }
  fl.y += 22 * s;
  if (m.subject) { fl.text(m.subject, st(10.8, 700, T.accent)); fl.y += m.ref ? 2 * s : 16 * s; }
  if (m.ref) { fl.text(m.en ? `Ref.: ${m.ref}` : `Réf. : ${m.ref}`, st(9.6, 400, '#4a4f5e')); fl.y += 14 * s; }
  const paras = m.body ? m.body.split(/\n\s*\n/) : [IN.lang === 'en' ? 'Your letter will appear here. Fill in the company and role, then choose “Write the letter”.' : 'Votre lettre apparaîtra ici. Indiquez l’entreprise et le poste, puis choisissez « Rédiger la lettre ».'];
  for (const para of paras) { fl.ensure(st(10.5).size * 3); fl.text(para, st(10.5, 400, m.body ? ink : '#8a8f9c'), { lh: 1.52 }); fl.y += 9 * s; }
  if (m.body && m.signature) { fl.ensure(50 * s); fl.y += 18 * s; right(m.signature, st(11, 700)); }
  if (m.body && m.attachments) { fl.ensure(30 * s); fl.y += 14 * s; fl.text(m.en ? `Enclosed: ${m.attachments}` : `P.J. : ${m.attachments}`, st(9.4, 400, '#4a4f5e')); }
  return doc;
}
function layoutLetter() {
  const m = letterModel(); const T = LETTER_STYLES[S().letter.template] || LETTER_STYLES.classique;
  let doc;
  for (const s of [1, 0.96, 0.92, 0.88]) { doc = buildLetter(m, T, s); if (doc.pages.length === 1) return doc; }
  return buildLetter(m, T, 1);
}
function letterDocx() {
  const m = letterModel(); const T = LETTER_STYLES[S().letter.template] || LETTER_STYLES.classique;
  return docxBlob([
    { runs: [[m.who.name, { bold: true, color: T.accent, size: 14 }]], after: 0 }, ...m.who.contact.split('\n').map((t) => ({ text: t, after: 0 })),
    { text: '' }, ...m.to.map((t) => ({ text: t, align: 'right', after: 0 })), m.dateLine && { text: m.dateLine, align: 'right', after: 240 },
    m.subject && { text: m.subject, bold: true, color: T.accent, after: m.ref ? 40 : 240 }, m.ref && { text: m.en ? `Ref.: ${m.ref}` : `Réf. : ${m.ref}`, after: 240 },
    ...m.body.split(/\n\s*\n/).map((t) => ({ text: t, after: 160 })), { text: m.signature, bold: true, align: 'right' }, m.attachments && { text: m.en ? `Enclosed: ${m.attachments}` : `P.J. : ${m.attachments}`, after: 0 }
  ].filter(Boolean), { title: m.subject || 'Lettre', accent: T.accent });
}
/* Une lettre professionnelle a des mentions obligatoires : sans elles, le téléchargement est refusé (le texte reste modifiable). */
function letterRequired() {
  const l = S().letter, m = letterModel(); const miss = [];
  const need = (ok, fr, en) => { if (!ok) miss.push(L(fr, en)); };
  need(m.who.name, 'votre nom', 'your name');
  need(m.who.contact.split('\n').map(str).filter(Boolean).some((c) => isEmail(c) || c.replace(/\D/g, '').length >= 8), 'un téléphone ou un e-mail', 'a phone or email');
  need(str(l.city), 'la ville', 'the city'); need(str(l.date), 'la date', 'the date');
  need(str(l.company), 'l’entreprise destinataire', 'the company'); need(str(l.job), 'le poste visé', 'the role');
  need(m.subject, 'l’objet', 'the subject'); need(m.signature, 'la signature', 'the signature');
  const lines = m.body.split(/\n/).map(str).filter(Boolean);
  need(lines.length && /^(madame|monsieur|mesdames|messieurs|cher|chere|bonjour|dear|hello|to whom)/.test(deburr(lines[0])), 'la formule d’appel au début du texte', 'a greeting at the start of the text');
  need(lines.length && /(salutation|cordialement|respectueu|sinceres|veuillez agreer|je vous prie|devoue|bien a vous|regards|sincerely|yours)/.test(deburr(lines[lines.length - 1])), 'la formule de politesse à la fin du texte', 'a closing line at the end of the text');
  return miss;
}
function letterChecks() {
  const l = S().letter, m = letterModel(); const list = []; const add = (ok, label) => list.push({ ok: !!ok, label });
  add(m.who.name, L('Votre nom', 'Your name')); add(m.who.contact, L('Vos coordonnées', 'Your contact details'));
  add(str(l.company), L('Le nom de l’entreprise', 'The company name')); add(str(l.job), L('Le poste visé', 'The target role'));
  add(l.date, L('La date de la lettre', 'The letter date'));
  if (l.date && l.date < isoToday(-30)) add(false, L('La date a plus de 30 jours', 'The date is more than 30 days old'));
  add(str(l.body), L('Le texte de la lettre', 'The letter text'));
  if (str(l.body) && str(l.company)) add(deburr(l.body).includes(deburr(l.company)), L(`Le texte ne cite pas « ${l.company} »`, `The text does not mention “${l.company}”`));
  if (/\[[^\]]*\]/.test(l.body)) add(false, L('Remplacer les passages entre [crochets]', 'Replace the text in [brackets]'));
  return list;
}

IN.views.lettre = (main, param) => {
  const l = S().letter, p = S().profile; const previewOnly = param === 'apercu'; let pane = previewOnly ? 'view' : 'edit'; if (previewOnly) main.dataset.mode = 'apercu';
  const preview = h('div', { class: 'sheets' }), checksBox = h('div', { class: 'checks' }), stale = h('div', { class: 'notice', hidden: true });
  const bodyArea = h('textarea', { rows: 18, value: l.body, 'aria-label': L('Texte de la lettre', 'Letter text'), placeholder: L('Le texte apparaît ici après « Rédiger la lettre ». Vous pouvez aussi l’écrire vous-même.', 'The text appears here after “Write the letter”. You can also write it yourself.'), oninput: (e) => { l.body = e.target.value; l.bodyEdited = true; Store.touch(); } });
  const refreshNow = () => {
    Engine.preview(preview, layoutLetter());
    const open = letterChecks().filter((c) => !c.ok);
    replace(checksBox, h('h2', { class: 'sub' }, open.length ? L(`À vérifier avant l’envoi (${open.length})`, `Check before sending (${open.length})`) : L('Informations complètes', 'All information present')), open.length ? h('ul', {}, open.map((c) => h('li', {}, c.label))) : h('p', { class: 'muted' }, L('Relisez la lettre à voix haute avant de l’envoyer.', 'Read the letter aloud before sending it.')));
    stale.hidden = !(l.body && l.sig && l.sig !== letterSig(l));
  };
  const refresh = debounce(() => { if (preview.isConnected) refreshNow(); }, 160);
  const setBody = (text, edited) => { l.body = text; l.bodyEdited = edited; bodyArea.value = text; Store.touch(); refreshNow(); };
  const write = () => {
    if (!str(l.company) || !str(l.job)) { toast(L('Indiquez l’entreprise et le poste.', 'Enter the company and role.'), { type: 'error' }); const t = split.querySelector(!str(l.company) ? '[data-f=company] input' : '[data-f=job] input'); showPane('edit'); t.focus(); return; }
    if (!Plan.useLetter(l)) return;
    const prev = { body: l.body, edited: l.bodyEdited, sig: l.sig };
    const text = generateLetterBody(l, p); drawQuota(); l.sig = letterSig(l); setBody(text, false);
    toast(L('Lettre rédigée. Relisez-la et adaptez-la.', 'Letter written. Review and adapt it.'), prev.body && prev.edited ? { action: L('Revenir à mon texte', 'Restore my text'), onAction: () => { l.sig = prev.sig; setBody(prev.body, true); } } : {});
  };
  replace(stale, h('span', {}, L('Les informations ont changé depuis la rédaction. Le texte ne les reprend peut-être pas.', 'Details changed since the text was written. It may not reflect them.')), btn(L('Rédiger à nouveau', 'Rewrite'), write));
  const quota = h('p', { class: 'muted small', hidden: true });
  const drawQuota = () => { const left = Plan.lettersLeft(), max = Plan.ent().lettersPerMonth; quota.hidden = left == null; if (left != null) quota.textContent = L(`Formule Gratuit : ${left} lettre${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''} ce mois-ci sur ${max}. Les lettres illimitées font partie d’Essentiel.`, `Free plan: ${left} of ${max} letters left this month.`); };
  drawQuota();
  const exportLetter = (kind, share) => {
    if (!str(l.body)) return toast(L('Rédigez la lettre avant de l’exporter.', 'Write the letter before exporting.'), { type: 'error' });
    const miss = letterRequired();
    if (miss.length) {
      return modal(L('Il manque des mentions obligatoires', 'Required details are missing'), (body, foot, close) => {
        append(body, [h('p', {}, L('Une lettre professionnelle doit comporter :', 'A professional letter needs:')), h('ul', { class: 'bul' }, miss.map((x) => h('li', {}, x))), h('p', { class: 'muted' }, L('Votre texte est conservé. Complétez ces informations, puis téléchargez.', 'Your text is kept. Fill these in, then download.'))]);
        append(foot, [btn(L('Fermer', 'Close'), () => close()), btn(L('Compléter la lettre', 'Complete the letter'), () => { close(); try { window.top.location.href = 'app/lettres.php?modifier=1'; } catch (e) { location.href = 'app/lettres.php?modifier=1'; } }, 'primary')]);
      });
    }
    if (kind === 'docx' && !wordAllowed('lettre.docx')) return;
    if (!Plan.useLetter(l)) return; drawQuota();
    const m = letterModel(); const base = `Lettre_${slug(m.who.name)}${l.company ? '_' + slug(l.company) : ''}`;
    try {
      const blob = kind === 'docx' ? letterDocx() : Engine.pdfBlob(layoutLetter(), { title: m.subject }); const name = `${base}.${kind}`;
      if (share) { if (!shareFile(blob, name, m.subject)) return; } else { if (!download(blob, name)) return; toast(L('Lettre téléchargée. Une copie est gardée dans Documents.', 'Letter downloaded. A copy is kept in Documents.')); }
      Docs.save('letter', `${L('Lettre', 'Letter')} ${l.company || ''}${l.job ? ', ' + l.job : ''}`.trim(), { letter: l, profile: p }); Store.log(L(`Lettre exportée pour ${l.company || '—'}`, `Letter exported for ${l.company || '—'}`));
    } catch (e) { fail(e); }
  };
  const f = (key, ...a) => { const el = field(...a); el.dataset.f = key; return el; };
  const who = letterSender();
  const styleRow = h('div', { class: 'chips' });
  const drawStyles = () => replace(styleRow, Object.entries(LETTER_STYLES).map(([k, t]) => h('button', { type: 'button', class: 'chip' + (l.template === k ? ' on' : ''), 'aria-pressed': l.template === k ? 'true' : 'false', onclick: () => { l.template = k; Store.touch(); drawStyles(); refreshNow(); } }, h('i', { style: `background:${t.accent}` }), L(t.fr, t.en))));
  drawStyles();
  const form = h('div', { class: 'col-form' },
    h('div', { class: 'card' }, h('h2', {}, L('Le poste', 'The role')), h('div', { class: 'grid' },
      f('company', L('Entreprise', 'Company'), l, 'company', { required: true }), f('job', L('Poste visé', 'Target role'), l, 'job', { required: true, placeholder: p.jobTitle }),
      field(L('Type de lettre', 'Letter type'), l, 'type', { options: LETTER_TYPES.map(([k, fr, en]) => [k, L(fr, en)]) }), field(L('Longueur et ton', 'Length and tone'), l, 'tone', { options: [['courte', L('Courte et directe', 'Short and direct')], ['classique', L('Classique', 'Classic')], ['percutante', L('Affirmée', 'Assertive')]] }),
      field(L('Pourquoi cette entreprise ?', 'Why this company?'), l, 'why', { rows: 3, wide: true, hint: L('Une ou deux phrases personnelles : c’est ce qui fait la différence.', 'One or two personal sentences: this is what makes the difference.') }),
      field(L('Vos points forts', 'Your strengths'), l, 'strengths', { rows: 2, wide: true, placeholder: p.skills.slice(0, 4).map((s) => s.name).join(', '), hint: L('Liste séparée par des virgules. Vide : vos compétences sont reprises.', 'Comma-separated list. Empty: your skills are used.') }),
      field(L('Texte de l’annonce (facultatif)', 'Job advert text (optional)'), l, 'offer', { rows: 3, wide: true, hint: L('Seules les compétences de votre profil présentes dans l’annonce sont citées.', 'Only profile skills found in the advert are mentioned.') }))),
    h('details', { class: 'sec' }, h('summary', {}, h('span', { class: 'sec-title' }, L('Destinataire, date et expéditeur', 'Recipient, date and sender'))), h('div', { class: 'sec-body grid' },
      field(L('Nom du destinataire', 'Recipient name'), l, 'recipient', { placeholder: 'Awa Kouassi' }), field(L('Fonction', 'Position'), l, 'role', { options: LETTER_ROLES.map((r) => [r, r || L('Non précisée', 'Not specified')]) }),
      field(L('Ville', 'City'), l, 'city', { placeholder: 'Abidjan' }), field('Date', l, 'date', { type: 'date' }),
      field(L('Langue de la lettre', 'Letter language'), l, 'lang', { options: [['fr', 'Français'], ['en', 'English']] }),
      field(L('Votre nom', 'Your name'), l, 'senderName', { placeholder: who.name, hint: L('Vide : nom du profil.', 'Empty: profile name.') }),
      field(L('Vos coordonnées', 'Your contact details'), l, 'senderContact', { rows: 3, wide: true, placeholder: who.contact, hint: L('Vide : coordonnées du profil.', 'Empty: profile details.') }))),
    quota,
    btn(L('Rédiger la lettre', 'Write the letter'), write, 'primary big full', 'wand'),
    stale,
    h('div', { class: 'card' }, h('div', { class: 'card-head' }, h('h2', {}, L('Texte modifiable', 'Editable text')), btn(L('Copier', 'Copy'), async () => toast((await copyText(l.body)) ? L('Texte copié.', 'Text copied.') : L('Copie impossible ici.', 'Cannot copy here.')), 'sm', 'copy')), bodyArea));
  const view = h('div', { class: 'pane-view' }, h('div', { class: 'preview-head' }, h('h2', { class: 'sub' }, L('Aperçu de votre lettre', 'Your letter preview')), h('p', { class: 'muted' }, L('C’est exactement ce que vous allez télécharger.', 'This is exactly what you will download.'))), h('div', { class: 'export-bar' }, btn(L('Télécharger le PDF', 'Download PDF'), () => exportLetter('pdf'), 'primary', 'download'), btn('Word', () => exportLetter('docx'), '', 'download'), btn(L('Partager', 'Share'), () => exportLetter('pdf', true), '', 'share')), styleRow, preview, checksBox);
  const split = h('div', { class: 'split letter', 'data-pane': pane }, form, view);
  const tabs = segmented([['edit', L('1. Rédiger', '1. Write')], ['view', L('2. Aperçu', '2. Preview')]], pane, (v) => { split.dataset.pane = v; window.scrollTo(0, 0); }); tabs.classList.add('cv-tabs');
  const showPane = (v) => { split.dataset.pane = v; tabs.querySelectorAll('button')[v === 'edit' ? 0 : 1].click(); };
  split.addEventListener('input', refresh); split.addEventListener('change', refresh);
  append(main, [pageHead(L('Lettre de motivation', 'Cover letter'), L('Construite avec votre profil. Vous gardez le dernier mot sur chaque phrase.', 'Built from your profile. You have the final say on every sentence.')), tabs, split]);
  refreshNow();
};

/* ===== 07-applications.js ===== */
/* Suivi des candidatures et annonces (brouillons locaux, jamais présentés comme publiés). */
const APP_STATUSES = [['prepare', 'À préparer', 'To prepare'], ['sent', 'Envoyée', 'Sent'], ['reply', 'Réponse reçue', 'Reply received'], ['interview', 'Entretien', 'Interview'], ['rejected', 'Refusée', 'Rejected'], ['closed', 'Clôturée', 'Closed']];
const statusLabel = (k) => { const s = APP_STATUSES.find((x) => x[0] === k) || APP_STATUSES[0]; return L(s[1], s[2]); };
const CONTRACTS = ['CDI', 'CDD', 'Stage', 'Alternance', 'Freelance', 'Mission'];

function setStatus(a, status) {
  if (a.status === status) return;
  a.status = status; a.history.push({ at: new Date().toISOString(), status });
  if (status === 'sent') { if (!a.appliedAt) a.appliedAt = isoToday(); if (!a.followUp || a.followUp <= isoToday()) a.followUp = isoToday(7); }
  if (status === 'rejected' || status === 'closed') a.followUp = '';
  Store.touch(); Store.log(`${a.company} : ${statusLabel(status)}`);
}
function icsFor(a) {
  const esc = (s) => str(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => '\\' + c);
  const day = a.followUp.replace(/-/g, ''); const next = new Date(a.followUp + 'T12:00:00'); next.setDate(next.getDate() + 1);
  const end = next.toISOString().slice(0, 10).replace(/-/g, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Innovate//FR', 'BEGIN:VEVENT', `UID:${a.id}-${day}@innovate`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`, `DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(L('Relancer ', 'Follow up: ') + a.company)}`, `DESCRIPTION:${esc(a.position + (a.contact ? '\n' + a.contact : ''))}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Innovate', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function followUpModal(a) {
  const who = letterSender().name;
  const subject = L(`Suivi de ma candidature : ${a.position}`, `Following up: ${a.position} application`);
  const text = h('textarea', { rows: 11, value: L(`Madame, Monsieur,\n\nJe me permets de revenir vers vous au sujet de ma candidature au poste ${de(a.position)}${a.appliedAt ? `, envoyée le ${formatDate(a.appliedAt, 'fr')}` : ''}. Ce poste m’intéresse toujours et je reste disponible pour un échange.\n\nJe vous remercie de votre retour.\n\nCordialement,\n${who}`, `Dear Sir or Madam,\n\nI am following up on my application for the ${a.position} position${a.appliedAt ? `, sent on ${formatDate(a.appliedAt, 'en')}` : ''}. I remain very interested and available to discuss it.\n\nThank you for your time.\n\nKind regards,\n${who}`) });
  modal(L(`Relancer ${a.company}`, `Follow up with ${a.company}`), (body, foot, close) => {
    append(body, [h('label', { class: 'field' }, h('span', { class: 'lab' }, L('Message à adapter avant l’envoi', 'Edit the message before sending')), text)]);
    const mail = /[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/.exec(a.contact || '');
    append(foot, [btn(L('Copier', 'Copy'), async () => toast((await copyText(text.value)) ? L('Message copié.', 'Message copied.') : L('Copie impossible ici.', 'Cannot copy here.')), '', 'copy'),
      mail && btn(L('Ouvrir dans ma messagerie', 'Open in my email app'), () => { location.href = `mailto:${mail[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.value)}`; }, '', 'mail'),
      btn(L('Marquer comme relancé', 'Mark as followed up'), () => { a.followUp = isoToday(7); a.history.push({ at: new Date().toISOString(), status: a.status, note: 'followup' }); Store.touch(); close(); render(true); toast(L('Prochaine relance dans 7 jours.', 'Next follow-up in 7 days.')); }, 'primary')]);
  }, { wide: true });
}
function applicationModal(existing, preset) {
  const a = existing ? clone(existing) : Object.assign({ id: uid('c'), company: '', position: '', location: '', status: 'prepare', link: '', contact: '', appliedAt: '', followUp: '', notes: '', offer: '', docIds: [], history: [], createdAt: new Date().toISOString() }, preset);
  /* La fenêtre travaille sur une copie : « Annuler » ne modifie rien. */
  const draft = clone(a);
  modal(existing ? L('Modifier la candidature', 'Edit application') : L('Nouvelle candidature', 'New application'), (body, foot, close) => {
    const err = h('p', { class: 'error', role: 'alert' });
    const make = (label, key, opts = {}) => {
      let input;
      if (opts.options) input = h('select', { value: draft[key] }, opts.options.map(([v, t]) => h('option', { value: v }, t)));
      else if (opts.rows) input = h('textarea', { rows: opts.rows, value: draft[key] });
      else input = h('input', { type: opts.type || 'text', value: draft[key] });
      const sync = () => { draft[key] = input.value; }; input.addEventListener('input', sync); input.addEventListener('change', sync);
      return h('label', { class: 'field' + (opts.wide ? ' wide' : '') }, h('span', { class: 'lab' }, label, opts.required && h('em', {}, ' *')), input);
    };
    const docs = S().documents.filter((d) => d.type === 'cv' || d.type === 'letter');
    append(body, [h('div', { class: 'grid' },
      make(L('Entreprise', 'Company'), 'company', { required: true }), make(L('Poste', 'Role'), 'position', { required: true }),
      make(L('Lieu', 'Location'), 'location'), make(L('Étape', 'Stage'), 'status', { options: APP_STATUSES.map(([k, fr, en]) => [k, L(fr, en)]) }),
      make(L('Date d’envoi', 'Date sent'), 'appliedAt', { type: 'date' }), make(L('Prochaine relance', 'Next follow-up'), 'followUp', { type: 'date' }),
      make(L('Contact (nom, e-mail, téléphone)', 'Contact (name, email, phone)'), 'contact'), make(L('Lien de l’annonce', 'Advert link'), 'link', { type: 'url' }),
      make(L('Notes', 'Notes'), 'notes', { rows: 3, wide: true }), make(L('Texte de l’annonce', 'Advert text'), 'offer', { rows: 3, wide: true })),
      docs.length && h('fieldset', {}, h('legend', {}, L('Documents envoyés', 'Documents sent')), docs.slice(0, 20).map((d) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: draft.docIds.includes(d.id), onchange: (e) => { draft.docIds = e.target.checked ? [...draft.docIds, d.id] : draft.docIds.filter((x) => x !== d.id); } }), h('span', {}, `${d.name} (${formatDate(d.createdAt, IN.lang, true)})`)))),
      existing && a.history.length > 0 && h('details', {}, h('summary', {}, L('Historique', 'History')), h('ul', { class: 'bul' }, a.history.slice().reverse().map((x) => h('li', {}, `${formatDate(x.at, IN.lang, true)} : ${x.note === 'followup' ? L('relance envoyée', 'followed up') : statusLabel(x.status)}`)))), err]);
    const save = () => {
      if (!str(draft.company) || !str(draft.position)) { err.textContent = L('Indiquez l’entreprise et le poste.', 'Enter the company and role.'); return; }
      const wanted = draft.status;
      if (existing) { Object.assign(existing, draft, { status: existing.status, history: existing.history }); setStatus(existing, wanted); }
      else { draft.history = [{ at: new Date().toISOString(), status: wanted }]; if (wanted === 'sent') { draft.appliedAt = draft.appliedAt || isoToday(); draft.followUp = draft.followUp || isoToday(7); } S().applications.unshift(draft); Store.log(L(`Candidature ajoutée : ${draft.company}`, `Application added: ${draft.company}`)); }
      Store.touch(); close(); go('candidatures'); toast(L('Candidature enregistrée.', 'Application saved.'));
    };
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Enregistrer', 'Save'), save, 'primary')]);
  }, { wide: true }).then(() => { if (currentRoute().param) history.replaceState(null, '', '#/candidatures'); });
}

function postShareText(p, withContact) {
  return [(p.type === 'offer' ? L('Offre : ', 'Job: ') : L('Je recherche : ', 'Looking for: ')) + p.title, p.company, [p.location, p.contract, p.salary].map(str).filter(Boolean).join(' | '), '', p.description,
    str(p.skills) && L('Compétences : ', 'Skills: ') + p.skills, p.closing && L('Date limite : ', 'Closing date: ') + formatDate(p.closing), withContact && [p.email, p.phone].map(str).filter(Boolean).length && 'Contact : ' + [p.email, p.phone].map(str).filter(Boolean).join(', ')].filter((x) => x || x === '').join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function sharePost(p) {
  const hasContact = str(p.email) || str(p.phone); const include = h('input', { type: 'checkbox' }); const text = h('textarea', { rows: 12, value: postShareText(p, false), readOnly: true });
  include.addEventListener('change', () => { text.value = postShareText(p, include.checked); });
  modal(L('Partager cette annonce', 'Share this listing'), (body, foot) => {
    append(body, [h('p', {}, L('Vous choisissez où l’envoyer. Vérifiez le texte : il quittera cet appareil.', 'You choose where to send it. Check the text: it will leave this device.')), hasContact && h('label', { class: 'check' }, include, h('span', {}, L('Inclure mes coordonnées', 'Include my contact details'))), text]);
    append(foot, [btn(L('Copier', 'Copy'), async () => toast((await copyText(text.value)) ? L('Texte copié.', 'Text copied.') : L('Copie impossible ici.', 'Cannot copy here.')), '', 'copy'),
      navigator.share && btn(L('Autre application', 'Other app'), () => navigator.share({ text: text.value }).catch(() => {}), '', 'share'),
      btn('WhatsApp', () => window.open('https://wa.me/?text=' + encodeURIComponent(text.value), '_blank', 'noopener'), 'primary')]);
  }, { wide: true });
}
function postModal(existing, type) {
  const d = existing ? clone(existing) : { id: uid('p'), type, title: '', company: type === 'request' ? S().profile.fullName : '', location: '', contract: 'CDI', salary: '', email: '', phone: '', description: '', skills: '', closing: '', status: 'draft', createdAt: new Date().toISOString() };
  modal(existing ? L('Modifier l’annonce', 'Edit listing') : d.type === 'offer' ? L('Nouvelle offre d’emploi', 'New job offer') : L('Nouvelle demande d’emploi', 'New job request'), (body, foot, close) => {
    const err = h('p', { class: 'error', role: 'alert' });
    const make = (label, key, o = {}) => {
      const input = o.options ? h('select', { value: d[key] }, o.options.map((v) => h('option', { value: v }, v))) : o.rows ? h('textarea', { rows: o.rows, value: d[key] }) : h('input', { type: o.type || 'text', value: d[key] });
      input.addEventListener('input', () => { d[key] = input.value; }); input.addEventListener('change', () => { d[key] = input.value; });
      return h('label', { class: 'field' + (o.wide ? ' wide' : '') }, h('span', { class: 'lab' }, label, o.required && h('em', {}, ' *')), input);
    };
    append(body, [h('div', { class: 'grid' }, make(L('Titre', 'Title'), 'title', { required: true }), make(d.type === 'offer' ? L('Entreprise ou recruteur', 'Company or recruiter') : L('Votre nom', 'Your name'), 'company', { required: true }),
      make(L('Ville ou télétravail', 'City or remote'), 'location'), make(L('Contrat', 'Contract'), 'contract', { options: CONTRACTS }), make(L('Rémunération (facultatif)', 'Pay (optional)'), 'salary'), make(L('Date de clôture', 'Closing date'), 'closing', { type: 'date' }),
      make(L('E-mail de contact', 'Contact email'), 'email', { type: 'email' }), make(L('Téléphone de contact', 'Contact phone'), 'phone', { type: 'tel' }),
      make(L('Description', 'Description'), 'description', { rows: 6, wide: true, required: true }), make(L('Compétences', 'Skills'), 'skills', { wide: true })), err]);
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Enregistrer le brouillon', 'Save draft'), () => {
      if (!str(d.title) || !str(d.company) || !str(d.description)) { err.textContent = L('Titre, nom et description sont nécessaires.', 'Title, name and description are required.'); return; }
      if (str(d.email) && !isEmail(d.email)) { err.textContent = L('L’adresse e-mail n’est pas valide.', 'The email address is not valid.'); return; }
      if (existing) Object.assign(existing, d); else S().posts.unshift(d);
      Store.touch(); Store.log(L('Annonce enregistrée : ', 'Listing saved: ') + d.title); close(); render(true); toast(L('Brouillon enregistré sur cet appareil.', 'Draft saved on this device.'));
    }, 'primary')]);
  }, { wide: true });
}
function removeWithUndo(list, item, label) {
  const i = list.indexOf(item); list.splice(i, 1); Store.touch(); render(true);
  toast(label, { action: L('Annuler', 'Undo'), onAction: () => { list.splice(i, 0, item); Store.touch(); render(true); } });
}

IN.views.candidatures = (main, param) => {
  const st = S(); const tab = IN.appTab || 'track';
  const content = h('div', { class: 'block' });
  const drawTrack = () => {
    let query = IN.appQuery || '';
    const list = h('div', { class: 'cards' });
    const draw = () => {
      const filter = IN.appFilter || 'all'; const q = deburr(query);
      const items = st.applications.filter((a) => (filter === 'all' || a.status === filter) && (!q || deburr([a.company, a.position, a.location, a.notes, a.contact].join(' ')).includes(q)))
        .sort((a, b) => (a.followUp || '9999').localeCompare(b.followUp || '9999') || b.createdAt.localeCompare(a.createdAt));
      replace(list, !st.applications.length ? emptyState(L('Aucune candidature suivie', 'No applications yet'), L('Ajoutez un poste repéré ou déjà envoyé : vous saurez où vous en êtes et quand relancer.', 'Add a role you spotted or already applied to: you will know where you stand and when to follow up.'), btn(L('Ajouter ma première candidature', 'Add my first application'), () => applicationModal(), 'primary', 'plus'))
        : !items.length ? h('p', { class: 'muted' }, L('Aucune candidature ne correspond.', 'No matching application.'))
          : items.map((a) => {
            const late = a.followUp && a.followUp <= isoToday() && !['rejected', 'closed'].includes(a.status);
            return h('article', { class: 'app-card s-' + a.status },
              h('div', { class: 'app-main' }, h('h2', { class: 'sub' }, a.position), h('p', {}, [a.company, a.location].filter(Boolean).join(', ')),
                h('p', { class: 'meta' }, a.appliedAt && h('span', {}, L('Envoyée le ', 'Sent ') + formatDate(a.appliedAt, IN.lang, true)), a.followUp && h('span', { class: late ? 'late' : '' }, (late ? L('Relance à faire depuis le ', 'Follow-up due since ') : L('Relance le ', 'Follow up ')) + formatDate(a.followUp, IN.lang, true)), (() => { const n = a.docIds.filter((id) => st.documents.some((d) => d.id === id)).length; return n ? h('span', {}, `${n} document(s)`) : null; })()),
                a.notes && h('p', { class: 'note' }, a.notes)),
              h('div', { class: 'app-side' },
                h('select', { 'aria-label': L('Étape de ', 'Stage of ') + a.company, value: a.status, class: 'status', onchange: (e) => { setStatus(a, e.target.value); render(true); } }, APP_STATUSES.map(([k, fr, en]) => h('option', { value: k }, L(fr, en)))),
                h('div', { class: 'row' },
                  btn(L('Lettre', 'Letter'), () => letterFor(a), 'sm', 'mail'),
                  !['prepare', 'rejected', 'closed'].includes(a.status) && btn(L('Relancer', 'Follow up'), () => followUpModal(a), 'sm', 'share'),
                  h('span', { class: 'icons' }, a.followUp && h('button', { type: 'button', class: 'btn icon', title: L('Ajouter à mon agenda', 'Add to my calendar'), 'aria-label': L('Ajouter à mon agenda', 'Add to my calendar'), onclick: () => download(new Blob([icsFor(a)], { type: 'text/calendar' }), `relance_${slug(a.company)}.ics`) }, icon('calendar')),
                  /^https?:\/\//i.test(a.link) && h('a', { class: 'btn icon', href: a.link, target: '_blank', rel: 'noopener noreferrer', 'aria-label': L('Ouvrir l’annonce', 'Open advert') }, icon('eye')),
                  h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Modifier', 'Edit'), onclick: () => applicationModal(a) }, icon('edit')),
                  h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Supprimer', 'Delete'), onclick: () => removeWithUndo(st.applications, a, L('Candidature supprimée.', 'Application deleted.')) }, icon('trash'))))));
          }));
    };
    const search = h('input', { type: 'search', class: 'search', placeholder: L('Rechercher une entreprise, un poste…', 'Search company, role…'), 'aria-label': L('Rechercher', 'Search'), value: query, oninput: (e) => { query = IN.appQuery = e.target.value; draw(); } });
    const filters = segmented([['all', L('Toutes', 'All'), st.applications.length], ...APP_STATUSES.map(([k, fr, en]) => [k, L(fr, en), st.applications.filter((a) => a.status === k).length])], IN.appFilter || 'all', (v) => { IN.appFilter = v; draw(); }, L('Filtrer par étape', 'Filter by stage'));
    filters.classList.add('scroll'); draw();
    append(content, [filters, search, list]);
  };
  const drawPosts = () => {
    const mine = st.posts;
    append(content, [h('div', { class: 'notice' }, h('span', {}, L('Ces annonces restent sur cet appareil : personne d’autre ne les voit tant que vous ne les partagez pas. La publication visible par tous demandera des comptes et un serveur.', 'These listings stay on this device: nobody else sees them unless you share them. Public publishing will require accounts and a server.'))),
      h('div', { class: 'row' }, btn(L('Nouvelle offre d’emploi', 'New job offer'), () => postModal(null, 'offer'), 'primary', 'plus'), btn(L('Nouvelle demande d’emploi', 'New job request'), () => postModal(null, 'request'), '', 'plus')),
      h('div', { class: 'cards' }, !mine.length ? emptyState(L('Aucune annonce', 'No listings'), L('Rédigez une offre ou une demande, puis partagez-la sur WhatsApp ou ailleurs.', 'Write an offer or a request, then share it on WhatsApp or elsewhere.'))
        : mine.map((p) => h('article', { class: 'app-card' },
          h('div', { class: 'app-main' }, h('h2', { class: 'sub' }, p.title), h('p', {}, [p.company, p.location, p.contract].filter(Boolean).join(', ')),
            h('p', { class: 'meta' }, h('span', { class: 'badge' }, p.type === 'offer' ? L('Offre', 'Offer') : L('Demande', 'Request')), h('span', { class: 'badge' }, p.status === 'closed' ? L('Clôturée', 'Closed') : L('Brouillon local', 'Local draft')), p.closing && h('span', { class: p.closing < isoToday() ? 'late' : '' }, L('Clôture le ', 'Closes ') + formatDate(p.closing, IN.lang, true))),
            h('p', { class: 'note' }, p.description.length > 220 ? p.description.slice(0, 220) + '…' : p.description)),
          h('div', { class: 'app-side' }, h('div', { class: 'row' }, btn(L('Partager', 'Share'), () => sharePost(p), 'sm', 'share'),
            p.type === 'offer' && btn(L('Suivre', 'Track'), () => applicationModal(null, { company: p.company, position: p.title, location: p.location, contact: [p.email, p.phone].filter(Boolean).join(', '), offer: p.description }), 'sm', 'briefcase'),
            btn(p.status === 'closed' ? L('Rouvrir', 'Reopen') : L('Clôturer', 'Close'), () => { p.status = p.status === 'closed' ? 'draft' : 'closed'; Store.touch(); render(true); }, 'sm'),
            h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Modifier', 'Edit'), onclick: () => postModal(p) }, icon('edit')),
            h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Supprimer', 'Delete'), onclick: () => removeWithUndo(st.posts, p, L('Annonce supprimée.', 'Listing deleted.')) }, icon('trash')))))))]);
  };
  const tabs = segmented([['track', L('Mon suivi', 'My tracker')], ['posts', L('Mes annonces', 'My listings')]], tab, (v) => { IN.appTab = v; render(true); });
  append(main, [pageHead(L('Candidatures', 'Applications'), L('De « à préparer » jusqu’à la réponse.', 'From “to prepare” to the final answer.'), btn(L('Ajouter une candidature', 'Add application'), () => applicationModal(), 'primary', 'plus')), tabs, content]);
  if (tab === 'posts') drawPosts(); else drawTrack();
  if (param === 'nouvelle') applicationModal();
  else if (param) { const a = st.applications.find((x) => x.id === param); if (a) applicationModal(a); }
};
/* Avant de préparer une nouvelle lettre, le texte en cours est conservé dans Documents. */
function letterFor(a) {
  const l = S().letter;
  if (str(l.company) === str(a.company) && str(l.job) === str(a.position)) { if (a.offer) { l.offer = a.offer; Store.touch(); } return go('lettre'); }
  const kept = !!str(l.body);
  if (kept) Docs.save('letter', `${L('Lettre', 'Letter')} ${l.company || ''}${l.job ? ', ' + l.job : ''}`.trim(), { letter: l, profile: S().profile });
  Object.assign(l, { company: a.company, job: a.position, offer: a.offer || '', body: '', bodyEdited: false, sig: '', why: '', recipient: '', role: '' });
  Store.touch(); go('lettre');
  if (kept) toast(L('Votre lettre précédente est gardée dans Documents.', 'Your previous letter is kept in Documents.'));
}

/* ===== 08-assistant.js ===== */
/* Assistant CV : analyse locale par règles. Aucune intelligence artificielle en ligne, rien n’est envoyé. */
const SECTION_DEFS = [
  ['profile', 'Profil', 'Profile', ['profil', 'profil professionnel', 'resume', 'a propos', 'a propos de moi', 'objectif', 'objectif professionnel', 'presentation', 'summary', 'about me', 'about']],
  ['exp', 'Expérience professionnelle', 'Work experience', ['experience', 'experiences', 'experience professionnelle', 'experiences professionnelles', 'parcours professionnel', 'work experience', 'professional experience', 'employment', 'stages', 'experiences et stages']],
  ['edu', 'Formation', 'Education', ['formation', 'formations', 'education', 'etudes', 'diplomes', 'cursus', 'parcours academique', 'parcours scolaire', 'formation et diplomes']],
  ['skills', 'Compétences', 'Skills', ['competences', 'competence', 'skills', 'savoir-faire', 'savoir faire', 'aptitudes', 'competences techniques', 'technical skills', 'outils', 'informatique', 'atouts']],
  ['cert', 'Certifications', 'Certifications', ['certifications', 'certification', 'certificats', 'certificates']],
  ['lang', 'Langues', 'Languages', ['langues', 'langue', 'languages']],
  ['int', 'Centres d’intérêt', 'Interests', ["centres d'interet", "centre d'interet", "centres d'interets", 'loisirs', 'interets', 'hobbies', 'interests', 'activites']],
  ['refs', 'Références', 'References', ['references']],
  ['contact', 'Contact', 'Contact', ['contact', 'contacts', 'coordonnees', 'informations personnelles', 'etat civil']]
];
const normHeading = (line) => deburr(line).replace(/’/g, "'").replace(/^[^a-z]+/, '').replace(/[\s:\-–—.]+$/, '').replace(/\s+/g, ' ');
function headingOf(line) {
  if (str(line).length > 48 && !/:/.test(line)) return null;
  const n = normHeading(line);
  for (const [key, , , words] of SECTION_DEFS) if (words.includes(n)) return { key, title: str(line).replace(/\s*:\s*$/, ''), rest: '' };
  const m = /^([^:]{3,40}):\s*(.+)$/.exec(str(line));
  if (m) { const k = normHeading(m[1]); for (const [key, , , words] of SECTION_DEFS) if (words.includes(k)) return { key, title: str(m[1]), rest: str(m[2]) }; }
  return null;
}
function parseCV(text) {
  const header = []; const sections = []; let cur = null;
  for (const line of String(text || '').replace(/\r/g, '').split('\n')) {
    const hd = headingOf(line);
    if (hd) { cur = { key: hd.key, title: hd.title, lines: hd.rest ? [hd.rest] : [] }; sections.push(cur); }
    else (cur ? cur.lines : header).push(line.replace(/\s+$/, ''));
  }
  return { header, sections };
}
const trimBlank = (lines) => { const a = [...lines]; while (a.length && !str(a[0])) a.shift(); while (a.length && !str(a[a.length - 1])) a.pop(); return a; };
const buildText = (header, sections) => [trimBlank(header).join('\n'), ...sections.map((s) => [s.title, ...trimBlank(s.lines)].join('\n'))].filter(Boolean).join('\n\n');
const sectionText = (parsed, key) => parsed.sections.filter((s) => s.key === key).flatMap((s) => s.lines).filter((l) => str(l));
function reorganize(text) {
  const p = parseCV(text); if (!p.sections.length) return null;
  const order = ['contact', 'profile', 'exp', 'edu', 'skills', 'cert', 'lang', 'int', 'refs'];
  return buildText(p.header, [...p.sections].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)));
}

const BULLET = /^\s*[-•*▪●◦‣–·]\s*/;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const PHONE_RE = /(?:\+?\d[\d .\-()]{6,}\d)/;
const URL_RE = /\b(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(?:com|ci|fr|net|org|app|io|dev)(?:\/\S*)?\b/i;
function findPhone(text) {
  for (const m of String(text).matchAll(new RegExp(PHONE_RE.source, 'g'))) { const d = m[0].replace(/\D/g, ''); if (d.length >= 8 && d.length <= 15 && !/^(19|20)\d{2}\s*[-–]\s*(19|20)\d{2}$/.test(str(m[0]))) return str(m[0]); }
  return '';
}
const isFrench = (t) => { const n = ' ' + deburr(t).replace(/[^a-z]+/g, '  ') + ' '; const count = (w) => w.reduce((s, x) => s + n.split(' ' + x + ' ').length - 1, 0); return count(['le', 'la', 'les', 'des', 'de', 'et', 'pour', 'dans', 'avec', 'une', 'un', 'du', 'au', 'je', 'formation', 'langues', 'competences']) >= count(['the', 'and', 'of', 'to', 'in', 'with', 'for', 'my', 'skills', 'education', 'work']); };

const ACTION_WORDS = 'ger|gestion|cree|creation|develop|assur|organis|suivi|coordon|analys|concep|concev|forme|accueil|vente|vendu|negoci|redac|redig|mise en place|mis en place|pilot|anim|realis|encadr|prepar|control|traite|conseil|install|maintenance|amelior|planifi|supervis|particip|contribu|elabor|conduite|livr|encaiss|saisie|classement|enregistr|prospect|accompagn|managed|created|developed|organi|led|designed|built|trained|sold|negotiat|wrote|implemented|coordinat|analy|support|improv|planned|supervised|delivered';
function analyzeCV(text) {
  const p = parseCV(text); const words = str(text).split(/\s+/).filter(Boolean).length; const keys = new Set(p.sections.map((s) => s.key));
  const exp = sectionText(p, 'exp'); const list = []; const add = (ok, label, help) => list.push({ ok: !!ok, label, help });
  add(EMAIL_RE.test(text), L('Adresse e-mail présente', 'Email address present'), L('Ajoutez une adresse e-mail professionnelle en haut du CV.', 'Add a professional email address at the top.'));
  add(findPhone(text), L('Numéro de téléphone présent', 'Phone number present'), L('Ajoutez un numéro joignable, avec l’indicatif.', 'Add a reachable number with country code.'));
  for (const [k, fr, en] of [['profile', 'Rubrique Profil', 'Profile section'], ['exp', 'Rubrique Expérience', 'Experience section'], ['edu', 'Rubrique Formation', 'Education section'], ['skills', 'Rubrique Compétences', 'Skills section'], ['lang', 'Rubrique Langues', 'Languages section']])
    add(keys.has(k), L(fr, en), L('Ajoutez ce titre sur une ligne seule pour qu’il soit repéré.', 'Add this heading on its own line so it can be detected.'));
  add(words >= 120 && words <= 800, L(`Longueur : ${words} mots`, `Length: ${words} words`), words < 120 ? L('Le CV est très court : détaillez vos missions.', 'Very short: describe your tasks.') : L('Le CV est long : gardez l’essentiel sur une à deux pages.', 'Long: keep the essentials to one or two pages.'));
  if (exp.length) {
    const noDates = exp.join('\n').replace(/\b(19|20)\d{2}\b|\b\d{1,2}\/\d{2,4}\b/g, '');
    add(/\d/.test(noDates), L('Résultats chiffrés dans les expériences', 'Figures in experience'), L('Par exemple « 30 clients accueillis par jour » ou « délais réduits de 2 jours ».', 'For example “30 customers a day” or “delays cut by 2 days”.'));
    const re = new RegExp('^(?:' + ACTION_WORDS + ')'); const verbs = exp.filter((l) => re.test(deburr(l.replace(BULLET, '')))).length;
    add(verbs >= 2, L('Missions qui commencent par une action', 'Tasks starting with an action'), L('Commencez les puces par « Gestion de… », « Organisé… », « Accueil des… ».', 'Start bullets with “Managed…”, “Organised…”.'));
  }
  const je = (deburr(text).match(/(^|[^a-z])(je |j')/g) || []).length;
  if (je > 6) add(false, L(`« Je » revient ${je} fois`, `“I” appears ${je} times`), L('Dans un CV, préférez des phrases courtes sans pronom.', 'In a résumé, prefer short phrases without pronouns.'));
  const long = String(text).split('\n').filter((l) => l.length > 260).length;
  add(!long, L('Paragraphes courts', 'Short paragraphs'), L(`${long} paragraphe(s) à découper en puces.`, `${long} paragraph(s) to split into bullets.`));
  if (Engine.hasUnprintable(text.replace(/[\n\t]/g, ' '))) add(false, L('Symboles non imprimables', 'Unprintable symbols'), L('Les émojis et pictogrammes disparaissent à l’export.', 'Emojis are removed on export.'));
  return { checks: list, words };
}

/* ---------- Corrections ---------- */
const FIX_FR = [
  [/j([’'])ai fais/, 'j$1ai fait'], [/j([’'])ai prit/, 'j$1ai pris'], [/(a|as|avons|avez|ont|ai) prit/, '$1 pris'], [/parmis/, 'parmi'], [/malgrés/, 'malgré'], [/au seins/, 'au sein'], [/si[- ]dessous/, 'ci-dessous'], [/ci joint/, 'ci-joint'], [/moi même/, 'moi-même'],
  [/prof+es+ionn?el(le)?(s?)(?<!professionnel|professionnelle|professionnels|professionnelles)/, 'professionnel$1$2'], [/personel(le)?(s?)/, 'personnel$1$2'], [/occasionel(le)?(s?)/, 'occasionnel$1$2'],
  [/developpement(s?)/, 'développement$1'], [/developpeu(r|se)(s?)/, 'développeu$1$2'], [/experience(s?)/, 'expérience$1'], [/competence(s?)/, 'compétence$1'], [/acceuil/, 'accueil'], [/acceuillir/, 'accueillir'], [/ecole(s?)/, 'école$1'], [/diplome(s?)/, 'diplôme$1'],
  [/secretariat/, 'secrétariat'], [/secretaire(s?)/, 'secrétaire$1'], [/responsabilitée(s?)/, 'responsabilité$1'], [/activitée(s?)/, 'activité$1'], [/qualitée(s?)/, 'qualité$1'], [/capacitée(s?)/, 'capacité$1'], [/comptabilitée/, 'comptabilité'],
  [/connaissence(s?)/, 'connaissance$1'], [/autonomme(s?)/, 'autonome$1'], [/communicaton/, 'communication'], [/organisaton/, 'organisation'], [/gestionaire(s?)/, 'gestionnaire$1'], [/enterprise(s?)/, 'entreprise$1'], [/stagière(s?)/, 'stagiaire$1'],
  [/maitrise/, 'maîtrise'], [/reference(s?)/, 'référence$1'], [/resultat(s?)/, 'résultat$1'], [/equipe(s?)/, 'équipe$1'], [/telephone/, 'téléphone'], [/numero(s?)/, 'numéro$1'], [/debut/, 'début'], [/societe(s?)/, 'société$1'], [/universite(s?)/, 'université$1'],
  [/superieur(e?s?)/, 'supérieur$1'], [/baccalaureat/, 'baccalauréat'], [/interet(s?)/, 'intérêt$1'], [/different(e?s?)/, 'différent$1'], [/rigoureus(?=\s|$|[,.])/, 'rigoureux'], [/creation(s?)/, 'création$1'], [/reseaux/, 'réseaux'], [/securite/, 'sécurité'], [/qualite(s?)/, 'qualité$1']
];
const boundary = (re) => new RegExp('(?<![\\p{L}\\p{N}_])(?:' + re.source + ')(?![\\p{L}\\p{N}_])', 'giu');
const FIX_TYPO = [
  [/(?<=\S) {2,}(?=\S)/gu, ' ', 'Espaces en double', 'Double spaces'], [/(?<=\S) +(?=,(?!\d)|\.(?:\s|$))/gu, '', 'Espace avant la ponctuation', 'Space before punctuation'],
  [/,(?=\p{L})/gu, ', ', 'Espace après la virgule', 'Space after comma'], [/(?<=\p{Ll}{2})\.(?=\p{Lu}\p{Ll}{2})/gu, '. ', 'Espace après le point', 'Space after full stop'],
  [/(?<![\p{L}\p{N}_-])(?!(?:nous|vous) )(\p{L}{2,}) \1(?![\p{L}\p{N}_-])/giu, '$1', 'Mot répété', 'Repeated word']
];
function findFixes(text) {
  /* Les adresses e-mail et les liens sont masqués (même longueur) pour ne jamais les modifier. */
  const mask = String(text).replace(new RegExp(EMAIL_RE.source + '|' + URL_RE.source, 'gi'), (m) => '\u0001'.repeat(m.length));
  const found = [];
  const scan = (re, rep, label) => {
    for (const m of mask.matchAll(re)) {
      const sticky = new RegExp(re.source, re.flags.replace('g', '') + 'y'); sticky.lastIndex = m.index;
      const out = mask.replace(sticky, rep); let to = out.slice(m.index, m.index + m[0].length + out.length - mask.length);
      if (!label) { if (m[0].length > 1 && m[0] === m[0].toLocaleUpperCase('fr')) to = to.toLocaleUpperCase('fr'); else if (m[0][0] !== m[0][0].toLocaleLowerCase('fr')) to = to.charAt(0).toLocaleUpperCase('fr') + to.slice(1); }
      const start = m.index, end = start + m[0].length; const from = text.slice(start, end);
      if (to !== from && !found.some((f) => start < f.end && end > f.start || start === f.start)) found.push({ start, end, from, to, label: label || L('Orthographe', 'Spelling') });
    }
  };
  if (isFrench(text)) for (const [re, rep] of FIX_FR) scan(boundary(re), rep, '');
  for (const [re, rep, fr, en] of FIX_TYPO) scan(re, rep, L(fr, en));
  return found.sort((a, b) => a.start - b.start);
}
const applyFixes = (text, fixes) => [...fixes].sort((a, b) => b.start - a.start).reduce((t, f) => t.slice(0, f.start) + f.to + t.slice(f.end), text);

/* ---------- Comparaison avec une annonce ---------- */
const STOP = new Set(('les des une aux dans pour par sur avec sans sous ces son ses vos votre nos notre leur leurs elle nous vous ils elles qui que quoi dont est sont etre avoir ont sera seront ete plus moins tres bien tout tous toute toutes autre autres meme aussi ainsi comme pas non oui chez vers entre apres avant afin lors selon pendant depuis jusqu poste postes offre offres emploi profil recherche recherchons recherchee mission missions candidat candidate candidats candidature entreprise societe travail travailler annee annees ans minimum niveau bac sein cadre devez serez savez disposez avez justifiez dote capable capacite capacites bonne bonnes bon connaissance connaissances maitrise experience experiences formation diplome type contrat cdi cdd lieu salaire date envoyer lettre motivation mail email adresse contact abidjan cote ivoire etes faire fait tant taches principales description responsabilites qualites requises souhaitee souhaite avantages merci veuillez cette cet alors etant ayant chaque the and for with without from are been will you your our their this that these those which what job role position company team work working years year skills candidate apply application required requirements ability strong good knowledge have has must should can new all any other into who how about').split(' '));
const SKILL_PHRASES = ['service client', 'relation client', 'gestion de projet', 'travail en equipe', 'pack office', 'microsoft office', 'marketing digital', 'reseaux sociaux', 'community management', 'gestion des stocks', 'comptabilite generale', 'saisie de donnees', 'permis de conduire', 'permis b', 'sens de l organisation', 'sens du relationnel', 'esprit d equipe', 'base de donnees', 'developpement web', 'developpement mobile', 'design graphique', 'ui ux', 'ressources humaines', 'gestion administrative', 'project management', 'customer service', 'data analysis'];
const SKILL_WORDS = new Set('excel word powerpoint outlook sage saari odoo sap python java javascript typescript php sql mysql react angular vue node flutter kotlin swift android ios html css wordpress photoshop illustrator figma canva indesign autocad revit anglais espagnol allemand arabe chinois francais comptabilite facturation caisse vente prospection negociation logistique approvisionnement accueil secretariat redaction communication marketing finance audit paie recrutement maintenance reseaux securite cybersecurite linux windows git docker cuisine patisserie coiffure couture plomberie electricite soudure mecanique conduite livraison sante enseignement pedagogie rigueur autonomie organisation ponctualite dynamisme adaptabilite english french'.split(' '));
const normWords = (t) => ' ' + deburr(t).replace(/[^a-z0-9+#]+/g, ' ').trim() + ' ';
const hasTerm = (hay, term) => { const stem = term.length > 4 ? term.replace(/[sx]$/, '') : term; return new RegExp(' ' + stem.replace(/[+#]/g, '\\$&') + '(s|es|x|e)? ').test(hay); };
function offerKeywords(offer) {
  const orig = String(offer).split(/[^\p{L}\p{N}+#]+/u).filter(Boolean); const norm = orig.map((w) => deburr(w)); const out = []; const used = new Set();
  const push = (key, label, weight) => { const k = key.replace(/[sx]$/, ''); if (!out.some((o) => o.k === k)) out.push({ k, key, label, weight }); };
  for (const phrase of SKILL_PHRASES) { const p = phrase.split(' '); for (let i = 0; i + p.length <= norm.length; i++) if (p.every((w, j) => norm[i + j] === w)) { push(phrase, orig.slice(i, i + p.length).join(' ').replace(/\b([ld]) (?=\p{L})/giu, '$1’'), 100); p.forEach((_, j) => used.add(i + j)); break; } }
  const freq = new Map();
  norm.forEach((w, i) => { if (used.has(i) || STOP.has(w) || /^\d+$/.test(w) || (w.length < 4 && !SKILL_WORDS.has(w))) return; const k = w.length > 4 ? w.replace(/[sx]$/, '') : w; const e = freq.get(k) || { key: w, label: orig[i], n: 0, known: SKILL_WORDS.has(w) || SKILL_WORDS.has(k) }; e.n++; if (orig[i] === orig[i].toLocaleLowerCase('fr')) e.label = orig[i]; /* « Excel » garde sa majuscule, un mot courant la perd */ freq.set(k, e); });
  for (const e of freq.values()) if (e.known || e.n >= 2) push(e.key, e.label, (e.known ? 50 : 0) + e.n);
  return out.sort((a, b) => b.weight - a.weight).slice(0, 24);
}
function compareOffer(cvText, offer) { const hay = normWords(cvText); return offerKeywords(offer).map((k) => Object.assign(k, { found: hasTerm(hay, k.key) })); }
/* Remonte en tête de la rubrique Compétences celles que l’annonce demande, sans rien ajouter ni retirer. */
function highlightSkills(text, offer) {
  const p = parseCV(text); const off = normWords(offer); let changed = false;
  const score = (item) => { const words = normWords(item).trim().split(' ').filter((w) => w.length > 2 && !STOP.has(w)); return words.some((w) => hasTerm(off, w)) ? 0 : 1; };
  const sort = (a) => { const r = a.map((v, i) => [v, i]).sort((x, y) => score(x[0]) - score(y[0]) || x[1] - y[1]).map((x) => x[0]); if (r.some((v, i) => v !== a[i])) changed = true; return r; };
  for (const s of p.sections.filter((x) => x.key === 'skills')) {
    const lines = trimBlank(s.lines);
    s.lines = lines.length === 1 && /[,;|]/.test(lines[0]) ? [(BULLET.exec(lines[0]) || [''])[0] + sort(lines[0].replace(BULLET, '').split(/\s*[,;|]\s*/).filter(Boolean)).join(', ')] : sort(lines);
  }
  return changed ? buildText(p.header, p.sections) : null;
}
function addSkill(text, skill) {
  const p = parseCV(text); const label = skill.charAt(0).toLocaleUpperCase('fr') + skill.slice(1);
  let s = p.sections.find((x) => x.key === 'skills');
  if (!s) { s = { key: 'skills', title: isFrench(text) ? 'Compétences' : 'Skills', lines: [] }; p.sections.push(s); }
  const lines = trimBlank(s.lines);
  if (lines.length === 1 && /,/.test(lines[0])) lines[0] = lines[0].replace(/[\s.]+$/, '') + ', ' + label; else lines.push((lines.some((l) => BULLET.test(l)) ? '• ' : '') + label);
  s.lines = lines; return buildText(p.header, p.sections);
}

/* ---------- Texte <-> profil ---------- */
function profileText(p, lang) {
  const lab = cvLabels(lang); const out = [[p.fullName, p.jobTitle, [p.email, p.phone].map(str).filter(Boolean).join(', '), p.address, p.linkedin, p.website].map(str).filter(Boolean).join('\n')];
  const sec = (title, lines) => { const l = lines.map(str).filter(Boolean); if (l.length) out.push([title, ...l].join('\n')); };
  const bullets = (t) => str(t).split('\n').map((x) => x.replace(BULLET, '')).filter(Boolean).map((x) => '• ' + x);
  sec(lab.profile, [p.summary]);
  sec(lab.exp, p.experiences.flatMap((e) => [[e.title, e.company, e.location].map(str).filter(Boolean).join(', ') + (dateRange(e, lab) ? ` (${dateRange(e, { present: lab.present.toLowerCase() })})` : ''), ...bullets(e.description)]));
  sec(lab.edu, p.educations.flatMap((e) => [[e.degree, e.school].map(str).filter(Boolean).join(', ') + (str(e.period) ? ` (${e.period})` : ''), ...bullets(e.description)]));
  sec(lab.skills, [p.skills.map((s) => str(s.name)).filter(Boolean).join(', ')]);
  sec(lab.certs, p.certifications.map((c) => [c.name, c.issuer, c.year].map(str).filter(Boolean).join(', ')));
  sec(lab.langs, p.languages.map((l) => [l.name, l.level].map(str).filter(Boolean).join(' : ')));
  sec(lab.interests, [p.interests.join(', ')]);
  return out.filter(Boolean).join('\n\n');
}
const MONTHS = '(?:janv?(?:ier)?|f[ée]vr?(?:ier)?|mars|avr(?:il)?|mai|juin|juil(?:let)?|ao[ûu]t|sept?(?:embre)?|oct(?:obre)?|nov(?:embre)?|d[ée]c(?:embre)?|jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|september|october|november|december)\\.?';
const ONE_DATE = `(?:(?:${MONTHS}|\\d{1,2}\\s*/)\\s*)?(?:19|20)\\d{2}`;
const RANGE_RE = new RegExp(`(?:depuis\\s+|since\\s+)?(${ONE_DATE})(?:\\s*(?:-|–|—|à|au|to|/(?=\\s))\\s*(${ONE_DATE}|pr[ée]sent|aujourd[’']hui|actuel(?:lement)?|ce jour|now|today))?`, 'i');
function splitEntry(line) {
  const parts = line.split(/\s+(?:[-–—|]|chez|at)\s+|\s*\|\s*|,\s+/i).map(str).filter(Boolean);
  return [parts[0] || '', parts[1] || '', parts.slice(2).join(', ')];
}
function parseEntries(lines) {
  const items = []; let cur = null, gap = false;
  const dated = lines.some((l) => !BULLET.test(l) && RANGE_RE.test(l));
  const dateOnly = (l) => { const m = RANGE_RE.exec(l); return !!m && !(l.slice(0, m.index) + l.slice(m.index + m[0].length)).replace(/[\s,:|()[\]–—-]+/g, ''); };
  /* Vrai si les dates d’une nouvelle entrée arrivent une ou deux lignes plus bas. */
  const opensEntry = (i) => { const [n1, n2] = lines.slice(i + 1).filter((l) => str(l) && !BULLET.test(l)); return !!n1 && (dateOnly(n1) || (!!n2 && !RANGE_RE.test(n1) && dateOnly(n2))); };
  lines.forEach((raw, i) => {
    if (!str(raw)) { gap = true; return; }
    const afterGap = gap; gap = false;
    const bullet = BULLET.test(raw); const line = str(raw.replace(BULLET, '')); if (!line) return;
    if (bullet && cur) { cur.desc.push(line); return; }
    const m = RANGE_RE.exec(line); let rest = line;
    if (m) rest = str((line.slice(0, m.index) + ' ' + line.slice(m.index + m[0].length)).replace(/\(\s*\)|\[\s*\]/g, '').replace(/^[\s,:|–—-]+|[\s,:|–—(-]+$/g, ''));
    const dates = m ? { start: str(m[1]), end: str(m[2] || ''), current: /^(depuis|since)/i.test(m[0]) || /pr[ée]sent|aujourd|actuel|ce jour|now|today/i.test(m[2] || ''), raw: str(m[0]) } : null;
    if (dates && !rest) { if (cur && !cur.dates) cur.dates = dates; else { cur = { a: '', b: '', c: '', dates, desc: [] }; items.push(cur); } return; }
    if (cur && !cur.a) { [cur.a, cur.b, cur.c] = splitEntry(rest); if (dates) cur.dates = dates; return; }
    if (cur && !dates && !cur.desc.length && !cur.b) { [cur.b, cur.c] = splitEntry(rest); return; }
    if (cur && !dates && ((dated && cur.dates && !afterGap && !opensEntry(i)) || /[.;]$/.test(line) || line.length > 80)) { cur.desc.push(line); return; }
    cur = { a: '', b: '', c: '', dates, desc: [] }; [cur.a, cur.b, cur.c] = splitEntry(rest); items.push(cur);
  });
  return items;
}
function textToProfile(text) {
  const p = parseCV(text); const out = { experiences: [], educations: [], skills: [], languages: [], certifications: [], interests: [] };
  const head = [...p.header, ...sectionText(p, 'contact')].map(str).filter(Boolean);
  const email = EMAIL_RE.exec(text); if (email) out.email = email[0];
  out.phone = findPhone(head.join('\n')) || findPhone(text);
  const web = head.join('\n').replace(new RegExp(EMAIL_RE.source, 'g'), ' ').match(new RegExp(URL_RE.source, 'gi')) || [];
  for (const u of web) { if (/linkedin/i.test(u)) out.linkedin = u; else out.website = u; }
  const plain = head.filter((l) => !EMAIL_RE.test(l) && !URL_RE.test(l) && !findPhone(l) && !/^(curriculum vitae|cv)$/i.test(l));
  const name = plain.find((l) => /^[\p{L}’' .-]{4,50}$/u.test(l) && l.split(/\s+/).length >= 2 && l.split(/\s+/).length <= 6);
  if (name) out.fullName = name === name.toLocaleUpperCase('fr') ? name.toLocaleLowerCase('fr').replace(/(^|[\s-])\p{L}/gu, (c) => c.toLocaleUpperCase('fr')) : name;
  const rest = plain.filter((l) => l !== name);
  const addr = rest.find((l) => /(abidjan|cocody|yopougon|plateau|marcory|treichville|bouak[ée]|yamoussoukro|san[- ]pedro|korhogo|daloa|rue |avenue|boulevard|quartier|^adresse|paris|dakar|bamako|ouagadougou|cotonou|lom[ée]|douala)/i.test(l));
  if (addr) out.address = addr.replace(/^adresse\s*:\s*/i, '');
  const title = rest.find((l) => l !== addr && l.length <= 70 && !/:/.test(l)); if (title) out.jobTitle = title;
  out.summary = sectionText(p, 'profile').map((l) => str(l.replace(BULLET, ''))).join(' ');
  const block = (key) => p.sections.filter((s) => s.key === key).flatMap((s) => trimBlank(s.lines));
  out.experiences = parseEntries(block('exp')).map((e) => ({ id: uid('x'), title: e.a, company: e.b, location: e.c, start: e.dates ? e.dates.start : '', end: e.dates && !e.dates.current ? e.dates.end : '', current: !!(e.dates && e.dates.current), description: e.desc.join('\n') }));
  out.educations = parseEntries(block('edu')).map((e) => ({ id: uid('e'), degree: e.a, school: [e.b, e.c].filter(Boolean).join(', '), period: e.dates ? e.dates.raw : '', description: e.desc.join('\n') }));
  const items = (key) => sectionText(p, key).flatMap((l) => str(l.replace(BULLET, '')).split(/\s*(?:[;|•]|,(?![^(]*\)))\s*/)).map(str).filter(Boolean);
  out.skills = items('skills').filter((s) => s.length <= 60).slice(0, 40).map((s) => ({ id: uid('s'), name: s.replace(/\.$/, ''), level: 50 }));
  /* Un niveau seul sur sa ligne complète la langue qui précède. */
  const spoken = [];
  for (const s of items('lang')) { if (spoken.length && /^(natif|native|(langue )?maternelle?|courant|fluent|bilingue|bilingual|bon niveau|good|intermediaire|intermediate|moyen|scolaire|notions|debutant|basic|beginner|[abc][12])$/.test(deburr(s))) spoken[spoken.length - 1] += ` (${s})`; else spoken.push(s); }
  out.languages = spoken.slice(0, 10).map((s) => { const m = /^(.+?)\s*(?:[:(–—]|\s-\s)\s*([^)]*)\)?$/.exec(s); const name2 = m ? str(m[1]) : s; const lv = m ? deburr(m[2]) : ''; const level = /natif|matern|native/.test(lv) ? 'Natif' : /courant|fluent|bilingue|c1|c2/.test(lv) ? 'Courant' : /bon|good|b2/.test(lv) ? 'Bon niveau' : /interm|moyen|b1|scolaire/.test(lv) ? 'Intermédiaire' : /notion|debut|basic|a1|a2/.test(lv) ? 'Notions' : 'Courant'; return { id: uid('l'), name: name2, level }; });
  out.certifications = sectionText(p, 'cert').map((l) => ({ id: uid('c'), name: str(l.replace(BULLET, '')), issuer: '', year: '' }));
  out.interests = items('int').slice(0, 20);
  return out;
}

/* ---------- Export du texte ---------- */
function textBlocks(text) {
  const p = parseCV(text); const head = trimBlank(p.header).filter((l) => str(l));
  return { head, sections: p.sections };
}
function textPdf(text) {
  const { head, sections } = textBlocks(text); const M = 52;
  const doc = Engine.doc(A4.w, A4.h, (ops) => ops.push({ t: 'rect', x: 0, y: 0, w: A4.w, h: A4.h, fill: '#ffffff' }));
  const fl = new Flow(doc, { x: M, w: A4.w - M * 2, top: 50, bottom: A4.h - 50 }); doc.page(0);
  const st = (size, wt = 400, c = '#1c2030') => ({ f: 'sans', size, wt, c });
  head.forEach((l, i) => fl.text(l.replace(BULLET, ''), i === 0 ? st(18, 700, '#14213d') : st(10, 400, '#4a5066')));
  const body = (l) => { if (!str(l)) { fl.gap(5); return; } const b = BULLET.test(l); fl.text(b ? l.replace(BULLET, '') : l, st(10), b ? { bullet: '#14213d', indent: 12 } : {}); };
  if (!sections.length && head.length > 8) return textPlainPdf(text);
  for (const s of sections) { fl.gap(14); fl.ensure(50); fl.text(s.title, st(12, 700, '#14213d')); fl.ops().push({ t: 'line', x1: M, y1: fl.y + 2, x2: A4.w - M, y2: fl.y + 2, stroke: '#14213d', sw: 0.8 }); fl.y += 8; trimBlank(s.lines).forEach(body); }
  return doc;
}
function textPlainPdf(text) {
  const doc = Engine.doc(A4.w, A4.h, (ops) => ops.push({ t: 'rect', x: 0, y: 0, w: A4.w, h: A4.h, fill: '#ffffff' }));
  const fl = new Flow(doc, { x: 52, w: A4.w - 104, top: 50, bottom: A4.h - 50 }); doc.page(0);
  for (const l of text.split('\n')) { if (!str(l)) fl.gap(7); else fl.text(l, { f: 'sans', size: 10.2, wt: 400, c: '#1c2030' }); }
  return doc;
}
function textDocx(text) {
  const { head, sections } = textBlocks(text);
  const line = (l) => (str(l) ? { type: BULLET.test(l) ? 'li' : 'p', text: l.replace(BULLET, ''), after: 40 } : null);
  return docxBlob([...head.map((l, i) => (i === 0 ? { type: 'title', text: l } : { text: l, after: 0 })), ...sections.flatMap((s) => [{ type: 'h', text: s.title }, ...trimBlank(s.lines).map(line)])], { title: head[0] || 'CV' });
}

/* ---------- Import de fichiers ---------- */
const PDFJS = { base: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/', files: [['pdf.min.js', 'sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ=='], ['pdf.worker.min.js', 'sha512-BbrZ76UNZq5BhH7LL7pn9A4TKQpQeNCHOo65/akfelcIBbcVvYWOFQKPXIrykE3qZxYjmDX573oa4Ywsc7rpTw==']] };
function loadScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const s = h('script', { src, integrity, crossOrigin: 'anonymous', referrerPolicy: 'no-referrer' });
    const t = setTimeout(() => { s.remove(); reject(new Error('timeout')); }, 25000);
    s.onload = () => { clearTimeout(t); resolve(); }; s.onerror = () => { clearTimeout(t); s.remove(); reject(new Error('network')); };
    document.head.append(s);
  });
}
async function loadPdfJs() {
  if (window.pdfjsLib && window.pdfjsWorker) return window.pdfjsLib;
  try { for (const [f, sri] of PDFJS.files) await loadScript(PDFJS.base + f, sri); }
  catch (e) { throw new Error(L('Lire un PDF demande une connexion Internet la première fois. Vous pouvez aussi importer un fichier Word ou coller le texte.', 'Reading a PDF needs an internet connection the first time. You can also import a Word file or paste the text.')); }
  return window.pdfjsLib;
}
/* Reconstitue les lignes, y compris pour les CV à deux colonnes. */
function pageLines(items, width) {
  const its = items.filter((i) => str(i.str)).map((i) => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, size: Math.abs(i.transform[3]) || 10 }));
  if (!its.length) return [];
  /* Une vraie colonne porte assez de texte des deux côtés. Des dates alignées à droite, sur la même ligne que les titres, n’en forment pas une. */
  let gutter = null; const chars = (a) => a.reduce((n, i) => n + i.s.length, 0); const total = chars(its);
  for (let x = width * 0.24; x <= width * 0.76; x += 4) {
    const cross = its.filter((i) => i.x < x && i.x + i.w > x).length; const left = its.filter((i) => i.x + i.w <= x), right = its.filter((i) => i.x >= x);
    if (cross > Math.max(2, its.length * 0.03) || chars(left) < total * 0.1 || chars(right) < total * 0.1 || (gutter && cross >= gutter.cross)) continue;
    if (right.filter((i) => left.some((j) => Math.abs(j.y - i.y) < 1.5)).length > right.length * 0.75) continue;
    gutter = { x, cross };
  }
  /* La colonne la plus large (nom, expériences) est lue avant la colonne latérale. */
  const side = (a) => a.filter((i) => i.x + i.w <= gutter.x), main = (a) => a.filter((i) => i.x >= gutter.x);
  const groups = !gutter ? [its] : [its.filter((i) => i.x < gutter.x && i.x + i.w > gutter.x), ...(gutter.x > width / 2 ? [side(its), main(its)] : [main(its), side(its)])];
  return groups.flatMap((g) => {
    const rows = [];
    for (const i of g.sort((a, b) => b.y - a.y || a.x - b.x)) { const r = rows.find((q) => Math.abs(q.y - i.y) < i.size * 0.45); if (r) r.items.push(i); else rows.push({ y: i.y, size: i.size, items: [i] }); }
    const out = []; let prev = null;
    for (const r of rows.sort((a, b) => b.y - a.y)) {
      if (prev != null && prev - r.y > r.size * 2.1) out.push('');
      let line = '', end = null;
      for (const i of r.items.sort((a, b) => a.x - b.x)) { if (end != null && i.x - end > i.size * 0.18 && !/\s$/.test(line) && !/^\s/.test(i.s)) line += ' '; line += i.s; end = i.x + i.w; }
      out.push(line.trim()); prev = r.y;
    }
    return out.concat('');
  });
}
async function pdfText(file) {
  const lib = await loadPdfJs();
  /* isEvalSupported: false neutralise la faille CVE-2024-4367 de cette version. */
  const task = lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
  const pdf = await task.promise; const out = [];
  for (let n = 1; n <= Math.min(pdf.numPages, 8); n++) { const page = await pdf.getPage(n); const c = await page.getTextContent(); out.push(...pageLines(c.items, page.getViewport({ scale: 1 }).width)); }
  await task.destroy();
  return out.filter((l) => !/(^|, )page \d+ ?\/ ?\d+$/i.test(l)).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
async function importText(file) {
  if (file.size > 10 * 1024 * 1024) throw new Error(L('Fichier trop lourd (10 Mo maximum).', 'File too large (10 MB maximum).'));
  const ext = (/\.([a-z0-9]+)$/i.exec(file.name) || [, ''])[1].toLowerCase();
  let text;
  if (ext === 'pdf') text = await pdfText(file);
  else if (ext === 'docx') text = await docxText(file);
  else if (ext === 'txt' || ext === 'md' || file.type.startsWith('text/')) text = await file.text();
  else throw new Error(L('Format non pris en charge. Choisissez un PDF, un Word (.docx) ou un fichier texte.', 'Unsupported format. Choose a PDF, Word (.docx) or text file.'));
  if (str(text).length < 20) throw new Error(ext === 'pdf' ? L('Ce PDF semble être une image scannée : aucun texte à lire. Collez le texte à la main.', 'This PDF looks like a scan: there is no text to read. Paste the text manually.') : L('Aucun texte trouvé dans ce fichier.', 'No text found in this file.'));
  return str(text).slice(0, 60000);
}

/* ---------- Entretien ---------- */
function interviewQuestions(p, offer, job) {
  const target = str(job) || str(p.jobTitle) || L('ce poste', 'this role'); const exp = p.experiences.find((e) => str(e.title)); const edu = p.educations.find((e) => str(e.degree)); const skills = p.skills.map((s) => str(s.name)).filter(Boolean).slice(0, 3);
  const cite = [edu && edu.degree, exp && [exp.title, exp.company].filter(str).join(', '), skills.join(', ')].filter(Boolean);
  const q = [
    ['pres', L('Présentez-vous en deux minutes.', 'Introduce yourself in two minutes.'), cite.length ? L('Appuyez-vous sur : ', 'Build on: ') + cite.join(' ; ') : L('Formation, expérience, puis ce que vous cherchez.', 'Education, experience, then what you are looking for.')],
    ['why', L(`Pourquoi ce poste (${target}) et pourquoi notre entreprise ?`, `Why this role (${target}) and why our company?`), L('Citez un fait précis sur l’entreprise et un lien avec votre parcours.', 'Mention a specific fact about the company and a link to your background.')],
    ['win', L('Racontez une réussite concrète.', 'Describe a concrete success.'), exp ? L(`Partez de votre poste « ${exp.title} » : la situation, ce que vous avez fait, le résultat.`, `Start from “${exp.title}”: situation, action, result.`) : L('La situation, ce que vous avez fait, le résultat.', 'Situation, action, result.')],
    ['hard', L('Racontez une difficulté et comment vous l’avez gérée.', 'Describe a difficulty and how you handled it.'), L('Restez factuel, terminez par ce que vous avez appris.', 'Stay factual and end with what you learned.')],
    ['weak', L('Quel point souhaitez-vous améliorer ?', 'What would you like to improve?'), L('Un point réel, et ce que vous faites pour progresser.', 'A real one, and what you do about it.')],
    ...compareOffer(profileText(p, 'fr'), offer || '').filter((k) => k.weight >= 50).slice(0, 4).map((k) => ['k_' + k.k.replace(/\W+/g, '_'), L(`L’annonce demande « ${k.label} ». Quelle est votre pratique ?`, `The advert asks for “${k.label}”. What is your experience?`), k.found ? L('Préparez un exemple précis.', 'Prepare a specific example.') : L('Absent de votre profil : dites honnêtement votre niveau et comment vous apprendrez.', 'Not in your profile: be honest about your level and how you will learn.')]),
    ['avail', L('Quand pouvez-vous commencer et quelles sont vos attentes salariales ?', 'When can you start and what salary do you expect?'), [p.availability, p.salary].map(str).filter(Boolean).join(' ; ') || L('Renseignez-vous sur les salaires pratiqués avant l’entretien.', 'Check typical salaries before the interview.')],
    ['ask', L('Quelles questions avez-vous pour nous ?', 'What questions do you have for us?'), L('Par exemple : les priorités des trois premiers mois, l’équipe, la suite du recrutement.', 'For example: priorities of the first three months, the team, next steps.')]
  ];
  return q.map(([key, question, hint]) => ({ key, question, hint }));
}

/* Remplit le profil à partir d’un texte de CV, après choix des rubriques. */
function profileImportModal(source) {
  const found = textToProfile(source); const cur = S().profile;
  const groups = [['identity', L('Identité et contact', 'Identity and contact'), ['fullName', 'jobTitle', 'email', 'phone', 'address', 'linkedin', 'website'].filter((k) => str(found[k])).map((k) => found[k])], ['summary', L('Profil', 'Profile'), found.summary ? [found.summary.slice(0, 160) + (found.summary.length > 160 ? '…' : '')] : []],
    ['experiences', L('Expériences', 'Experience'), found.experiences.map((e) => [e.title, e.company, dateRange(e, { present: L('aujourd’hui', 'present') })].filter(Boolean).join(', '))], ['educations', L('Formations', 'Education'), found.educations.map((e) => [e.degree, e.school, e.period].filter(Boolean).join(', '))],
    ['skills', L('Compétences', 'Skills'), found.skills.map((s) => s.name)], ['languages', L('Langues', 'Languages'), found.languages.map((l) => `${l.name} (${l.level})`)], ['certifications', 'Certifications', found.certifications.map((c) => c.name)], ['interests', L('Centres d’intérêt', 'Interests'), found.interests]].filter((g) => g[2].length);
  if (!groups.length) return toast(L('Aucune information reconnue. Ajoutez des titres comme « Expérience » ou « Formation ».', 'Nothing recognised. Add headings such as “Experience” or “Education”.'), { type: 'error' });
  const pick = new Set(groups.map((g) => g[0])); let mode = 'empty';
  modal(L('Remplir mon profil avec ce texte', 'Fill my profile from this text'), (body, foot, close) => {
    append(body, [h('p', {}, L('La lecture automatique peut se tromper : vérifiez chaque rubrique après l’import.', 'Automatic reading can be wrong: check every section afterwards.')),
      ...groups.map(([k, label, values]) => h('div', { class: 'found' }, h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => { if (e.target.checked) pick.add(k); else pick.delete(k); } }), h('strong', {}, `${label} (${values.length})`)), h('ul', { class: 'bul' }, values.slice(0, 8).map((v) => h('li', {}, v))))),
      segmented([['empty', L('Compléter seulement ce qui est vide', 'Only fill what is empty')], ['replace', L('Remplacer ce qui est coché', 'Replace checked items')]], mode, (v) => { mode = v; })]);
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Importer dans mon profil', 'Import into profile'), () => {
      if (str(cur.fullName) || cur.experiences.length || cur.educations.length) Docs.cv(L('CV avant import du texte', 'Résumé before text import'), { force: true });
      for (const [k] of groups) {
        if (!pick.has(k)) continue;
        if (k === 'identity') { for (const f of ['fullName', 'jobTitle', 'email', 'phone', 'address', 'linkedin', 'website']) if (str(found[f]) && (mode === 'replace' || !str(cur[f]))) cur[f] = found[f]; }
        else if (k === 'summary') { if (mode === 'replace' || !str(cur.summary)) cur.summary = found.summary; }
        else if (mode === 'replace' || !cur[k].length) cur[k] = found[k];
      }
      Store.touch(); Store.log(L('Profil complété depuis un texte', 'Profile filled from text')); close(); go('cv'); toast(L('Profil mis à jour. Relisez chaque rubrique.', 'Profile updated. Review each section.'));
    }, 'primary')]);
  }, { wide: true });
}

/* Bouton « Importer un CV » : lit un PDF, un Word ou un texte, puis propose de remplir le profil. */
function importCvControl(cls = '') {
  const input = h('input', { type: 'file', accept: '.pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain', class: 'sr', tabIndex: -1, 'aria-label': L('CV à importer', 'Résumé to import') });
  const label = () => L('Importer un CV', 'Import a résumé');
  const button = btn(label(), () => input.click(), cls, 'upload');
  input.addEventListener('change', async () => {
    const file = input.files[0]; input.value = ''; if (!file) return;
    button.disabled = true; button.lastChild.textContent = L('Lecture en cours…', 'Reading…');
    try { profileImportModal(await importText(file)); }
    catch (e) { toast(e.message || L('Ce fichier n’a pas pu être lu.', 'This file could not be read.'), { type: 'error' }); }
    button.disabled = false; button.lastChild.textContent = label();
  });
  return h('span', { class: 'import-cv' }, button, input);
}

/* Studio et assistant : réservés à Premium. Les documents déjà créés restent dans Documents. */
function premiumLocked(main, what) {
  const studio = what === 'studio';
  append(main, [pageHead(studio ? 'Studio' : L('Assistant CV', 'Résumé assistant'), L('Fonction de la formule Premium.', 'A Premium plan feature.')),
    h('section', { class: 'card center' }, h('h2', {}, studio ? L('Le Studio fait partie de Premium', 'Studio is part of Premium') : L('L’assistant CV fait partie de Premium', 'The résumé assistant is part of Premium')),
      h('p', {}, studio ? L('Créez votre portfolio en ligne, vos cartes de visite, affiches et logos, à partir de votre profil.', 'Build your online portfolio, business cards, posters and logos from your profile.') : L('Analysez votre CV, corrigez-le, adaptez-le à une offre et préparez l’entretien avec des questions ciblées.', 'Analyse your résumé, fix it, adapt it to a job offer and prepare the interview.')),
      h('p', { class: 'muted' }, L('Vos documents déjà enregistrés restent dans « Documents ». Le CV, les lettres et les offres restent disponibles avec votre formule actuelle.', 'Your saved documents stay in “Documents”.')),
      btn(L('Voir les formules', 'View plans'), () => Plan.plans(), 'primary big', 'check'))]);
}
IN.views.assistant = (main) => {
  if (!Plan.ent().assistant) return premiumLocked(main, 'assistant');
  const A = S().assistant; if (!Array.isArray(A.undo)) A.undo = []; if (!A.answers || typeof A.answers !== 'object') A.answers = {};
  const area = h('textarea', { class: 'cv-text', rows: 24, value: A.text, 'aria-label': L('Texte de votre CV', 'Your résumé text'), placeholder: L('Collez ici le texte de votre CV, importez un fichier, ou reprenez votre profil.', 'Paste your résumé text here, import a file, or start from your profile.') });
  const results = h('div', { class: 'results' }); const undoBtn = btn(L('Annuler la dernière modification', 'Undo last change'), () => { const t = A.undo.pop(); if (t == null) return; A.text = area.value = t; Store.touch(); syncUndo(); drawTab(); toast(L('Version précédente rétablie.', 'Previous version restored.')); }, 'sm');
  const syncUndo = () => { undoBtn.disabled = !A.undo.length; };
  const setText = (text, message) => {
    if (text === A.text) return;
    if (str(A.text)) { A.undo.push(A.text); if (A.undo.length > 8) A.undo.shift(); }
    A.text = area.value = text; Store.touch(); syncUndo(); drawTab(); if (message) toast(message, str(A.undo[A.undo.length - 1]) ? { action: L('Annuler', 'Undo'), onAction: () => undoBtn.click() } : {});
  };
  const need = () => { if (str(A.text)) return false; toast(L('Ajoutez d’abord le texte de votre CV.', 'Add your résumé text first.'), { type: 'error' }); split.dataset.pane = 'edit'; area.focus(); return true; };
  const fileInput = h('input', { type: 'file', accept: '.pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain', class: 'sr', tabIndex: -1, 'aria-label': L('Fichier à importer', 'File to import') });
  const importBtn = btn(L('Importer un fichier', 'Import a file'), () => fileInput.click(), '', 'upload');
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0]; fileInput.value = ''; if (!file) return;
    importBtn.disabled = true; importBtn.lastChild.textContent = L('Lecture en cours…', 'Reading…');
    try { setText(await importText(file), L('Texte importé. Vérifiez qu’il est complet avant de continuer.', 'Text imported. Check it is complete before continuing.')); }
    catch (e) { toast(e.message || L('Ce fichier n’a pas pu être lu.', 'This file could not be read.'), { type: 'error' }); }
    importBtn.disabled = false; importBtn.lastChild.textContent = L('Importer un fichier', 'Import a file');
  });
  const exportText = (kind) => { if (need()) return; try { const base = `CV_${slug((parseCV(A.text).header.find((l) => str(l)) || '').slice(0, 40))}`; download(kind === 'pdf' ? Engine.pdfBlob(textPdf(A.text), { title: 'CV' }) : textDocx(A.text), `${base}.${kind}`); saveVersion(true); toast(L('Fichier téléchargé.', 'File downloaded.')); } catch (e) { fail(e); } };
  const saveVersion = (quiet) => { if (need()) return; Docs.save('text', `${L('Texte de CV', 'Résumé text')}${str(A.job) ? ', ' + A.job : ''}`, { text: A.text, offer: A.offer, job: A.job }); if (!quiet) toast(L('Version enregistrée dans Documents.', 'Version saved in Documents.')); };

  const fillProfile = () => { if (!need()) profileImportModal(A.text); };

  const drawAnalyse = () => {
    if (!str(A.text)) return replace(results, emptyState(L('Rien à analyser pour l’instant', 'Nothing to analyse yet'), L('Ajoutez votre texte : les repères s’affichent ici.', 'Add your text: the checks appear here.')));
    const r = analyzeCV(A.text); const ok = r.checks.filter((c) => c.ok); const todo = r.checks.filter((c) => !c.ok);
    replace(results, h('div', { class: 'checks' }, h('h2', { class: 'sub' }, L(`${ok.length} repères sur ${r.checks.length} sont en place`, `${ok.length} of ${r.checks.length} checks are in place`)), todo.length > 0 && h('ul', {}, todo.map((c) => h('li', { class: 'advice' }, h('strong', {}, c.label), h('span', {}, c.help))))),
      ok.length > 0 && h('details', { class: 'sec' }, h('summary', {}, h('span', { class: 'sec-title' }, L('Ce qui est en place', 'What is in place'))), h('ul', { class: 'sec-body bul' }, ok.map((c) => h('li', {}, c.label)))),
      h('p', { class: 'muted' }, L('Ces repères sont indicatifs. Ils ne garantissent ni un entretien ni le passage d’un logiciel de tri.', 'These checks are indicative. They guarantee neither an interview nor passing screening software.')));
  };
  const drawFix = () => {
    const fixes = str(A.text) ? findFixes(A.text) : []; const chosen = new Set(fixes.map((_, i) => i));
    const apply = btn(' ', () => setText(applyFixes(A.text, fixes.filter((_, i) => chosen.has(i))), L(`${chosen.size} correction(s) appliquée(s).`, `${chosen.size} correction(s) applied.`)), 'primary', 'check');
    const count = () => { apply.lastChild.textContent = L(`Appliquer ${chosen.size} correction(s)`, `Apply ${chosen.size} correction(s)`); apply.disabled = !chosen.size; }; count();
    const context = (f) => { const a = A.text.slice(Math.max(0, f.start - 24), f.start).replace(/^[\s\S]*\n/, ''), b = A.text.slice(f.end, f.end + 24).split('\n')[0]; return [a, h('del', {}, f.from), ' ', h('ins', {}, f.to), b]; };
    replace(results,
      !fixes.length ? h('p', {}, str(A.text) ? L('Aucune correction automatique à proposer. Ces règles ne repèrent qu’une partie des fautes : relisez, ou faites relire.', 'No automatic correction to suggest. These rules catch only some mistakes: proofread, or ask someone to.') : L('Ajoutez d’abord votre texte.', 'Add your text first.'))
        : [h('ul', { class: 'fixes' }, fixes.map((f, i) => h('li', {}, h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => { if (e.target.checked) chosen.add(i); else chosen.delete(i); count(); } }), h('span', {}, h('small', {}, f.label), h('span', { class: 'ctx' }, context(f))))))), apply],
      h('hr'), h('h2', { class: 'sub' }, L('Ordre des rubriques', 'Section order')), h('p', { class: 'muted' }, L('Garde votre en-tête en haut, puis Profil, Expérience, Formation, Compétences, Langues. Aucune ligne n’est supprimée.', 'Keeps your header on top, then Profile, Experience, Education, Skills, Languages. No line is removed.')),
      btn(L('Réorganiser les rubriques', 'Reorder sections'), () => { if (need()) return; const t = reorganize(A.text); if (t == null) toast(L('Aucun titre de rubrique reconnu. Ajoutez « Expérience », « Formation »… sur des lignes seules.', 'No section heading found. Add “Experience”, “Education”… on their own lines.'), { type: 'error' }); else if (t === A.text) toast(L('Les rubriques sont déjà dans cet ordre.', 'Sections are already in this order.')); else setText(t, L('Rubriques réorganisées.', 'Sections reordered.')); }));
  };
  const offerResults = h('div', {});
  const drawOfferResults = () => {
    if (!str(A.offer)) return replace(offerResults, h('p', { class: 'muted' }, L('Collez le texte d’une annonce pour voir les mots qu’elle emploie et ceux déjà présents dans votre CV.', 'Paste a job advert to see which of its words your résumé already uses.')));
    const k = compareOffer(A.text, A.offer); const yes = k.filter((x) => x.found), no = k.filter((x) => !x.found);
    replace(offerResults,
      !k.length ? h('p', {}, L('Aucun mot-clé net dans cette annonce.', 'No clear keyword in this advert.')) : [
        h('h2', { class: 'sub' }, L('Déjà dans votre CV', 'Already in your résumé')), h('div', { class: 'tags' }, yes.length ? yes.map((x) => h('span', { class: 'tag ok' }, x.label)) : h('span', { class: 'muted' }, L('Aucun pour l’instant.', 'None yet.'))),
        h('h2', { class: 'sub' }, L('Absents de votre CV', 'Missing from your résumé')), h('p', { class: 'muted' }, L('Touchez un mot pour l’ajouter à vos compétences, uniquement si vous la possédez vraiment.', 'Tap a word to add it to your skills, only if you really have it.')),
        h('div', { class: 'tags' }, no.length ? no.map((x) => h('button', { type: 'button', class: 'tag add', onclick: () => { if (need()) return; setText(addSkill(A.text, x.label), L(`« ${x.label} » ajouté aux compétences.`, `“${x.label}” added to skills.`)); } }, icon('plus'), x.label)) : h('span', { class: 'muted' }, L('Rien ne manque dans cette liste.', 'Nothing missing from this list.')))],
      h('div', { class: 'row' },
        btn(L('Mettre en tête les compétences demandées', 'Move requested skills first'), () => { if (need()) return; const t = highlightSkills(A.text, A.offer); if (t) setText(t, L('Compétences réordonnées.', 'Skills reordered.')); else toast(L('L’ordre convient déjà, ou aucune rubrique Compétences n’a été trouvée.', 'Order already fits, or no Skills section was found.')); }),
        btn(L('Préparer la lettre', 'Prepare the letter'), () => letterFor({ company: '', position: A.job || '', offer: A.offer }), '', 'mail'),
        btn(L('Suivre cette offre', 'Track this job'), () => applicationModal(null, { position: A.job || '', offer: A.offer }), '', 'briefcase')));
  };
  const drawOffer = () => {
    replace(results, h('div', { class: 'grid' }, field(L('Intitulé du poste', 'Job title'), A, 'job', { wide: true, placeholder: S().profile.jobTitle }), field(L('Texte de l’annonce', 'Advert text'), A, 'offer', { rows: 8, wide: true, onChange: debounce(() => { if (offerResults.isConnected) drawOfferResults(); }, 300) })), offerResults);
    drawOfferResults();
  };
  const drawInterview = () => {
    const qs = interviewQuestions(S().profile, A.offer, A.job);
    replace(results, h('p', { class: 'muted' }, L('Préparez vos réponses avec vos propres exemples. Elles sont enregistrées sur cet appareil.', 'Prepare answers with your own examples. They are saved on this device.')),
      h('ol', { class: 'questions' }, qs.map((q) => h('li', {}, h('label', { class: 'field wide' }, h('span', { class: 'lab' }, q.question), h('small', {}, q.hint), h('textarea', { rows: 3, value: A.answers[q.key] || '', oninput: (e) => { A.answers[q.key] = e.target.value; Store.touch(); } }))))),
      h('div', { class: 'row' }, btn(L('Télécharger ma fiche (PDF)', 'Download my sheet (PDF)'), () => { try { const t = [L('Préparation d’entretien', 'Interview preparation') + (str(A.job) ? ' : ' + A.job : ''), '', ...qs.flatMap((q) => [q.question, str(A.answers[q.key]) || '…', ''])].join('\n'); download(Engine.pdfBlob(textPlainPdf(t), { title: 'Entretien' }), 'Preparation_entretien.pdf'); } catch (e) { fail(e); } }, '', 'download')));
  };
  const TABS = { analyse: drawAnalyse, fix: drawFix, offer: drawOffer, interview: drawInterview };
  let tab = IN.aiTab || 'analyse';
  const drawTab = () => TABS[tab]();
  const later = debounce(() => { if (!results.isConnected) return; if (tab === 'offer') drawOfferResults(); else if (tab !== 'interview') drawTab(); }, 500);
  area.addEventListener('input', () => { A.text = area.value; Store.touch(); later(); });
  const tabs = segmented([['analyse', L('Analyser', 'Analyse')], ['fix', L('Corriger', 'Correct')], ['offer', L('Adapter', 'Adapt')], ['interview', L('Entretien', 'Interview')]], tab, (v) => { tab = IN.aiTab = v; drawTab(); }, L('Outils', 'Tools'));
  const left = h('div', { class: 'col-form' }, h('div', { class: 'row' }, importBtn, fileInput, btn(L('Reprendre mon profil', 'Use my profile'), () => { const t = profileText(S().profile, S().cv.lang); if (!str(S().profile.fullName)) return toast(L('Votre profil est encore vide.', 'Your profile is still empty.'), { type: 'error' }); setText(t, L('Texte créé à partir de votre profil.', 'Text built from your profile.')); }, '', 'cv')), area,
    h('div', { class: 'row' }, undoBtn, btn(L('Enregistrer une version', 'Save a version'), () => saveVersion(), 'sm'), btn('PDF', () => exportText('pdf'), 'sm', 'download'), btn('Word', () => exportText('docx'), 'sm', 'download'), btn(L('Remplir mon profil', 'Fill my profile'), fillProfile, 'sm', 'cv')));
  const split = h('div', { class: 'split assist', 'data-pane': 'edit' }, left, h('div', { class: 'pane-view' }, tabs, results));
  const mobile = segmented([['edit', L('Mon texte', 'My text')], ['view', L('Outils', 'Tools')]], 'edit', (v) => { split.dataset.pane = v; if (v === 'view') drawTab(); window.scrollTo(0, 0); }); mobile.classList.add('cv-tabs');
  append(main, [pageHead(L('Assistant CV', 'Résumé assistant'), L('Des règles qui travaillent sur votre appareil. Pas d’intelligence artificielle en ligne : votre texte n’est envoyé nulle part.', 'Rule-based tools running on your device. No online AI: your text is not sent anywhere.')), mobile, split]);
  syncUndo(); drawTab();
};

/* ===== 09-studio.js ===== */
/* Studio : affiches, flyers, publications, cartes, logos et portfolio. Tout reste en brouillon sur l’appareil. */
const STUDIO_KINDS = {
  poster: { fr: 'Affiche', en: 'Poster', dfr: 'Événement, promotion, annonce. Format A4.', den: 'Event, promotion, notice. A4.' },
  flyer: { fr: 'Flyer', en: 'Flyer', dfr: 'À distribuer. Format A5.', den: 'To hand out. A5.' },
  social: { fr: 'Publication réseaux', en: 'Social post', dfr: 'Carré, portrait ou story, avec légende.', den: 'Square, portrait or story, with caption.' },
  card: { fr: 'Carte de visite', en: 'Business card', dfr: 'Recto verso 85 × 55 mm, QR contact.', den: 'Two sides, 85 × 55 mm, contact QR.' },
  logo: { fr: 'Logo', en: 'Logo', dfr: 'Initiales ou symbole, export PNG, SVG, PDF.', den: 'Initials or symbol, PNG, SVG, PDF.' },
  portfolio: { fr: 'Portfolio', en: 'Portfolio', dfr: 'Une page web créée depuis votre profil.', den: 'A web page built from your profile.' }
};
const STUDIO_PALETTES = {
  marine: ['Marine', 'Navy', '#101f40', '#f2c14e'], corail: ['Corail', 'Coral', '#fff3ec', '#d9482b'], emeraude: ['Émeraude', 'Emerald', '#0f3d33', '#8fe3a5'], violet: ['Violet', 'Violet', '#2a1659', '#35d6e8'],
  soleil: ['Soleil', 'Sunshine', '#ffd23f', '#9c1f1f'], clair: ['Clair', 'Light', '#ffffff', '#2f5bea'], nuit: ['Nuit', 'Night', '#14151f', '#ff5d73'], terre: ['Terre', 'Earth', '#f3e7d3', '#1f6f63']
};
const POSTER_PRESETS = {
  pro: ['Professionnel', 'Business', 'marine', 'bloc', 'Contactez-nous', 'Votre expertise en une phrase'], commerce: ['Commerce', 'Retail', 'soleil', 'diagonale', 'Commander', 'Promotion de la semaine'],
  restaurant: ['Restaurant', 'Restaurant', 'terre', 'photo', 'Réserver', 'Menu du jour'], evenement: ['Événement', 'Event', 'violet', 'photo', 'S’inscrire', 'Grande soirée'], eglise: ['Église', 'Church', 'marine', 'cadre', 'Venez nombreux', 'Culte spécial'],
  beaute: ['Beauté', 'Beauty', 'corail', 'cadre', 'Prendre rendez-vous', 'Salon de beauté'], immobilier: ['Immobilier', 'Real estate', 'clair', 'bloc', 'Visiter', 'Appartement à louer'], education: ['Éducation', 'Education', 'emeraude', 'bloc', 'S’inscrire', 'Inscriptions ouvertes'],
  sante: ['Santé', 'Health', 'clair', 'minimal', 'Se renseigner', 'Journée de dépistage'], sport: ['Sport', 'Sport', 'nuit', 'diagonale', 'Participer', 'Tournoi inter-quartiers'], emploi: ['Emploi', 'Jobs', 'clair', 'diagonale', 'Postuler', 'Nous recrutons'],
  personnel: ['Personnel', 'Personal', 'corail', 'cadre', 'Confirmer', 'Joyeux anniversaire'], reseaux: ['Réseaux', 'Social', 'violet', 'minimal', 'En savoir plus', 'Nouveauté']
};
const POSTER_STYLES = [['bloc', 'Bloc', 'Block'], ['diagonale', 'Diagonale', 'Diagonal'], ['cadre', 'Cadre', 'Frame'], ['photo', 'Pleine photo', 'Full photo'], ['minimal', 'Épuré', 'Minimal']];
const SOCIAL_SIZES = { square: ['Carré', 'Square', 1080, 1080], portrait: ['Portrait', 'Portrait', 1080, 1350], story: ['Story', 'Story', 1080, 1920] };
const CARD_STYLES = [['bande', 'Bande', 'Band'], ['plein', 'Plein', 'Solid'], ['centre', 'Centré', 'Centred'], ['angle', 'Angle', 'Corner']];
const LOGO_STYLES = [['cercle', 'Cercle', 'Circle'], ['carre', 'Carré', 'Square'], ['badge', 'Médaillon', 'Badge'], ['hexagone', 'Hexagone', 'Hexagon'], ['bouclier', 'Bouclier', 'Shield'], ['horizontal', 'Horizontal', 'Horizontal'], ['typo', 'Typographique', 'Wordmark'], ['monogramme', 'Monogramme', 'Monogram']];
const LOGO_SYMBOLS = [['initiales', 'Initiales', 'Initials'], ['etoile', 'Étoile', 'Star'], ['eclair', 'Éclair', 'Bolt'], ['feuille', 'Feuille', 'Leaf'], ['couronne', 'Couronne', 'Crown'], ['losange', 'Losange', 'Diamond']];

const rgbOf = (c) => { let x = safeColor(c).slice(1); if (x.length === 3) x = x.replace(/./g, '$&$&'); const v = parseInt(x, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
const luma = (c) => { const [r, g, b] = rgbOf(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = luma(a), y = luma(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const onColor = (c) => (contrast(c, '#ffffff') >= contrast(c, '#14161f') ? '#ffffff' : '#14161f');
const initialsOf = (name) => str(name).split(/[\s\-&]+/).filter((w) => /^[\p{L}\p{N}]/u.test(w) && !/^(de|du|des|la|le|les|et|d|l)$/i.test(w)).slice(0, 2).map((w) => [...w][0].toLocaleUpperCase('fr')).join('') || 'A';
const studioColors = (d) => { if (d.palette === 'custom') return { bg: safeColor(d.custom.bg, '#101f40'), accent: safeColor(d.custom.accent, '#f2c14e') }; const p = STUDIO_PALETTES[d.palette] || STUDIO_PALETTES.marine; return { bg: p[2], accent: p[3] }; };

function waLink(phone) { const p = str(phone).replace(/[^\d+]/g, ''); const d = p.startsWith('+') ? p.slice(1) : p.startsWith('00') ? p.slice(2) : ''; return /^\d{8,15}$/.test(d) ? 'https://wa.me/' + d : ''; }
function qrOps(ops, text, x, y, size) {
  window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
  const q = window.qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), quiet = 2, m = size / (n + quiet * 2);
  ops.push({ t: 'rect', x, y, w: size, h: size, r: size * 0.04, fill: '#ffffff' });
  for (let r = 0; r < n; r++) for (let c = 0; c < n;) {
    if (!q.isDark(r, c)) { c++; continue; }
    let e = c; while (e < n && q.isDark(r, e)) e++;
    ops.push({ t: 'rect', x: x + (c + quiet) * m, y: y + (r + quiet) * m, w: (e - c) * m + 0.03, h: m + 0.03, fill: '#000000' }); c = e;
  }
}
const imgOp = (id, x, y, w, h_, extra) => { const a = Store.asset(id); return a ? Object.assign({ t: 'img', x, y, w, h: h_, iw: a.w, ih: a.h, src: a.src }, extra) : null; };

/* ---------- Affiche, flyer, publication ---------- */
function posterDoc(d, W, H) {
  const { bg, accent } = studioColors(d); const f = d.fields; const u = Math.min(W, H * 0.75) / 100; const pad = 7 * u;
  const font = d.font === 'serif' ? 'serif' : 'sans'; const warnings = [];
  const ink = onColor(bg); const accentText = contrast(accent, bg) >= 3 ? accent : ink;
  const doc = Engine.doc(W, H); const ops = doc.page(0);
  const photo = Store.asset(d.photoId); const style = d.style || 'bloc'; const center = style === 'cadre';
  const push = (o) => { if (o) ops.push(o); };
  ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: bg });
  let box = { x: pad, y: pad, w: W - pad * 2, valign: 'top' }; let brandAt = null; let side = pad; let decorAt = 0;

  const qrValue = d.qrMode === 'whatsapp' ? waLink(f.phone) : d.qrMode === 'link' ? str(d.qrText) : '';
  if (d.qrMode === 'whatsapp' && !qrValue) warnings.push(L('Pour le QR WhatsApp, écrivez le numéro avec l’indicatif, par exemple +225…', 'For the WhatsApp QR, include the country code, e.g. +225…'));
  const qrSize = qrValue ? 21 * u : 0;
  const ctaStyle = { f: 'sans', wt: 700, size: 4.2 * u, c: onColor(accent) }; const phoneStyle = { f: 'sans', wt: 700, size: 4 * u, c: ink };
  if (style === 'cadre') side = 12 * u;
  const footW = W - side * 2 - (qrSize ? qrSize + 4 * u : 0);
  const cta = str(f.cta) ? Engine.fit(f.cta, ctaStyle, footW - 9 * u, 1, 2.6 * u) : null;
  const phone = str(f.phone) ? Engine.fit(f.phone, phoneStyle, footW, 2, 2.6 * u) : null;
  const footText = (cta ? 10.5 * u : 0) + (phone ? phone.lines.length * phone.st.size * 1.3 + (cta ? 2.4 * u : 0) : 0);
  const footH = Math.max(footText, qrSize);
  const footY = H - (center ? 11 * u : pad) - footH;

  if (style === 'photo') {
    if (photo) {
      push(imgOp(d.photoId, 0, 0, W, H));
      ops.push({ t: 'grad', x: 0, y: 0, w: W, h: H * 0.24, c1: bg, c2: bg, a1: 0.75, a2: 0 }, { t: 'grad', x: 0, y: H * 0.28, w: W, h: H * 0.34, c1: bg, c2: bg, a1: 0, a2: 0.9 }, { t: 'rect', x: 0, y: H * 0.62 - 0.5, w: W, h: H * 0.38 + 0.5, fill: bg, op: 0.9 });
    } else decorAt = ops.length;
    brandAt = { x: pad, y: pad, c: ink }; box = { x: pad, y: H * 0.32, w: W - pad * 2, valign: 'bottom' };
  } else if (style === 'diagonale') {
    ops.push({ t: 'poly', pts: [[0, 0], [W, 0], [W, H * 0.27], [0, H * 0.4]], fill: accent });
    if (photo) { const r = Math.min(23 * u, H * 0.17); const cx = W - pad - r, cy = H * 0.27; ops.push({ t: 'circle', cx, cy, r: r + 1.3 * u, fill: bg }); push(imgOp(d.photoId, cx - r, cy - r, r * 2, r * 2, { circle: true })); box.y = Math.max(H * 0.42, cy + r + 4 * u); } else box.y = H * 0.43;
    brandAt = { x: pad, y: pad, c: onColor(accent) };
  } else if (style === 'cadre') {
    ops.push({ t: 'rect', x: 4 * u, y: 4 * u, w: W - 8 * u, h: H - 8 * u, stroke: accent, sw: 0.9 * u }, { t: 'rect', x: 6 * u, y: 6 * u, w: W - 12 * u, h: H - 12 * u, stroke: accent, sw: 0.25 * u });
    box = { x: side, y: 12 * u, w: W - side * 2, valign: 'center' };
    if (photo) { const ph = H * 0.33; push(imgOp(d.photoId, side, 11 * u, W - side * 2, ph, { r: 2 * u })); box.y = 11 * u + ph + 4 * u; box.valign = 'top'; }
  } else if (style === 'minimal') {
    ops.push({ t: 'rect', x: pad, y: pad, w: 14 * u, h: 1.5 * u, fill: accent }); box.y = pad + 6 * u;
  } else {
    const hh = H * (photo ? 0.46 : 0.24);
    if (photo) push(imgOp(d.photoId, 0, 0, W, hh)); else ops.push({ t: 'rect', x: 0, y: 0, w: W, h: hh, fill: accent }, { t: 'circle', cx: W * 0.86, cy: hh * 0.2, r: hh * 0.55, fill: onColor(accent), op: 0.1 }, { t: 'circle', cx: W * 0.72, cy: hh * 0.95, r: hh * 0.22, fill: onColor(accent), op: 0.1 });
    box.y = hh + 5 * u; brandAt = { x: pad, y: pad, c: onColor(accent), pill: photo };
  }
  let brandCut = false;
  if (brandAt && str(f.brand)) {
    const bw = decorAt ? W * 0.5 : W - pad * 2 - 8 * u;
    const bf = Engine.fit(f.brand, { f: 'sans', wt: 700, size: 4.2 * u, c: brandAt.pill ? onColor(accent) : brandAt.c }, bw, 2, 2.6 * u);
    brandCut = Engine.wrap(f.brand, bf.st, bw).length > bf.lines.length;
    const lh = bf.st.size * 1.25;
    if (brandAt.pill) ops.push({ t: 'rect', x: brandAt.x - 2.4 * u, y: brandAt.y - 2 * u, w: Math.max(...bf.lines.map((l) => Engine.width(l, bf.st))) + 4.8 * u, h: lh * bf.lines.length + 3.4 * u, r: 1.8 * u, fill: accent });
    bf.lines.forEach((l, i) => Engine.text(ops, l, brandAt.x, brandAt.y + bf.st.size * 0.9 + i * lh, bf.st));
  }
  box.h = footY - 4 * u - box.y;
  const titleColor = style === 'diagonale' || style === 'bloc' || style === 'cadre' ? accentText : ink;
  const items = [
    !brandAt && { text: f.brand, size: 4, wt: 700, c: accentText, max: 2, gap: 0 }, { text: f.title, size: 12.5, wt: 700, f: font, c: titleColor, max: 4, lh: 1.08, gap: 2.4 },
    { text: f.subtitle, size: 4.8, c: ink, max: 5, gap: 3, lh: 1.3 }, { text: f.date, size: 4.4, wt: 700, c: ink, max: 2, gap: 4.5 }, { text: f.place, size: 4.2, c: ink, max: 2, gap: 1 }, { text: f.price, size: 8.5, wt: 700, c: accentText, max: 1, gap: 3.5 }
  ].filter((i) => i && str(i.text));
  let blocks = [], total = 0, cut = false;
  for (const s of [1, 0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.45]) {
    cut = false;
    blocks = items.map((i) => { const st = { f: i.f || 'sans', wt: i.wt || 400, size: i.size * u * s, c: i.c }; const fit = Engine.fit(i.text, st, box.w, i.max, st.size * 0.72); if (Engine.wrap(i.text, fit.st, box.w).length > fit.lines.length) cut = true; return { lines: fit.lines, st: fit.st, lh: fit.st.size * (i.lh || 1.22), gap: i.gap * u * s }; });
    total = blocks.reduce((n, b, i) => n + (i ? b.gap : 0) + b.lines.length * b.lh, 0);
    if (total <= box.h && !cut) break;
  }
  if (total > box.h + 1 || cut || brandCut) warnings.push(L('Le texte est trop long pour ce format : raccourcissez-le.', 'The text is too long for this format: shorten it.'));
  let y = box.valign === 'bottom' ? box.y + box.h - total : box.valign === 'center' ? box.y + Math.max(0, (box.h - total) / 2) : box.y;
  /* Sans photo : de grandes formes à la couleur d’accent, qui ne passent jamais sous le texte. */
  const r = Math.min(W * 0.34, y * 0.55);
  if (decorAt && r > 8 * u) { const cy = Math.min(H * 0.12, y - r - 4 * u); ops.splice(decorAt, 0, { t: 'circle', cx: W * 0.84, cy, r, fill: accent, op: 0.9 }, { t: 'circle', cx: W * 0.84 - r, cy: cy + r * 0.6, r: r * 0.3, fill: accent, op: 0.35 }); }
  blocks.forEach((b, i) => { if (i) y += b.gap; for (const line of b.lines) { Engine.text(ops, line, center ? W / 2 : box.x, y + b.st.size * 0.9, b.st, center ? 'center' : undefined); y += b.lh; } });
  if (style === 'minimal' && photo) { const py = y + 4 * u, ph = footY - 4 * u - py; if (ph > 14 * u) push(imgOp(d.photoId, pad, py, W - pad * 2, ph, { r: 2 * u })); else warnings.push(L('Pas assez de place pour la photo avec ce texte.', 'Not enough room for the photo with this text.')); }
  let fy = footY + (footH - footText) / (center ? 2 : 1);
  const centred = center && !qrSize;
  if (cta) { const bw = Engine.width(cta.lines[0], cta.st) + 9 * u; const bx = centred ? (W - bw) / 2 : side; ops.push({ t: 'rect', x: bx, y: fy, w: bw, h: 10.5 * u, r: 5.25 * u, fill: accent }); Engine.text(ops, cta.lines[0], bx + bw / 2, fy + 5.25 * u + cta.st.size * 0.36, cta.st, 'center'); fy += 12.9 * u; }
  if (phone) for (const line of phone.lines) { Engine.text(ops, line, centred ? W / 2 : side, fy + phone.st.size * 0.9, phone.st, centred ? 'center' : undefined); fy += phone.st.size * 1.3; }
  if (qrSize) { try { qrOps(ops, qrValue, W - side - qrSize, footY + footH - qrSize, qrSize); } catch (e) { warnings.push(L('Le contenu du QR est trop long.', 'The QR content is too long.')); } }
  return { doc, warnings };
}

/* ---------- Carte de visite ---------- */
function vcard(f) {
  const e = (s) => str(s).replace(/\\/g, '\\\\').replace(/\n/g, ' ').replace(/([,;])/g, '\\$1');
  const parts = str(f.name).split(/\s+/); const last = parts.length > 1 ? parts.pop() : '';
  return ['BEGIN:VCARD', 'VERSION:3.0', `N:${e(last)};${e(parts.join(' '))};;;`, `FN:${e(f.name)}`, f.company && `ORG:${e(f.company)}`, f.role && `TITLE:${e(f.role)}`, f.phone && `TEL;TYPE=CELL:${e(f.phone)}`, f.email && `EMAIL:${e(f.email)}`, f.website && `URL:${e(f.website)}`, f.address && `ADR:;;${e(f.address)};;;;`, 'END:VCARD'].filter(Boolean).join('\r\n');
}
function cardDoc(d) {
  const W = 241, H = 156; const { bg, accent } = studioColors(d); const f = d.fields; const warnings = [];
  const doc = Engine.doc(W, H); const ops = doc.page(0); const style = d.style || 'bande'; const font = d.font === 'serif' ? 'serif' : 'sans';
  const base = style === 'plein' ? accent : '#ffffff'; const ink = onColor(base); const strong = style === 'plein' ? ink : (contrast(accent, '#ffffff') >= 3 ? accent : (contrast(bg, '#ffffff') >= 3 ? bg : '#14161f'));
  ops.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill: base });
  let x = 18, w = W - 36, align;
  const mark = (cx, cy, r, fill, col) => { if (Store.asset(d.logoId)) ops.push(imgOp(d.logoId, cx - r, cy - r, r * 2, r * 2, { contain: true })); else { const t = initialsOf(f.company || f.name); ops.push({ t: 'circle', cx, cy, r, fill }); Engine.text(ops, t, cx, cy + r * 0.3, { f: font, wt: 700, size: r * 0.85, c: col }, 'center'); } };
  if (style === 'bande') { ops.push({ t: 'rect', x: 0, y: 0, w: 62, h: H, fill: accent }); mark(31, H / 2, 20, onColor(accent), accent); x = 76; w = W - x - 12; }
  else if (style === 'centre') { align = 'center'; mark(W / 2, 30, 16, accent, onColor(accent)); ops.push({ t: 'line', x1: W / 2 - 18, y1: 90, x2: W / 2 + 18, y2: 90, stroke: strong, sw: 1.2 }); }
  else if (style === 'angle') { ops.push({ t: 'poly', pts: [[W - 92, 0], [W, 0], [W, 78]], fill: accent }); if (Store.asset(d.logoId)) ops.push(imgOp(d.logoId, W - 42, 8, 32, 32, { contain: true })); w = W - 36 - 40; }
  else { if (Store.asset(d.logoId)) { ops.push({ t: 'rect', x: W - 54, y: 14, w: 40, h: 40, r: 6, fill: '#ffffff' }, imgOp(d.logoId, W - 51, 17, 34, 34, { contain: true })); w = W - 76; } }
  const ax = align ? W / 2 : x;
  const line = (text, st, y, max = 1) => { if (!str(text)) return y; const fit = Engine.fit(text, st, w, max, st.size * 0.65); if (Engine.wrap(text, fit.st, w).length > fit.lines.length) warnings.push(L('Un texte est trop long pour la carte.', 'A text is too long for the card.')); for (const l of fit.lines) { Engine.text(ops, l, ax, y, fit.st, align); y += fit.st.size * 1.28; } return y; };
  const contacts = [f.phone, f.email, f.website, f.address].map(str).filter(Boolean);
  let y = style === 'centre' ? 63 : 36;
  y = line(f.name, { f: font, wt: 700, size: 14, c: strong }, y, style === 'centre' ? 1 : 2);
  y = line(f.role, { f: 'sans', wt: 400, size: 8.6, c: ink }, y + (style === 'centre' ? -2 : 0));
  y = line(f.company, { f: 'sans', wt: 700, size: 8.2, c: ink }, y + 0.5);
  if (style === 'centre') { y = 104; line(contacts.slice(0, 2).join('   |   '), { f: 'sans', wt: 400, size: 7.4, c: ink }, y); line(contacts.slice(2).join('   |   '), { f: 'sans', wt: 400, size: 7.4, c: ink }, y + 12); }
  else { y = Math.max(y + 8, H - 14 - (contacts.length - 1) * 11.4); for (const c of contacts) y = line(c, { f: 'sans', wt: 400, size: 7.6, c: ink }, y) + 1.5; if (y > H - 2) warnings.push(L('Trop d’informations pour une carte : retirez une ligne.', 'Too much information for a card: remove a line.')); }
  const back = doc.page(1); const fill = style === 'plein' ? (contrast(bg, accent) > 1.4 ? bg : '#ffffff') : accent; const bink = onColor(fill);
  back.push({ t: 'rect', x: 0, y: 0, w: W, h: H, fill });
  let qrDone = false;
  if (d.qrMode === 'vcard' && str(f.name)) { try { qrOps(back, vcard(f), (W - 92) / 2, 18, 92); qrDone = true; } catch (e) { warnings.push(L('Les coordonnées sont trop longues pour le QR.', 'Details too long for the QR.')); } }
  const title = Engine.fit(f.company || f.name || ' ', { f: font, wt: 700, size: qrDone ? 11 : 20, c: bink }, W - 30, qrDone ? 1 : 2, 8);
  let by = qrDone ? 133 : H / 2 - (title.lines.length - 1) * title.st.size * 0.6 + title.st.size * 0.3;
  for (const l of title.lines) { Engine.text(back, l, W / 2, by, title.st, 'center'); by += title.st.size * 1.2; }
  if (qrDone) Engine.text(back, L('Scannez pour enregistrer le contact', 'Scan to save the contact'), W / 2, 146, { f: 'sans', wt: 400, size: 6, c: bink }, 'center');
  return { doc, warnings };
}

/* ---------- Logo ---------- */
function logoSymbol(ops, kind, text, cx, cy, size, color, font) {
  const poly = (pts) => ops.push({ t: 'poly', pts: pts.map(([x, y]) => [cx - size / 2 + x * size, cy - size / 2 + y * size]), fill: color });
  if (kind === 'etoile') poly(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.21 : 0.52, a = -Math.PI / 2 + (i * Math.PI) / 5; return [0.5 + r * Math.cos(a), 0.53 + r * Math.sin(a)]; }));
  else if (kind === 'eclair') poly([[0.58, 0], [0.16, 0.57], [0.45, 0.57], [0.36, 1], [0.84, 0.39], [0.54, 0.39], [0.7, 0]]);
  else if (kind === 'feuille') { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([t, 1 - t - 0.42 * Math.sin(Math.PI * t)]); } for (let i = 23; i > 0; i--) { const t = i / 24; pts.push([t, 1 - t + 0.42 * Math.sin(Math.PI * t)]); } poly(pts); }
  else if (kind === 'couronne') poly([[0.02, 0.22], [0.27, 0.52], [0.5, 0.1], [0.73, 0.52], [0.98, 0.22], [0.87, 0.86], [0.13, 0.86]]);
  else if (kind === 'losange') poly([[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]]);
  else { const st = { f: font, wt: 700, size: size * (text.length > 1 ? 0.72 : 0.95), c: color }; Engine.text(ops, text, cx, cy + st.size * 0.36, st, 'center'); }
}
function logoDoc(d) {
  const f = d.fields; const { bg, accent } = studioColors(d); const font = d.font === 'serif' ? 'serif' : 'sans'; const warnings = [];
  const doc = Engine.doc(500, 500); const ops = doc.page(0); const style = d.style || 'cercle';
  const back = d.bg === 'dark' ? '#14151f' : d.bg === 'color' ? bg : '#ffffff';
  if (d.bg !== 'none') ops.push({ t: 'rect', x: 0, y: 0, w: 500, h: 500, fill: back });
  const ink = d.bg === 'none' ? '#14161f' : onColor(back);
  let mark = contrast(accent, back) >= 1.8 ? accent : (contrast(bg, back) >= 1.8 ? bg : ink);
  const init = initialsOf(f.brand); const sym = d.symbol || 'initiales'; const name = str(f.brand), slogan = str(f.subtitle);
  const text = (t, x, y, w, size, wt, c, align = 'center', ff = font) => { if (!t) return; const fit = Engine.fit(t, { f: ff, wt, size, c }, w, 1, size * 0.4); if (fit.lines.length > 1) warnings.push(L('Nom ou slogan trop long.', 'Name or slogan too long.')); Engine.text(ops, fit.lines[0], x, y, fit.st, align === 'left' ? undefined : align); };
  const inside = onColor(mark);
  if (style === 'badge') {
    ops.push({ t: 'circle', cx: 250, cy: 250, r: 218, stroke: mark, sw: 11 }, { t: 'circle', cx: 250, cy: 250, r: 196, stroke: mark, sw: 2.5 });
    logoSymbol(ops, sym, init, 250, 188, 135, mark, font); text(name, 250, 318, 320, 46, 700, ink); text(slogan, 250, 360, 270, 21, 400, ink, 'center', 'sans');
  } else if (style === 'typo') {
    text(name, 250, 262, 450, 96, 700, ink); ops.push({ t: 'rect', x: 200, y: 292, w: 100, h: 12, r: 6, fill: mark }); text(slogan, 250, 352, 420, 28, 400, ink, 'center', 'sans');
  } else if (style === 'monogramme') {
    logoSymbol(ops, sym, init, 250, 195, 220, mark, 'serif'); ops.push({ t: 'line', x1: 130, y1: 332, x2: 370, y2: 332, stroke: mark, sw: 2.5 }); text(name, 250, 384, 420, 40, 400, ink); text(slogan, 250, 424, 380, 21, 400, ink, 'center', 'sans');
  } else if (style === 'horizontal') {
    ops.push({ t: 'rect', x: 28, y: 188, w: 124, h: 124, r: 30, fill: mark }); logoSymbol(ops, sym, init, 90, 250, 80, inside, font); text(name, 174, slogan ? 252 : 270, 300, 58, 700, ink, 'left'); text(slogan, 176, 292, 300, 24, 400, ink, 'left', 'sans');
  } else {
    if (style === 'carre') ops.push({ t: 'rect', x: 132, y: 62, w: 236, h: 236, r: 54, fill: mark });
    else if (style === 'hexagone') ops.push({ t: 'poly', pts: Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [250 + 134 * Math.cos(a), 180 + 134 * Math.sin(a)]; }), fill: mark });
    else if (style === 'bouclier') ops.push({ t: 'poly', pts: [[250, 48], [366, 90], [358, 200], [326, 262], [250, 314], [174, 262], [142, 200], [134, 90]], fill: mark });
    else ops.push({ t: 'circle', cx: 250, cy: 180, r: 122, fill: mark });
    logoSymbol(ops, sym, init, 250, 180, 140, inside, font); text(name, 250, 388, 450, 56, 700, ink); text(slogan, 250, 434, 420, 25, 400, ink, 'center', 'sans');
  }
  return { doc, warnings };
}

/* ---------- Portfolio (page web autonome) ---------- */
const PORTFOLIO_LAYOUTS = [['classic', 'Classique', 'Classic'], ['moderne', 'Moderne', 'Modern'], ['creatif', 'Créatif', 'Creative'], ['minimal', 'Épuré', 'Minimal']];
const PORTFOLIO_SECTIONS = [['profile', 'Présentation', 'About'], ['services', 'Services', 'Services'], ['projects', 'Réalisations', 'Projects'], ['exp', 'Expérience', 'Experience'], ['edu', 'Formation', 'Education'], ['skills', 'Compétences', 'Skills'], ['langs', 'Langues', 'Languages'], ['interests', 'Centres d’intérêt', 'Interests']];
const PORTFOLIO_MAX = 8;
/* Un lien de bouton : http(s), e-mail ou téléphone seulement, jamais de script. */
function safeHref(u) {
  u = str(u); if (!u) return '';
  if (/^https?:\/\//i.test(u)) return u;
  if (/^mailto:[^\s]+$/i.test(u)) return u;
  if (/^tel:[+\d\s().-]+$/i.test(u)) return u.replace(/\s/g, '');
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
  if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(u)) return 'mailto:' + u;
  return 'https://' + u;
}
function portfolioHtml(d) {
  const p = S().profile; const { accent, bg } = studioColors(d); const f = d.fields;
  const lang = S().settings.lang === 'en' ? 'en' : 'fr'; const T = (fr, en) => (lang === 'en' ? en : fr);
  const e = (s) => str(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lab = cvLabels(lang); const photo = d.showPhoto !== false && Store.asset(p.photoId);
  const show = (k) => !d.sections || d.sections[k] !== false;
  const layout = PORTFOLIO_LAYOUTS.some((l) => l[0] === d.layout) ? d.layout : 'classic';
  const name = str(p.fullName), job = str(f.title || p.jobTitle), intro = str(f.subtitle || p.summary);
  const lines = (t) => { const l = str(t).split('\n').map(str).filter(Boolean); return l.length ? `<ul>${l.map((x) => `<li>${e(x.replace(/^[-•*]\s*/, ''))}</li>`).join('')}</ul>` : ''; };
  const paras = (t) => str(t).split(/\n{2,}/).map(str).filter(Boolean).map((x) => `<p>${e(x).replace(/\n/g, '<br>')}</p>`).join('');
  const exp = p.experiences.filter((x) => str(x.title)).map((x) => `<article><h3>${e(x.title)}</h3><p class="m">${e([x.company, x.location].map(str).filter(Boolean).join(', '))}${dateRange(x, lab) ? ` (${e(dateRange(x, lab))})` : ''}</p>${lines(x.description)}</article>`).join('');
  const edu = p.educations.filter((x) => str(x.degree) || str(x.school)).map((x) => `<article><h3>${e(x.degree || x.school)}</h3><p class="m">${e([x.degree && x.school, x.period].map(str).filter(Boolean).join(', '))}</p></article>`).join('');
  const chips = (a) => (a.length ? `<p class="chips">${a.map((x) => `<span>${e(x)}</span>`).join('')}</p>` : '');
  const skills = p.skills.filter((s) => str(s.name));
  const skillHtml = !skills.length ? '' : d.skillStyle === 'bars'
    ? `<div class="bars">${skills.map((s) => `<div class="bar"><span>${e(s.name)}</span><i style="--w:${Math.max(10, Math.min(100, Math.round(+s.level || 50)))}%"></i></div>`).join('')}</div>`
    : chips(skills.map((s) => str(s.name)));
  const services = (d.services || []).slice(0, PORTFOLIO_MAX).filter((x) => str(x.title) || str(x.text))
    .map((x) => `<article class="card"><div class="pad"><h3>${e(x.title)}</h3>${str(x.text) ? `<p>${e(x.text)}</p>` : ''}</div></article>`).join('');
  const projects = (d.projects || []).slice(0, PORTFOLIO_MAX).filter((x) => str(x.title) || str(x.desc))
    .map((x) => { const a = Store.asset(x.imageId); const href = safeHref(x.link);
      return `<article class="card">${a ? `<img src="${e(a.src)}" alt="${e(x.title)}" loading="lazy">` : ''}<div class="pad"><h3>${e(x.title)}</h3>${str(x.desc) ? `<p>${e(x.desc)}</p>` : ''}${href ? `<a class="more" href="${e(href)}" rel="noopener">${T('Voir le projet', 'View project')}</a>` : ''}</div></article>`; }).join('');
  const contacts = [d.showEmail !== false && isEmail(p.email) && `<a class="b" href="mailto:${e(p.email)}">${e(p.email)}</a>`, d.showPhone && str(p.phone) && `<a class="b" href="tel:${e(str(p.phone).replace(/[^\d+]/g, ''))}">${e(p.phone)}</a>`, d.showPhone && waLink(p.phone) && `<a class="b" href="${e(waLink(p.phone))}">WhatsApp</a>`,
    ...[p.linkedin, p.website].map(str).filter(Boolean).map((u) => `<a class="b" href="${e(safeHref(u))}" rel="noopener">${e(u.replace(/^https?:\/\//i, ''))}</a>`)].filter(Boolean).join('');
  const ctaHref = safeHref(d.ctaLink); const cta = str(d.ctaText) && ctaHref ? `<p class="ctaw"><a class="cta" href="${e(ctaHref)}" rel="noopener">${e(d.ctaText)}</a></p>` : '';
  const blocks = [
    ['profile', lab.profile, show('profile') && intro ? paras(intro) : ''], ['services', T('Services', 'Services'), show('services') ? (services ? `<div class="cards">${services}</div>` : '') : ''],
    ['projects', T('Réalisations', 'Projects'), show('projects') ? (projects ? `<div class="cards">${projects}</div>` : '') : ''],
    ['exp', lab.exp, show('exp') ? exp : ''], ['edu', lab.edu, show('edu') ? edu : ''], ['skills', lab.skills, show('skills') ? skillHtml : ''],
    ['langs', lab.langs, show('langs') ? chips(p.languages.filter((l) => str(l.name)).map((l) => `${l.name} (${l.level})`)) : ''], ['interests', lab.interests, show('interests') ? chips(p.interests.filter(str)) : '']
  ].filter((b) => b[2]);
  const sections = blocks.map(([id, title, body]) => `<section id="${id}"${id === 'exp' || id === 'edu' ? ' class="tl"' : ''}><h2>${e(title)}</h2>${body}</section>`).join('');
  const nav = `<nav aria-label="${T('Sections', 'Sections')}">${blocks.map(([id, title]) => `<a href="#${id}">${e(title)}</a>`).join('')}</nav>`;
  const heroInk = onColor(bg), onAcc = onColor(accent);
  const dark = '--bg:#0e1220;--ink:#eef0f8;--soft:#aab2cc;--line:#2a3150;--card:#161c33';
  const vars = `:root{--bg:#fff;--ink:#1c2030;--soft:#5b6178;--line:#e4e6ee;--card:#f5f6fa;--accent:${accent};--on:${onAcc};--hero:${bg};--heroink:${heroInk}}`
    + (d.mode === 'dark' ? `:root{${dark}}` : d.mode === 'auto' ? `@media (prefers-color-scheme:dark){:root{${dark}}}` : '');
  const serif = d.font === 'serif' ? 'Georgia,"Times New Roman",serif' : 'inherit';
  const base = `*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}body{font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg)}h1,h2,h3{font-family:${serif};line-height:1.15}a{color:inherit}.w{max-width:860px;margin:0 auto;padding:0 24px}
.b{display:inline-block;color:var(--on);background:var(--accent);padding:9px 16px;border-radius:999px;text-decoration:none;font-size:15px;overflow-wrap:anywhere}.c{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.ctaw{margin-top:18px}.cta{display:inline-block;padding:12px 24px;border-radius:999px;background:var(--heroink);color:var(--hero);font-weight:700;text-decoration:none}
section{padding:34px 0;border-bottom:1px solid var(--line)}section:last-child{border:0}h2{font-size:23px;margin-bottom:16px}h3{font-size:17px}article+article{margin-top:18px}.m{color:var(--soft);font-size:15px}ul{padding-left:20px;margin-top:6px}.chips{display:flex;flex-wrap:wrap;gap:8px}.chips span{border:1.5px solid var(--line);border-radius:8px;padding:5px 12px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.cards article+article{margin-top:0}.card{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}.card .pad{padding:16px 18px}.card p{margin-top:6px;color:var(--soft)}.more{display:inline-block;margin-top:10px;font-weight:600;text-decoration:none;border-bottom:2px solid var(--accent)}
.bar{margin-bottom:12px}.bar span{display:block;font-size:15px;margin-bottom:4px}.bar i{display:block;height:8px;border-radius:99px;background:var(--line);position:relative;overflow:hidden}.bar i::after{content:"";position:absolute;inset:0 auto 0 0;width:var(--w);background:var(--accent);border-radius:99px}
header img{object-fit:cover}footer{padding:30px 24px;text-align:center;color:var(--soft);font-size:14px}@media print{nav{display:none}header{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  const css = {
    classic: `header{background:var(--hero);color:var(--heroink);padding:56px 0;border-bottom:6px solid var(--accent)}header img{width:112px;height:112px;border-radius:50%;margin-bottom:18px}h1{font-size:clamp(30px,7vw,52px)}header p.job{font-size:20px;opacity:.9;margin-top:8px}nav{display:none}main{padding:12px 0 40px}`,
    moderne: `header{background:var(--hero);color:var(--heroink);padding:64px 0 56px}header .w{max-width:1000px;display:grid;grid-template-columns:1fr auto;gap:32px;align-items:center}header img{width:176px;height:176px;border-radius:28px;order:2}h1{font-size:clamp(32px,6vw,58px)}header p.job{font-size:21px;opacity:.9;margin-top:10px}
nav{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);overflow-x:auto;white-space:nowrap;text-align:center}nav a{display:inline-block;padding:14px 16px;font-weight:600;font-size:14px;text-decoration:none}nav a:hover{box-shadow:inset 0 -3px var(--accent)}main .w,nav{max-width:none}main{max-width:1000px;margin:0 auto;padding:12px 24px 40px}.tl article{border-left:3px solid var(--accent);padding-left:16px}.tl article+article{margin-top:22px}@media(max-width:640px){header .w{grid-template-columns:1fr}header img{order:0;width:120px;height:120px}}`,
    creatif: `body{display:grid;grid-template-columns:340px minmax(0,1fr);min-height:100vh}header{position:sticky;top:0;height:100vh;overflow:auto;background:var(--hero);color:var(--heroink);padding:44px 30px}header img{width:132px;height:132px;border-radius:50%;margin-bottom:18px;border:4px solid var(--accent)}h1{font-size:34px}header p.job{margin-top:8px;font-size:18px;opacity:.9}.c{flex-direction:column;align-items:flex-start}.cta{background:var(--accent);color:var(--on)}
nav{display:grid;gap:2px;margin-top:26px}nav a{padding:7px 0;text-decoration:none;opacity:.85;border-bottom:1px solid rgba(127,127,127,.3)}nav a:hover{opacity:1}.col{min-width:0}main{padding:10px 40px 40px;max-width:820px}@media(max-width:860px){body{display:block}header{position:static;height:auto}nav{display:none}main{padding:10px 24px 30px}}`,
    minimal: `header{padding:64px 0 22px;text-align:center}header img{width:104px;height:104px;border-radius:50%;margin:0 auto 18px;display:block}h1{font-size:clamp(30px,6vw,44px)}h1::after{content:"";display:block;width:56px;height:4px;border-radius:4px;background:var(--accent);margin:16px auto 0}header p.job{color:var(--soft);font-size:19px;margin-top:12px}.c{justify-content:center}.b{background:none;color:var(--ink);border:1.5px solid var(--line)}.cta{background:var(--accent);color:var(--on)}nav{display:none}
h2{font-size:12.5px;text-transform:uppercase;letter-spacing:.16em;color:var(--soft);font-family:system-ui,sans-serif}main{padding-bottom:30px}`
  }[layout];
  const head = `<header><div class="w">${photo ? `<img src="${e(photo.src)}" alt="">` : ''}<div><h1>${e(name)}</h1>${job ? `<p class="job">${e(job)}</p>` : ''}<div class="c">${contacts}</div>${cta}</div></div>${layout === 'creatif' ? nav : ''}</header>`;
  const body = layout === 'creatif' ? `${head}<div class="col"><main>${sections}</main><footer>${e(name)}</footer></div>` : `${head}${layout === 'moderne' ? nav : ''}<main class="w">${sections}</main><footer>${e(name)}</footer>`;
  const desc = text180(intro || job);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(name)}${job ? ', ' + e(job) : ''}</title>${desc ? `<meta name="description" content="${e(desc)}">` : ''}<meta name="theme-color" content="${e(bg)}"><meta property="og:title" content="${e(name)}${job ? ', ' + e(job) : ''}"><style>${vars}\n${base}\n${css}</style></head><body>${body}</body></html>`;
}
const text180 = (t) => { const s = str(t).replace(/\s+/g, ' '); return s.length > 180 ? s.slice(0, 177).trimEnd() + '…' : s; };

/* ---------- Brouillons ---------- */
function studioDefaults(kind) {
  const p = S().profile;
  const d = { kind, fields: { brand: '', title: '', subtitle: '', date: '', place: '', price: '', cta: '', phone: '' }, preset: 'evenement', style: 'photo', palette: 'violet', custom: { bg: '#101f40', accent: '#f2c14e' }, font: 'sans', size: 'square', photoId: '', logoId: '', qrMode: 'none', qrText: '', caption: '', hashtags: '', symbol: 'initiales', bg: 'white', showEmail: true, showPhone: false, showPhoto: true, draftId: '' };
  if (kind === 'card') Object.assign(d, { style: 'bande', palette: 'marine', qrMode: 'vcard', fields: { name: p.fullName, role: p.jobTitle, company: '', phone: p.phone, email: p.email, website: p.website, address: p.address } });
  if (kind === 'logo') Object.assign(d, { style: 'cercle', palette: 'clair' });
  if (kind === 'portfolio') Object.assign(d, { palette: 'marine', layout: 'classic', mode: 'light', skillStyle: 'chips', ctaText: '', ctaLink: '', sections: Object.fromEntries(PORTFOLIO_SECTIONS.map((x) => [x[0], true])), services: [], projects: [] });
  if (kind === 'flyer') Object.assign(d, { preset: 'commerce', style: 'diagonale', palette: 'soleil' });
  return d;
}
const normalizeDraft = (kind, data) => {
  const d = studioDefaults(kind); const x = clone(data || {}); const out = Object.assign(d, x, { kind, fields: Object.assign(d.fields, x.fields), custom: Object.assign(d.custom, x.custom) });
  if (!SOCIAL_SIZES[out.size]) out.size = 'square';
  if (!POSTER_PRESETS[out.preset]) out.preset = 'evenement';
  return out;
};
function studioCurrent(kind) { const c = S().studio.current; if (!c[kind] || !c[kind].custom) c[kind] = normalizeDraft(kind, c[kind]); return c[kind]; }
const hasContent = (d) => (d.kind === 'card' || d.kind === 'portfolio' ? false : Object.values(d.fields).some(str) || !!d.photoId);
const draftName = (d) => str(d.fields.title) || str(d.fields.brand) || str(d.fields.name) || L(STUDIO_KINDS[d.kind].fr, STUDIO_KINDS[d.kind].en);
function saveDraft(d, asNew) {
  const list = S().studio.drafts; let x = !asNew && list.find((i) => i.id === d.draftId);
  if (!x) { x = { id: uid('st') }; list.unshift(x); d.draftId = x.id; }
  x.name = draftName(d); x.updatedAt = new Date().toISOString(); x.data = clone(d); Store.touch(); return x;
}
/* Avant de remplacer le travail en cours, il est conservé dans les brouillons s’il a changé. */
function keepCurrent(kind) {
  const d = S().studio.current[kind]; if (!d || !d.fields || !hasContent(normalizeDraft(kind, d))) return false;
  const saved = S().studio.drafts.find((i) => i.id === d.draftId);
  const strip = (v) => JSON.stringify(Object.assign({}, normalizeDraft(kind, v), { draftId: '' }));
  if (saved && strip(saved.data) === strip(d)) return false;
  saveDraft(normalizeDraft(kind, d), true); return true;
}
const studioRender = (d) => (d.kind === 'card' ? cardDoc(d) : d.kind === 'logo' ? logoDoc(d) : d.kind === 'social' ? posterDoc(d, SOCIAL_SIZES[d.size || 'square'][2], SOCIAL_SIZES[d.size || 'square'][3]) : d.kind === 'flyer' ? posterDoc(d, 419.53, 595.28) : posterDoc(d, 595.28, 841.89));
const sampleDraft = (d) => { const x = clone(d); const p = POSTER_PRESETS[x.preset] || POSTER_PRESETS.evenement; x.fields = Object.assign(x.fields, x.kind === 'logo' ? { brand: 'Votre marque', subtitle: 'Votre slogan' } : { brand: 'Votre nom', title: p[5], subtitle: 'Décrivez ici l’essentiel en une ou deux phrases.', date: 'Samedi 14 h', place: 'Abidjan', cta: p[4], phone: '+225 07 00 00 00 00' }); return x; };

function studioHome(main) {
  const grid = h('div', { class: 'studio-grid' }, Object.entries(STUDIO_KINDS).map(([k, m]) => {
    const thumb = h('span', { class: 'thumb t-' + k });
    if (k !== 'portfolio') thumb.innerHTML = Engine.svg(studioRender(k === 'card' ? normalizeDraft(k, { fields: { name: 'Aya Konan', role: 'Designer', company: 'Studio Lagune', phone: '+225 07 00 00 00 00', email: 'aya@exemple.ci', website: '', address: '' } }) : sampleDraft(normalizeDraft(k, k === 'social' ? { preset: 'evenement' } : {}))).doc, 0);
    else thumb.append(icon('cv'));
    return h('button', { type: 'button', class: 'studio-tile', onclick: () => go('studio', k) }, thumb, h('strong', {}, L(m.fr, m.en)), h('span', { class: 'muted' }, L(m.dfr, m.den)));
  }));
  const drafts = S().studio.drafts.filter((x) => x.data && STUDIO_KINDS[x.data.kind]);
  const list = h('ul', { class: 'list' }, drafts.map((x) => h('li', { class: 'item' }, h('div', {}, h('strong', {}, x.name), h('span', { class: 'muted' }, `${L(STUDIO_KINDS[x.data.kind].fr, STUDIO_KINDS[x.data.kind].en)}, ${formatDate(x.updatedAt, IN.lang, true)}`)),
    h('div', { class: 'item-tools' }, btn(L('Ouvrir', 'Open'), () => { const k = x.data.kind; if (S().studio.current[k] && S().studio.current[k].draftId !== x.id && keepCurrent(k)) toast(L('Votre travail en cours a été gardé en brouillon.', 'Your work in progress was kept as a draft.')); S().studio.current[k] = Object.assign(normalizeDraft(k, x.data), { draftId: x.id }); Store.touch(); go('studio', k); }, 'sm'),
      btn(L('Dupliquer', 'Duplicate'), () => { const copy = { id: uid('st'), name: x.name + L(' (copie)', ' (copy)'), updatedAt: new Date().toISOString(), data: Object.assign(clone(x.data), { draftId: '' }) }; copy.data.draftId = copy.id; S().studio.drafts.unshift(copy); Store.touch(); render(true); }, 'sm'),
      h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Supprimer', 'Delete'), onclick: () => removeWithUndo(S().studio.drafts, x, L('Brouillon supprimé.', 'Draft deleted.')) }, icon('trash'))))));
  append(main, [pageHead('Studio', L('Créez vos visuels. Rien n’est publié : vous exportez et partagez quand vous le décidez.', 'Create visuals. Nothing is published: you export and share when you decide.')), grid, h('h2', {}, L('Mes brouillons', 'My drafts')), drafts.length ? list : h('p', { class: 'muted' }, L('Les brouillons enregistrés apparaissent ici.', 'Saved drafts appear here.'))]);
}

IN.views.studio = (main, param) => {
  if (!Plan.ent().studio) return premiumLocked(main, 'studio');
  if (!STUDIO_KINDS[param]) return studioHome(main);
  const kind = param; const meta = STUDIO_KINDS[kind]; const d = studioCurrent(kind); const f = d.fields;
  const preview = h('div', { class: 'sheets studio-' + kind }), warn = h('div', { class: 'notice', hidden: true }), sampleTag = h('p', { class: 'muted', hidden: true }, L('Aperçu d’exemple. Ajoutez votre texte pour commencer.', 'Sample preview. Add your text to start.'));
  const empty = () => (kind === 'card' ? !str(f.name) : kind === 'logo' ? !str(f.brand) : kind === 'portfolio' ? !str(S().profile.fullName) : !str(f.title));
  const draw = () => {
    if (kind === 'portfolio') { let frame = preview.querySelector('iframe'); if (!frame) { frame = h('iframe', { class: 'site-preview', title: L('Aperçu du portfolio', 'Portfolio preview'), sandbox: '' }); preview.append(frame); } frame.srcdoc = portfolioHtml(d); return; }
    const isSample = !['card'].includes(kind) && !hasContent(d); const r = studioRender(isSample ? sampleDraft(d) : d);
    Engine.preview(preview, r.doc); sampleTag.hidden = !isSample;
    warn.hidden = !r.warnings.length; replace(warn, h('span', {}, [...new Set(r.warnings)].join(' ')));
  };
  const later = debounce(() => { if (preview.isConnected) draw(); }, 200);
  const changed = () => { Store.touch(); later(); };
  const F = (key, label, opts = {}, obj = f) => field(label, obj, key, Object.assign({ wide: true }, opts));
  const chips = (list, key, cur) => { const row = h('div', { class: 'chips' }); const paint = () => replace(row, list.map(([v, fr, en]) => h('button', { type: 'button', class: 'chip' + ((d[key] || cur) === v ? ' on' : ''), 'aria-pressed': (d[key] || cur) === v ? 'true' : 'false', onclick: () => { d[key] = v; paint(); changed(); } }, L(fr, en)))); paint(); return row; };
  const group = (label, ...kids) => h('div', { class: 'group' }, h('h2', { class: 'sub' }, label), kids);
  const colors = () => {
    const box = h('div', {}); const paint = () => replace(box, h('div', { class: 'swatches' }, Object.entries(STUDIO_PALETTES).map(([k, p]) => h('button', { type: 'button', class: d.palette === k ? 'on' : '', 'aria-label': L(p[0], p[1]), title: L(p[0], p[1]), 'aria-pressed': d.palette === k ? 'true' : 'false', style: `background:linear-gradient(135deg,${p[2]} 52%,${p[3]} 52%)`, onclick: () => { d.palette = k; paint(); changed(); } })), h('button', { type: 'button', class: 'auto' + (d.palette === 'custom' ? ' on' : ''), onclick: () => { d.palette = 'custom'; paint(); changed(); } }, L('Mes couleurs', 'Custom'))),
      d.palette === 'custom' && h('div', { class: 'row' }, [['bg', L('Fond', 'Background')], ['accent', L('Accent', 'Accent')]].map(([k, label]) => h('label', { class: 'color' }, h('input', { type: 'color', value: d.custom[k], oninput: (e) => { d.custom[k] = e.target.value; changed(); } }), label))));
    paint(); return box;
  };
  const photoPick = (key, label, max) => {
    const box = h('div', { class: 'photo-box' }); const input = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'sr', tabIndex: -1, 'aria-label': L('Choisir une image', 'Choose an image') });
    const paint = () => { const a = Store.asset(d[key]); replace(box, a && h('img', { src: a.src, alt: '' }), h('div', { class: 'row' }, btn(a ? L('Changer', 'Change') : label, () => input.click(), 'sm', 'upload'), a && btn(L('Retirer', 'Remove'), () => { d[key] = ''; paint(); changed(); }, 'sm')), input); };
    input.addEventListener('change', async () => { const file = input.files[0]; input.value = ''; if (!file) return; try { const img = await readImage(file, max); d[key] = Store.addAsset(img.src, img.w, img.h); paint(); changed(); } catch (e) { toast(e.message, { type: 'error' }); } });
    paint(); return box;
  };
  const font = () => group(L('Caractères', 'Typeface'), chips([['sans', 'Moderne', 'Modern'], ['serif', 'Élégant', 'Elegant']], 'font', 'sans'));
  /* Image d’une réalisation du portfolio : réduite avant d’être gardée sur l’appareil. */
  const projectImage = (it) => {
    const box = h('div', { class: 'photo-box' }); const input = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'sr', tabIndex: -1, 'aria-label': L('Choisir une image', 'Choose an image') });
    const paint = () => { const a = Store.asset(it.imageId); replace(box, a && h('img', { src: a.src, alt: '' }), h('div', { class: 'row' }, btn(a ? L('Changer l’image', 'Change image') : L('Ajouter une image', 'Add an image'), () => input.click(), 'sm', 'upload'), a && btn(L('Retirer l’image', 'Remove image'), () => { it.imageId = ''; paint(); changed(); }, 'sm')), input); };
    input.addEventListener('change', async () => { const file = input.files[0]; input.value = ''; if (!file) return; try { const img = await readImage(file, 900); it.imageId = Store.addAsset(img.src, img.w, img.h); paint(); changed(); } catch (e) { toast(e.message, { type: 'error' }); } });
    paint(); return box;
  };
  let form;
  if (kind === 'card') form = [h('div', { class: 'grid' }, F('name', L('Nom', 'Name'), { required: true }), F('role', L('Fonction', 'Role')), F('company', L('Entreprise', 'Company')), F('phone', L('Téléphone', 'Phone'), { type: 'tel' }), F('email', 'E-mail', { type: 'email' }), F('website', L('Site web', 'Website')), F('address', L('Adresse', 'Address'))),
    group(L('Disposition', 'Layout'), chips(CARD_STYLES, 'style', 'bande')), group(L('Couleurs', 'Colours'), colors()), font(), group('Logo', photoPick('logoId', L('Ajouter un logo', 'Add a logo'), 700)),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: d.qrMode === 'vcard', onchange: (e) => { d.qrMode = e.target.checked ? 'vcard' : 'none'; changed(); } }), h('span', {}, L('QR « enregistrer le contact » au verso', '“Save contact” QR on the back')))];
  else if (kind === 'logo') form = [h('div', { class: 'grid' }, F('brand', L('Nom de la marque', 'Brand name'), { required: true }), F('subtitle', 'Slogan')), group(L('Forme', 'Shape'), chips(LOGO_STYLES, 'style', 'cercle')), group(L('Symbole', 'Symbol'), chips(LOGO_SYMBOLS, 'symbol', 'initiales')), group(L('Couleurs', 'Colours'), colors()),
    group(L('Fond', 'Background'), chips([['white', 'Blanc', 'White'], ['dark', 'Sombre', 'Dark'], ['color', 'Couleur', 'Colour'], ['none', 'Transparent', 'Transparent']], 'bg', 'white')), font()];
  else if (kind === 'portfolio') form = [h('div', { class: 'notice' }, h('span', {}, L('La page reprend votre profil. Vous la téléchargez puis l’hébergez où vous voulez : Innovate ne la publie pas.', 'The page uses your profile. Download it and host it anywhere: Innovate does not publish it.')), btn(L('Modifier mon profil', 'Edit my profile'), () => go('cv', 'infos'), 'sm')),
    h('div', { class: 'grid' }, F('title', L('Titre affiché', 'Headline'), { placeholder: S().profile.jobTitle }), F('subtitle', L('Présentation', 'Introduction'), { rows: 3, placeholder: S().profile.summary })), group(L('Couleurs', 'Colours'), colors()), font(),
    group(L('Informations visibles', 'Visible details'), [['showPhoto', L('Photo', 'Photo')], ['showEmail', 'E-mail'], ['showPhone', L('Téléphone et WhatsApp', 'Phone and WhatsApp')]].map(([k, label]) => field(label, d, k, { type: 'checkbox', onChange: later }))),
    group(L('Mise en page', 'Page layout'), chips(PORTFOLIO_LAYOUTS, 'layout', 'classic')),
    group(L('Thème de la page', 'Page theme'), chips([['light', 'Clair', 'Light'], ['dark', 'Sombre', 'Dark'], ['auto', 'Selon l’appareil', 'Follow device']], 'mode', 'light')),
    group(L('Compétences', 'Skills'), chips([['chips', 'Pastilles', 'Tags'], ['bars', 'Barres de niveau', 'Level bars']], 'skillStyle', 'chips')),
    group(L('Bouton principal', 'Main button'), h('div', { class: 'grid' }, F('ctaText', L('Texte du bouton', 'Button text'), { wide: false, placeholder: L('Télécharger mon CV', 'Download my CV') }, d), F('ctaLink', L('Lien du bouton', 'Button link'), { wide: false, placeholder: 'https://…', hint: L('Adresse web, e-mail ou téléphone.', 'Web address, e-mail or phone.') }, d))),
    group(L('Services proposés', 'Services offered'), listEditor({ items: d.services, onChange: later, empty: L('Ajoutez ce que vous proposez (facultatif).', 'Add what you offer (optional).'), addLabel: L('Ajouter un service', 'Add a service'), make: () => ({ id: uid('sv'), title: '', text: '' }),
      row: (it) => h('div', { class: 'grid' }, field(L('Titre', 'Title'), it, 'title', { wide: true }), field(L('Description', 'Description'), it, 'text', { rows: 2, wide: true })) }), h('p', { class: 'muted small' }, L(`${PORTFOLIO_MAX} maximum.`, `${PORTFOLIO_MAX} maximum.`))),
    group(L('Réalisations', 'Projects'), listEditor({ items: d.projects, onChange: later, empty: L('Ajoutez vos projets : titre, description, lien et image (facultatif).', 'Add your projects: title, description, link and image (optional).'), addLabel: L('Ajouter une réalisation', 'Add a project'), make: () => ({ id: uid('pj'), title: '', desc: '', link: '', imageId: '' }),
      row: (it) => h('div', { class: 'grid' }, field(L('Titre', 'Title'), it, 'title', { wide: true }), field(L('Description', 'Description'), it, 'desc', { rows: 2, wide: true }), field(L('Lien (facultatif)', 'Link (optional)'), it, 'link', { wide: true, placeholder: 'https://…' }), projectImage(it)) }), h('p', { class: 'muted small' }, L(`${PORTFOLIO_MAX} maximum. Les images sont réduites pour garder une page légère.`, `${PORTFOLIO_MAX} maximum. Images are resized to keep the page light.`))),
    group(L('Rubriques affichées', 'Visible sections'), PORTFOLIO_SECTIONS.map(([k, fr, en]) => field(L(fr, en), d.sections, k, { type: 'checkbox', onChange: later })))];
  else {
    const preset = h('select', { value: d.preset, onchange: (e) => { d.preset = e.target.value; const p = POSTER_PRESETS[d.preset]; d.palette = p[2]; d.style = p[3]; if (!str(f.cta) || Object.values(POSTER_PRESETS).some((x) => x[4] === f.cta)) f.cta = hasContent(d) ? p[4] : ''; Store.touch(); render(true); } }, Object.entries(POSTER_PRESETS).map(([k, p]) => h('option', { value: k }, L(p[0], p[1]))));
    const p = POSTER_PRESETS[d.preset] || POSTER_PRESETS.evenement;
    form = [kind === 'social' && group('Format', chips(Object.entries(SOCIAL_SIZES).map(([k, s]) => [k, s[0], s[1]]), 'size', 'square')), h('label', { class: 'field wide' }, h('span', { class: 'lab' }, L('Catégorie', 'Category')), preset),
      h('div', { class: 'grid' }, F('title', L('Titre', 'Title'), { required: true, placeholder: p[5] }), F('brand', L('Entreprise ou organisateur', 'Company or organiser')), F('subtitle', L('Message', 'Message'), { rows: 3 }), F('date', L('Date et heure', 'Date and time'), { wide: false }), F('place', L('Lieu', 'Place'), { wide: false }), F('price', L('Prix', 'Price'), { wide: false }), F('cta', L('Texte du bouton', 'Button text'), { wide: false, placeholder: p[4] }), F('phone', L('Téléphone ou contact', 'Phone or contact'))),
      group(L('Disposition', 'Layout'), chips(POSTER_STYLES, 'style', 'bloc')), group(L('Couleurs', 'Colours'), colors()), font(), group('Photo', photoPick('photoId', L('Ajouter une photo', 'Add a photo'), 1600)),
      group('QR code', chips([['none', 'Aucun', 'None'], ['whatsapp', 'WhatsApp', 'WhatsApp'], ['link', 'Lien ou texte', 'Link or text']], 'qrMode', 'none'), field(L('Lien ou texte du QR', 'QR link or text'), d, 'qrText', { wide: true, placeholder: 'https://…', hint: L('Utilisé avec « Lien ou texte ».', 'Used with “Link or text”.') })),
      kind === 'social' && (() => { const count = h('small', {}); const upd = () => { const n = [d.caption, d.hashtags].map(str).filter(Boolean).join('\n\n').length; const tags = (d.hashtags.match(/#[\p{L}\p{N}_]+/gu) || []).length; count.textContent = L(`${n} caractères sur 2 200, ${tags} hashtag(s)`, `${n} of 2,200 characters, ${tags} hashtag(s)`); count.className = n > 2200 || tags > 30 ? 'error' : 'muted'; }; upd();
        return group(L('Légende (hors image)', 'Caption (not on the image)'), field(L('Légende', 'Caption'), d, 'caption', { rows: 4, wide: true, onChange: upd }), field('Hashtags', d, 'hashtags', { wide: true, placeholder: '#abidjan #evenement', onChange: upd }), count, btn(L('Copier la légende', 'Copy caption'), async () => toast((await copyText([d.caption, d.hashtags].map(str).filter(Boolean).join('\n\n'))) ? L('Légende copiée.', 'Caption copied.') : L('Copie impossible ici.', 'Cannot copy here.')), 'sm', 'copy')); })()];
  }
  const base = () => `${slug(L(meta.fr, meta.en))}_${slug(draftName(d))}`;
  const doExport = async (type, page = 0, share) => {
    if (empty()) return toast(kind === 'card' ? L('Ajoutez un nom.', 'Add a name.') : kind === 'logo' ? L('Ajoutez le nom de la marque.', 'Add the brand name.') : kind === 'portfolio' ? L('Ajoutez votre nom dans le profil.', 'Add your name to your profile.') : L('Ajoutez un titre.', 'Add a title.'), { type: 'error' });
    try {
      let blob, name;
      if (type === 'html') { blob = new Blob([portfolioHtml(d)], { type: 'text/html' }); name = `Portfolio_${slug(S().profile.fullName)}.html`; }
      else {
        const { doc } = studioRender(d);
        if (type === 'pdf') { blob = Engine.pdfBlob(doc, { title: draftName(d) }); name = base() + '.pdf'; }
        else if (type === 'svg') { blob = new Blob([Engine.svg(doc, page, { embed: true })], { type: 'image/svg+xml' }); name = base() + '.svg'; }
        else { const scale = kind === 'social' ? 1 : kind === 'card' ? 8 : kind === 'logo' ? 4 : 3; blob = await Engine.png(doc, scale, page); name = base() + (kind === 'card' ? (page ? '_verso' : '_recto') : '') + '.png'; }
      }
      if (share) await shareFile(blob, name, draftName(d)); else { download(blob, name); toast(L('Fichier téléchargé.', 'File downloaded.')); }
      saveDraft(d); Store.log(L(`${meta.fr} exporté : ${draftName(d)}`, `${meta.en} exported: ${draftName(d)}`));
    } catch (e) { fail(e); }
  };
  const exports = kind === 'portfolio' ? [btn(L('Télécharger la page web', 'Download web page'), () => doExport('html'), 'primary', 'download'), btn(L('Partager', 'Share'), () => doExport('html', 0, true), '', 'share')]
    : kind === 'card' ? [btn(L('PDF pour l’imprimeur', 'PDF for printing'), () => doExport('pdf'), 'primary', 'download'), btn(L('PNG recto', 'Front PNG'), () => doExport('png', 0), '', 'download'), btn(L('PNG verso', 'Back PNG'), () => doExport('png', 1), '', 'download')]
      : [btn(L('Télécharger PNG', 'Download PNG'), () => doExport('png'), 'primary', 'download'), btn('PDF', () => doExport('pdf'), '', 'download'), kind === 'logo' && btn('SVG', () => doExport('svg'), '', 'download'), btn(L('Partager', 'Share'), () => doExport('png', 0, true), '', 'share')];
  const split = h('div', { class: 'split', 'data-pane': 'edit' }, h('div', { class: 'col-form' }, form, h('div', { class: 'row' }, btn(L('Enregistrer le brouillon', 'Save draft'), () => { saveDraft(d); toast(L('Brouillon enregistré.', 'Draft saved.')); }, '', 'check'),
    kind !== 'portfolio' && btn(L('Nouveau', 'New'), () => { const kept = keepCurrent(kind); S().studio.current[kind] = studioDefaults(kind); Store.touch(); render(); if (kept) toast(L('L’ancien travail est gardé dans vos brouillons.', 'Previous work is kept in your drafts.')); }, '', 'plus'))),
  h('div', { class: 'pane-view' }, h('div', { class: 'export-bar' }, exports), warn, sampleTag, preview));
  split.addEventListener('input', later); split.addEventListener('change', later);
  const tabs = segmented([['edit', L('Contenu', 'Content')], ['view', L('Aperçu', 'Preview')]], 'edit', (v) => { split.dataset.pane = v; if (v === 'view') draw(); window.scrollTo(0, 0); }); tabs.classList.add('cv-tabs');
  append(main, [pageHead(L(meta.fr, meta.en), L(meta.dfr, meta.den), btn(L('Tous les outils', 'All tools'), () => go('studio'))), tabs, split]);
  draw();
};

/* ===== 10-documents.js ===== */
/* Documents : versions conservées, recherche, restauration sans perte, suppression contrôlée. */
const DOC_TYPES = { cv: ['CV', 'CV'], letter: ['Lettre', 'Letter'], text: ['Texte de CV', 'Résumé text'] };
const docTypeLabel = (t) => { const d = DOC_TYPES[t] || DOC_TYPES.cv; return L(d[0], d[1]); };

/* Rend une lettre enregistrée sans toucher à la lettre en cours (échange synchrone, puis retour). */
function withLetter(data, fn) {
  const st = S(); const letter = st.letter, profile = st.profile;
  st.letter = Object.assign(defaultState().letter, data.letter); st.profile = Object.assign(defaultState().profile, data.profile);
  try { return fn(); } finally { st.letter = letter; st.profile = profile; }
}
const docParts = (d) => {
  if (d.type === 'letter') return { layout: () => withLetter(d.data, layoutLetter), docx: () => withLetter(d.data, letterDocx) };
  if (d.type === 'text') return { layout: () => textPdf(str(d.data.text)), docx: () => textDocx(str(d.data.text)) };
  const p = Object.assign(defaultState().profile, d.data.profile), cv = Object.assign(defaultState().cv, d.data.cv);
  return { layout: () => layoutCV(p, cv).doc, docx: () => cvDocx(p, cv) };
};
function downloadDoc(d, kind) {
  if (kind === 'docx' && !wordAllowed('x.docx')) return;
  if (d.type === 'cv' && d.data && d.data.cv && templateBlocked(d.data.cv.template)) return;
  try { const x = docParts(d); if (download(kind === 'pdf' ? Engine.pdfBlob(x.layout(), { title: d.name }) : x.docx(), `${slug(d.name)}.${kind}`)) toast(L('Fichier téléchargé.', 'File downloaded.')); }
  catch (e) { fail(e); }
}
function previewDoc(d) {
  modal(d.name, (body, foot, close) => {
    const sheets = h('div', { class: 'sheets' }); append(body, sheets);
    try { Engine.preview(sheets, docParts(d).layout()); } catch (e) { replace(sheets, h('p', { class: 'error' }, L('Aperçu impossible pour ce document.', 'This document cannot be previewed.'))); }
    append(foot, [btn(L('Fermer', 'Close'), () => close()), btn('Word', () => downloadDoc(d, 'docx'), '', 'download'), btn('PDF', () => downloadDoc(d, 'pdf'), 'primary', 'download')]);
  }, { wide: true });
}
async function restoreDoc(d) {
  const what = d.type === 'cv' ? L('Votre profil et la mise en page du CV seront remplacés par cette version.', 'Your profile and CV layout will be replaced by this version.') : d.type === 'letter' ? L('La lettre en cours sera remplacée par cette version.', 'The current letter will be replaced by this version.') : L('Le texte de l’assistant sera remplacé par cette version.', 'The assistant text will be replaced by this version.');
  const ok = await confirmDialog({ title: L('Restaurer cette version ?', 'Restore this version?'), message: what + ' ' + L('La version actuelle est d’abord enregistrée dans Documents.', 'The current version is saved to Documents first.'), confirm: L('Restaurer', 'Restore') });
  if (!ok) return;
  const st = S(); const data = clone(d.data);
  if (d.type === 'cv') {
    if (str(st.profile.fullName) || st.profile.experiences.length || st.profile.educations.length) Docs.cv(L('CV avant restauration', 'CV before restore'), { force: true });
    st.profile = Object.assign(defaultState().profile, data.profile); st.cv = Object.assign(defaultState().cv, data.cv);
  } else if (d.type === 'letter') {
    if (str(st.letter.body)) Docs.save('letter', L('Lettre avant restauration', 'Letter before restore'), { letter: st.letter, profile: st.profile });
    st.letter = Object.assign(defaultState().letter, data.letter);
  } else {
    const A = st.assistant; if (!Array.isArray(A.undo)) A.undo = []; if (str(A.text)) { A.undo.push(A.text); if (A.undo.length > 8) A.undo.shift(); }
    A.text = str(data.text); A.offer = str(data.offer); A.job = str(data.job);
  }
  Store.touch(); Store.log(L('Version restaurée : ', 'Version restored: ') + d.name); go({ cv: 'cv', letter: 'lettre', text: 'assistant' }[d.type]); toast(L('Version restaurée.', 'Version restored.'));
}
function renameDoc(d) {
  const input = h('input', { type: 'text', value: d.name, maxLength: 120 });
  modal(L('Renommer', 'Rename'), (body, foot, close) => {
    const save = () => { if (str(input.value)) { d.name = str(input.value); Store.touch(); close(); render(true); } };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
    append(body, h('label', { class: 'field wide' }, h('span', { class: 'lab' }, L('Nom du document', 'Document name')), input));
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Enregistrer', 'Save'), save, 'primary')]);
  });
}
async function deleteDoc(d) {
  const used = S().applications.filter((a) => a.docIds.includes(d.id));
  const ok = await confirmDialog({ title: L('Supprimer ce document ?', 'Delete this document?'), message: Account.user ? L('Cette version sera effacée de votre compte :', 'This version will be erased from your account:') : L('Cette version sera effacée de cet appareil :', 'This version will be erased from this device:'), items: [`${d.name} (${docTypeLabel(d.type)}, ${formatDate(d.createdAt, IN.lang, true)})`, ...used.map((a) => L(`Elle ne sera plus jointe à la candidature ${a.company}`, `It will no longer be attached to the ${a.company} application`))], confirm: L('Supprimer', 'Delete'), danger: true });
  if (ok) removeWithUndo(S().documents, d, L('Document supprimé.', 'Document deleted.'));
}

IN.views.documents = (main) => {
  const st = S(); const list = h('ul', { class: 'list' }); let query = '';
  const draw = () => {
    const type = IN.docFilter || 'all'; const q = deburr(query);
    const items = st.documents.filter((d) => (type === 'all' || d.type === type) && (!q || deburr(d.name + ' ' + JSON.stringify(d.type === 'text' ? d.data.text : d.type === 'letter' ? d.data.letter : [d.data.profile && d.data.profile.fullName, d.data.profile && d.data.profile.jobTitle])).includes(q)));
    replace(list, !st.documents.length ? h('li', {}, emptyState(L('Aucun document pour l’instant', 'No documents yet'), L('Chaque CV ou lettre exporté est conservé ici. Vous pouvez aussi enregistrer la version actuelle de votre CV.', 'Every exported CV or letter is kept here. You can also save the current version of your CV.'), btn(L('Ouvrir mon CV', 'Open my CV'), () => go('cv'), 'primary')))
      : !items.length ? h('li', { class: 'muted' }, L('Aucun document ne correspond.', 'No matching document.'))
        : items.map((d) => h('li', { class: 'item' }, h('div', {}, h('strong', {}, d.name), h('span', { class: 'muted' }, `${docTypeLabel(d.type)}, ${formatDate(d.createdAt, IN.lang, true)}`)),
          h('div', { class: 'item-tools' }, btn(L('Aperçu', 'Preview'), () => previewDoc(d), 'sm', 'eye'), (d.type !== 'text' || FEATURES.assistant) && btn(L('Restaurer', 'Restore'), () => restoreDoc(d), 'sm'), btn('PDF', () => downloadDoc(d, 'pdf'), 'sm', 'download'), btn('Word', () => downloadDoc(d, 'docx'), 'sm', 'download'),
            btn(L('Dupliquer', 'Duplicate'), () => { st.documents.splice(st.documents.indexOf(d), 0, Object.assign(clone(d), { id: uid('d'), name: d.name + L(' (copie)', ' (copy)'), createdAt: new Date().toISOString() })); Store.touch(); draw(); }, 'sm', 'copy'),
            h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Renommer ', 'Rename ') + d.name, onclick: () => renameDoc(d) }, icon('edit')),
            h('button', { type: 'button', class: 'btn icon', 'aria-label': L('Supprimer ', 'Delete ') + d.name, onclick: () => deleteDoc(d) }, icon('trash'))))));
  };
  const tab = IN.docTab || 'docs';
  const tabs = segmented([['docs', 'Documents', st.documents.length], ['activity', L('Activité', 'Activity')]], tab, (v) => { IN.docTab = v; render(true); });
  append(main, [pageHead('Documents', Account.user ? L('Les versions de vos CV et de vos lettres, enregistrées dans votre compte.', 'Versions of your CVs and letters, saved in your account.') : L('Les versions de vos CV et de vos lettres, enregistrées sur cet appareil.', 'Versions of your CVs and letters, saved on this device.'), btn(L('Enregistrer mon CV actuel', 'Save current CV'), () => { if (!str(st.profile.fullName)) return toast(L('Ajoutez d’abord votre nom dans le CV.', 'Add your name to the CV first.'), { type: 'error' }); Docs.cv(); IN.docTab = 'docs'; render(true); toast(L('Version enregistrée.', 'Version saved.')); }, 'primary', 'plus')), tabs]);
  if (tab === 'activity') append(main, st.activity.length ? h('ul', { class: 'list' }, st.activity.map((a) => h('li', { class: 'item' }, h('span', {}, a.label), h('time', { class: 'muted' }, `${formatDate(a.at, IN.lang, true)}, ${new Date(a.at).toLocaleTimeString(IN.lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit' })}`)))) : h('p', { class: 'muted' }, L('Rien à signaler pour l’instant.', 'Nothing yet.')));
  else {
    const search = h('input', { type: 'search', class: 'search', placeholder: L('Rechercher un document…', 'Search documents…'), 'aria-label': L('Rechercher', 'Search'), oninput: (e) => { query = e.target.value; draw(); } });
    const filters = segmented([['all', L('Tous', 'All')], ['cv', 'CV'], ['letter', L('Lettres', 'Letters')], ...(FEATURES.assistant || st.documents.some((d) => d.type === 'text') ? [['text', L('Textes', 'Texts')]] : [])], IN.docFilter || 'all', (v) => { IN.docFilter = v; draw(); }, L('Type', 'Type'));
    filters.classList.add('scroll'); append(main, [filters, search, list]); draw();
  }
};

/* ===== 11-settings.js ===== */
/* Paramètres : apparence, sauvegarde, restauration avec aperçu, suppression explicite, aide. */
const PALETTES = {
  violet: ['Violet', 'Violet', '#5b3fd6', '#0e9fb5'], navy: ['Bleu', 'Blue', '#1d4ed8', '#38bdf8'], petrol: ['Pétrole', 'Petrol', '#164e63', '#2a9d8f'], teal: ['Sarcelle', 'Teal', '#0f766e', '#2dd3bf'],
  sage: ['Sauge', 'Sage', '#3f7268', '#82b6a5'], slate: ['Ardoise', 'Slate', '#486784', '#83a3bf'], gold: ['Ambre', 'Amber', '#a14b08', '#fbbf24'], champagne: ['Champagne', 'Champagne', '#85683a', '#d4b675'],
  rose: ['Rose', 'Rose', '#be185d', '#fb7185'], dustyRose: ['Vieux rose', 'Dusty rose', '#8a5469', '#c8879c']
};
const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
const mixColor = (a, b, t) => '#' + rgbOf(a).map((v, i) => Math.round(v + (rgbOf(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
function applySettings() {
  const s = S().settings; IN.lang = s.lang === 'en' ? 'en' : 'fr';
  const root = document.documentElement; root.lang = IN.lang;
  const dark = s.theme === 'dark' || (s.theme !== 'light' && !!darkQuery && darkQuery.matches);
  root.dataset.theme = dark ? 'dark' : 'light'; root.dataset.text = s.textSize;
  const p = PALETTES[s.palette] || PALETTES.violet;
  /* La couleur principale est ajustée jusqu’à rester lisible sur le thème choisi. */
  let primary = p[2];
  for (let t = 0.05; contrast(primary, dark ? '#171b36' : '#ffffff') < (dark ? 5.5 : 4.8) && t <= 0.9; t += 0.05) primary = mixColor(p[2], dark ? '#ffffff' : '#000000', t);
  root.style.setProperty('--primary', primary); root.style.setProperty('--on-primary', onColor(primary)); root.style.setProperty('--accent', p[3]);
  const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = dark ? '#0e1126' : '#eef0f6';
}

/* ---------- Sauvegarde ---------- */
function exportBackup() {
  Store.gcAssets();
  download(new Blob([JSON.stringify({ app: 'Innovate', formatVersion: 2, exportedAt: new Date().toISOString(), state: S() })], { type: 'application/json' }), `Innovate_sauvegarde_${isoToday()}.json`);
  S().settings.lastBackupAt = new Date().toISOString(); Store.touch(); toast(L('Sauvegarde téléchargée. Gardez ce fichier en lieu sûr : il contient vos données personnelles.', 'Backup downloaded. Keep it safe: it contains your personal data.'));
}
/* Formule à l'année : un seul ZIP avec la sauvegarde et tous les documents enregistrés en PDF. */
async function exportFullBackup() {
  if (!Plan.ent().zipBackup) { Plan.upsell(L('La sauvegarde complète fait partie de la formule à l’année', 'The full backup is part of the yearly plan'), L('Avec une formule payée à l’année, un seul ZIP réunit votre sauvegarde et tous vos documents en PDF.', 'With a yearly plan, one ZIP gathers your backup and all your documents as PDF.')); return; }
  try {
    Store.gcAssets();
    const files = [{ name: 'sauvegarde/Innovate_sauvegarde.json', data: JSON.stringify({ app: 'Innovate', formatVersion: 2, exportedAt: new Date().toISOString(), state: S() }) }];
    const docs = S().documents; let skipped = 0;
    for (let i = 0; i < docs.length; i++) {
      try { const b = Engine.pdfBlob(docParts(docs[i]).layout(), { title: docs[i].name }); files.push({ name: `documents/${String(i + 1).padStart(2, '0')}_${slug(docs[i].name)}.pdf`, data: new Uint8Array(await b.arrayBuffer()) }); } catch (e) { skipped++; }
    }
    if (!download(zipStore(files, 'application/zip'), `Innovate_sauvegarde_complete_${isoToday()}.zip`)) return;
    S().settings.lastBackupAt = new Date().toISOString(); Store.touch();
    toast(L(`Sauvegarde complète téléchargée (${docs.length - skipped} document${docs.length - skipped > 1 ? 's' : ''} en PDF). Gardez ce fichier en lieu sûr : il contient vos données personnelles.`, `Full backup downloaded (${docs.length - skipped} document${docs.length - skipped === 1 ? '' : 's'} as PDF). Keep it safe: it contains your personal data.`));
  } catch (e) { fail(e); }
}
/* Un fichier importé n’est jamais cru sur parole : chaque valeur est ramenée au bon type. */
function sanitizeState(raw) {
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const arr = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);
  const text = (v) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '');
  const id = (v, p) => (typeof v === 'string' && /^[\w-]{1,80}$/.test(v) ? v : uid(p));
  const date = (v) => (typeof v === 'string' && !isNaN(Date.parse(v)) ? v : new Date().toISOString());
  /* Recopie un modèle : seules les clés connues, avec le type attendu. */
  const among = (v, list, fallback) => (list.includes(v) ? v : fallback);
  const day = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
  const like = (model, v) => { const src = obj(v); const out = {}; for (const [k, m] of Object.entries(model)) { const x = src[k]; if (typeof m === 'boolean') out[k] = typeof x === 'boolean' ? x : m; else if (typeof m === 'number') out[k] = Number.isFinite(x) ? x : m; else if (typeof m === 'string') out[k] = x == null ? m : text(x); else out[k] = m; } return out; };
  const profile = (v) => {
    const src = obj(v); const p = like(defaultState().profile, src);
    const rows = (key, model, prefix) => arr(src[key]).map((x) => Object.assign(like(model, x), { id: id(x.id, prefix) }));
    p.experiences = rows('experiences', { title: '', company: '', location: '', start: '', end: '', current: false, description: '' }, 'x');
    p.educations = rows('educations', { degree: '', school: '', location: '', period: '', description: '' }, 'e');
    p.skills = rows('skills', { name: '', level: 50 }, 's'); p.languages = rows('languages', { name: '', level: 'Courant' }, 'l'); p.certifications = rows('certifications', { name: '', issuer: '', year: '' }, 'c');
    p.interests = Array.isArray(src.interests) ? src.interests.map(text).filter(Boolean) : [];
    return p;
  };
  const cv = (v) => { const c = like(defaultState().cv, v); if (!CV_TEMPLATES[c.template]) c.template = 'executive'; c.accent = safeColor(c.accent, ''); c.pages = among(c.pages, ['auto', '1', '2', '3'], 'auto'); c.lang = among(c.lang, ['fr', 'en'], 'fr'); return c; };
  const letter = (v) => { const l = like(defaultState().letter, v); if (typeof obj(v).sig === 'string') l.sig = obj(v).sig; if (!LETTER_STYLES[l.template]) l.template = 'classique'; if (!LETTER_TYPES.some((t) => t[0] === l.type)) l.type = 'emploi'; l.lang = among(l.lang, ['fr', 'en'], 'fr'); l.tone = among(l.tone, ['courte', 'classique', 'percutante'], 'classique'); l.date = day(l.date); return l; };
  const status = (v) => (APP_STATUSES.some((s) => s[0] === v) ? v : 'prepare');
  const src = obj(raw); const out = defaultState();
  out.profile = profile(src.profile); out.cv = cv(src.cv); out.letter = letter(src.letter);
  out.applications = arr(src.applications).map((a) => Object.assign(like({ company: '', position: '', location: '', link: '', contact: '', appliedAt: '', followUp: '', notes: '', offer: '' }, a), { id: id(a.id, 'c'), status: status(a.status), appliedAt: day(a.appliedAt), followUp: day(a.followUp), createdAt: date(a.createdAt), docIds: Array.isArray(a.docIds) ? a.docIds.filter((x) => typeof x === 'string') : [], history: arr(a.history).map((x) => ({ at: date(x.at), status: status(x.status), note: x.note === 'followup' ? 'followup' : '' })) }));
  out.posts = arr(src.posts).map((p) => Object.assign(like({ legacyId: '', title: '', company: '', location: '', contract: '', salary: '', email: '', phone: '', description: '', skills: '', closing: '' }, p), { id: id(p.id, 'p'), type: p.type === 'request' ? 'request' : 'offer', status: p.status === 'closed' ? 'closed' : 'draft', createdAt: date(p.createdAt) }));
  out.documents = arr(src.documents).filter((d) => DOC_TYPES[d.type] && d.data && typeof d.data === 'object').map((d) => ({ id: id(d.id, 'd'), type: d.type, name: text(d.name) || 'Document', createdAt: date(d.createdAt), data: d.type === 'cv' ? { profile: profile(d.data.profile), cv: cv(d.data.cv) } : d.type === 'letter' ? { letter: letter(d.data.letter), profile: profile(d.data.profile) } : { text: text(d.data.text), offer: text(d.data.offer), job: text(d.data.job) } }));
  out.activity = arr(src.activity).slice(0, 60).map((a) => ({ id: id(a.id, 'a'), at: date(a.at), label: text(a.label) }));
  const A = obj(src.assistant); out.assistant = { text: text(A.text), offer: text(A.offer), job: text(A.job), answers: Object.fromEntries(Object.entries(obj(A.answers)).filter(([k]) => /^\w{1,60}$/.test(k)).map(([k, v]) => [k, text(v)])), undo: [] };
  out.studio = { current: {}, drafts: arr(obj(src.studio).drafts).filter((d) => d.data && STUDIO_KINDS[d.data.kind]).map((d) => {
    const base = studioDefaults(d.data.kind); const data = like(base, d.data); data.kind = d.data.kind; data.fields = like(Object.fromEntries(Object.keys(Object.assign({}, base.fields, obj(d.data.fields))).filter((k) => /^[a-z]{1,20}$/.test(k)).map((k) => [k, ''])), d.data.fields); data.custom = { bg: safeColor(obj(d.data.custom).bg, '#101f40'), accent: safeColor(obj(d.data.custom).accent, '#f2c14e') };
    if (d.data.kind === 'portfolio') {
      const x = obj(d.data);
      data.layout = among(x.layout, PORTFOLIO_LAYOUTS.map((l) => l[0]), 'classic'); data.mode = among(x.mode, ['light', 'dark', 'auto'], 'light'); data.skillStyle = among(x.skillStyle, ['chips', 'bars'], 'chips');
      data.sections = Object.fromEntries(PORTFOLIO_SECTIONS.map(([k]) => [k, obj(x.sections)[k] !== false]));
      data.services = arr(x.services).slice(0, PORTFOLIO_MAX).map((i) => ({ id: id(obj(i).id, 'sv'), title: text(obj(i).title), text: text(obj(i).text) }));
      data.projects = arr(x.projects).slice(0, PORTFOLIO_MAX).map((i) => ({ id: id(obj(i).id, 'pj'), title: text(obj(i).title), desc: text(obj(i).desc), link: text(obj(i).link), imageId: /^[\w-]{1,80}$/.test(obj(i).imageId || '') ? obj(i).imageId : '' }));
    }
    return { id: id(d.id, 'st'), name: text(d.name) || 'Brouillon', updatedAt: date(d.updatedAt), data };
  }) };
  out.assets = Object.fromEntries(Object.entries(obj(src.assets)).filter(([k, a]) => /^[\w-]{1,80}$/.test(k) && a && safeSrc(a.src)).map(([k, a]) => [k, { src: a.src, w: +a.w || 600, h: +a.h || 600 }]));
  const s = like(defaultState().settings, src.settings); if (!PALETTES[s.palette]) s.palette = 'violet'; s.lang = among(s.lang, ['fr', 'en'], 'fr'); s.theme = among(s.theme, ['auto', 'light', 'dark'], 'auto'); s.textSize = among(s.textSize, ['normal', 'large', 'xlarge'], 'normal'); out.settings = s;
  return out;
}
const hasProfile = (p) => !!(str(p.fullName) || p.experiences.length || p.educations.length);
function readBackup(raw) {
  if (!raw || raw.app !== 'Innovate') throw new Error(L('Ce fichier n’est pas une sauvegarde Innovate.', 'This file is not an Innovate backup.'));
  if (raw.formatVersion === 2 && raw.state) return sanitizeState(raw.state);
  if (raw.formatVersion === 1 && raw.appData) {
    const p = V1.profile(raw.appData); const photo = p.photoData; delete p.photoData;
    const state = { profile: p, cv: { template: raw.appData.template }, assets: {} };
    if (safeSrc(photo)) { state.assets.img_v1 = { src: photo, w: 600, h: 600 }; p.photoId = 'img_v1'; }
    return sanitizeState(state);
  }
  throw new Error(L('Version de sauvegarde non prise en charge.', 'Unsupported backup version.'));
}
/* Fusion : ce qui existe n’est jamais perdu ; « remplacer » archive d’abord la version actuelle. */
function applyBackup(inc, pick, replaceMode, origin = L('importé d’une sauvegarde', 'imported from backup')) {
  const st = S();
  for (const [k, a] of Object.entries(inc.assets)) { let key = k; if (st.assets[key] && st.assets[key].src !== a.src) { key = uid('img'); const swap = (o) => { if (o && o.photoId === k) o.photoId = key; }; swap(inc.profile); inc.documents.forEach((d) => swap(d.data.profile)); inc.studio.drafts.forEach((d) => { swap(d.data); if (d.data.logoId === k) d.data.logoId = key; (d.data.projects || []).forEach((pj) => { if (pj.imageId === k) pj.imageId = key; }); }); } st.assets[key] = st.assets[key] || a; }
  const lists = { applications: [st, 'applications'], posts: [st, 'posts'], documents: [st, 'documents'], drafts: [st.studio, 'drafts'] };
  for (const [name, [obj, key]] of Object.entries(lists)) {
    if (!pick.has(name)) continue; const incoming = name === 'drafts' ? inc.studio.drafts : inc[name];
    if (replaceMode) obj[key] = incoming; else { const ids = new Set(obj[key].map((x) => x.id)); obj[key] = obj[key].concat(incoming.filter((x) => !ids.has(x.id))); }
  }
  if (pick.has('profile') && hasProfile(inc.profile)) {
    if (!hasProfile(st.profile) || replaceMode) { if (hasProfile(st.profile)) Docs.cv(L('CV avant restauration', 'CV before restore'), { force: true }); st.profile = inc.profile; st.cv = inc.cv; }
    else Docs.save('cv', 'CV ' + origin, { profile: inc.profile, cv: inc.cv }, { force: true });
  }
  if (pick.has('letter') && str(inc.letter.body)) {
    const cur = str(st.letter.body);
    if (!cur || replaceMode) { if (cur) Docs.save('letter', L('Lettre avant restauration', 'Letter before restore'), { letter: st.letter, profile: st.profile }); st.letter = inc.letter; }
    else Docs.save('letter', L('Lettre', 'Letter') + ' : ' + origin, { letter: inc.letter, profile: inc.profile });
  }
  if (pick.has('assistant') && str(inc.assistant.text)) {
    const cur = str(st.assistant.text);
    if (!cur || replaceMode) { if (cur) Docs.save('text', L('Texte avant restauration', 'Text before restore'), { text: st.assistant.text, offer: st.assistant.offer, job: st.assistant.job }); st.assistant = inc.assistant; }
    else Docs.save('text', L('Texte', 'Text') + ' : ' + origin, { text: inc.assistant.text, offer: inc.assistant.offer, job: inc.assistant.job });
  }
  if (pick.has('settings')) st.settings = Object.assign(inc.settings, { welcomed: true });
}
function importBackupModal(inc) {
  const parts = [['profile', L('Profil et CV', 'Profile and CV'), hasProfile(inc.profile) ? inc.profile.fullName || L('sans nom', 'unnamed') : ''], ['letter', L('Lettre en cours', 'Current letter'), str(inc.letter.body) ? inc.letter.company || L('1 lettre', '1 letter') : ''], ['applications', L('Candidatures', 'Applications'), inc.applications.length || ''], ['posts', L('Annonces', 'Listings'), inc.posts.length || ''], ['documents', 'Documents', inc.documents.length || ''], ['drafts', L('Brouillons du Studio', 'Studio drafts'), inc.studio.drafts.length || ''], ['assistant', L('Texte de l’assistant', 'Assistant text'), str(inc.assistant.text) ? L('1 texte', '1 text') : ''], ['settings', L('Réglages d’apparence', 'Appearance settings'), L('oui', 'yes')]].filter((x) => x[2] !== '');
  const pick = new Set(parts.map((x) => x[0]).filter((x) => x !== 'settings')); let mode = 'merge';
  modal(L('Restaurer une sauvegarde', 'Restore a backup'), (body, foot, close) => {
    append(body, [h('p', {}, L('Choisissez ce que vous voulez reprendre.', 'Choose what to restore.')), parts.map(([k, label, detail]) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: pick.has(k), onchange: (e) => { if (e.target.checked) pick.add(k); else pick.delete(k); } }), h('span', {}, `${label} : ${detail}`))),
      segmented([['merge', L('Ajouter à mes données', 'Add to my data')], ['replace', L('Remplacer les parties cochées', 'Replace checked parts')]], mode, (v) => { mode = v; }),
      h('p', { class: 'muted' }, L('Avec « Remplacer », vos CV, lettre et texte actuels sont d’abord gardés dans Documents, et une sauvegarde de sécurité est téléchargée.', 'With “Replace”, your current CV, letter and text are kept in Documents first, and a safety backup is downloaded.'))]);
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Restaurer', 'Restore'), () => {
      if (!pick.size) return toast(L('Cochez au moins un élément.', 'Check at least one item.'), { type: 'error' });
      if (mode === 'replace') exportBackup();
      const before = JSON.stringify(S());
      applyBackup(clone(inc), pick, mode === 'replace'); Store.touch();
      if (!Store.flush()) { Store.state = hydrate(JSON.parse(before)); Store.dirty = false; Store.setStatus('error'); return toast(L('Espace insuffisant : rien n’a été modifié.', 'Not enough space: nothing was changed.'), { type: 'error' }); }
      close(); applySettings(); Store.log(L('Sauvegarde restaurée', 'Backup restored')); boot.chrome(); render(); toast(L('Sauvegarde restaurée.', 'Backup restored.'));
    }, 'primary')]);
  }, { wide: true });
}
function v1ImportModal(found) {
  const rows = [['profile', L('Profil du CV', 'CV profile'), found.profile ? found.profile.fullName || L('trouvé', 'found') : ''], ['copies', L('Copies de CV', 'CV copies'), found.copies.length || ''], ['posts', L('Annonces et suivis', 'Listings and tracking'), found.posts.length || ''], ['ai', L('Texte de l’assistant', 'Assistant text'), found.ai && found.ai.text ? L('trouvé', 'found') : ''], ['posters', L('Brouillons d’affiches', 'Poster drafts'), found.posters.length || '']].filter((r) => r[2] !== '' && ({ posts: FEATURES.applications, ai: FEATURES.assistant, posters: FEATURES.studio }[r[0]] !== false));
  if (!rows.length) return Promise.resolve();
  const pick = Object.fromEntries(rows.map((r) => [r[0], true]));
  return modal(L('Données de l’ancienne version trouvées', 'Data from the previous version found'), (body, foot, close) => {
    append(body, [h('p', {}, L('Choisissez ce qu’il faut reprendre. Les anciennes données restent intactes, et rien de ce que vous avez déjà saisi ici n’est remplacé.', 'Choose what to bring over. Old data stays untouched and nothing already entered here is replaced.')), rows.map(([k, label, detail]) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => { pick[k] = e.target.checked; } }), h('span', {}, `${label} : ${detail}`)))]);
    append(foot, [btn(L('Plus tard', 'Later'), () => close()), btn(L('Reprendre ces données', 'Bring this data over'), () => { const done = V1.apply(found, pick); close(); render(); toast(done.length ? L('Repris : ', 'Imported: ') + done.join(', ') + '.' : L('Rien de nouveau à reprendre.', 'Nothing new to import.')); }, 'primary')]);
  });
}
function legacyKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(innovate_|inv_)/.test(k)) out.push(k); } } catch (e) { return []; } return out; }
function deleteEverything() {
  const st = S(); const old = legacyKeys(); let alsoOld = old.length > 0;
  const items = [hasProfile(st.profile) && L('Votre profil et votre CV', 'Your profile and CV'), str(st.letter.body) && L('La lettre en cours', 'The current letter'), st.applications.length && L(`${st.applications.length} candidature(s)`, `${st.applications.length} application(s)`), st.posts.length && L(`${st.posts.length} annonce(s)`, `${st.posts.length} listing(s)`), st.documents.length && L(`${st.documents.length} document(s)`, `${st.documents.length} document(s)`), st.studio.drafts.length && L(`${st.studio.drafts.length} brouillon(s) du Studio`, `${st.studio.drafts.length} Studio draft(s)`), Object.keys(st.assets).length && L(`${Object.keys(st.assets).length} image(s)`, `${Object.keys(st.assets).length} image(s)`), str(st.assistant.text) && L('Le texte et les notes de l’assistant', 'Assistant text and notes')].filter(Boolean);
  modal(Account.user ? L('Effacer tout mon contenu', 'Erase all my content') : L('Supprimer toutes mes données', 'Delete all my data'), (body, foot, close) => {
    const go_ = btn(L('Tout supprimer', 'Delete everything'), () => {
      const rev = Store.storedRev(); const settings = st.settings;
      try { const extra = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(Store.key + '.')) extra.push(k); } [...extra, ...(alsoOld ? old : [])].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* stockage inaccessible */ }
      Store.state = defaultState(); Store.state.rev = rev; Store.state.settings = Object.assign(settings, { welcomed: true, lastBackupAt: '' }); Store.flush(true);
      IN.appFilter = IN.appQuery = IN.docFilter = undefined; close(); go('accueil'); toast(Account.user ? L('Le contenu de votre compte a été effacé.', 'Your account content has been erased.') : L('Vos données ont été supprimées de cet appareil.', 'Your data has been deleted from this device.'));
    }, 'danger'); go_.disabled = true;
    append(body, [h('p', {}, !items.length ? L('Il n’y a presque rien à effacer.', 'There is almost nothing to erase.') : Account.user ? L('Ces éléments seront effacés définitivement de votre compte et de cet appareil. Le compte reste ouvert.', 'These items will be permanently erased from your account and this device. The account stays open.') : L('Ces éléments seront effacés définitivement de cet appareil :', 'These items will be permanently erased from this device:')), h('ul', { class: 'bul' }, items.map((i) => h('li', {}, i))),
      old.length > 0 && h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => { alsoOld = e.target.checked; } }), h('span', {}, L('Effacer aussi les données de l’ancienne version', 'Also erase data from the previous version'))),
      h('p', { class: 'muted' }, L('Les fichiers déjà téléchargés ou partagés ne sont pas concernés.', 'Files already downloaded or shared are not affected.')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: (e) => { go_.disabled = !e.target.checked; } }), h('span', {}, L('Je comprends que cette suppression est définitive', 'I understand this is permanent')))]);
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Sauvegarder d’abord', 'Back up first'), exportBackup, '', 'download'), go_]);
  });
}

function privacyPoints() {
  return [
    L('Sans compte : vos informations restent dans ce navigateur. Innovate ne les envoie à aucun serveur.', 'Without an account: your information stays in this browser. Innovate sends it to no server.'),
    L('Avec un compte : votre nom, votre e-mail, vos CV, lettres, documents et photos sont enregistrés sur le serveur d’Innovate. La personne qui administre ce serveur peut techniquement accéder à la base de données.', 'With an account: your name, email, résumés, letters, documents and photos are stored on the Innovate server. Whoever runs that server can technically access the database.'),
    L('Votre mot de passe et votre code de récupération ne sont enregistrés que sous une forme illisible (empreinte).', 'Your password and recovery code are only stored in an unreadable form (hash).'),
    L('Lire un PDF télécharge une bibliothèque publique (cdnjs). Le fichier importé reste sur l’appareil.', 'Reading a PDF downloads a public library (cdnjs). The imported file stays on the device.'),
    L('Rien n’est publié. Le partage (WhatsApp, e-mail) n’a lieu que lorsque vous le déclenchez.', 'Nothing is published. Sharing (WhatsApp, email) only happens when you start it.'),
    L('Sur un appareil partagé, déconnectez-vous après usage. Sans compte, toute personne qui ouvre ce navigateur voit vos données.', 'On a shared device, sign out after use. Without an account, anyone using this browser can see your data.')
  ];
}

IN.views.parametres = (main) => {
  const st = S(), s = st.settings;
  const set = (k, v) => { s[k] = v; Store.touch(); applySettings(); boot.chrome(); render(true); };
  const section = (title, ...kids) => h('section', { class: 'card' }, h('h2', {}, title), kids);
  const used = Store.bytes(); const quota = 10 * 1024 * 1024; const mb = (n) => (n / 1048576).toLocaleString(IN.lang === 'en' ? 'en' : 'fr', { maximumFractionDigits: 2 });
  const file = h('input', { type: 'file', accept: '.json,application/json', class: 'sr', tabIndex: -1, 'aria-label': L('Fichier de sauvegarde', 'Backup file') });
  file.addEventListener('change', async () => {
    const f = file.files[0]; file.value = ''; if (!f) return;
    try { if (f.size > 25 * 1024 * 1024) throw new Error(L('Fichier trop lourd.', 'File too large.')); let raw; try { raw = JSON.parse(await f.text()); } catch (e) { throw new Error(L('Ce fichier est illisible ou incomplet.', 'This file is unreadable or incomplete.')); } importBackupModal(readBackup(raw)); }
    catch (e) { toast(e.message, { type: 'error' }); }
  });
  const old = V1.scan();
  append(main, [pageHead(L('Paramètres', 'Settings')),
    section(L('Apparence', 'Appearance'),
      h('h3', {}, L('Langue', 'Language')), segmented([['fr', 'Français'], ['en', 'English']], s.lang, (v) => set('lang', v), L('Langue', 'Language')),
      h('h3', {}, L('Thème', 'Theme')), segmented([['auto', L('Selon l’appareil', 'Match device')], ['light', L('Clair', 'Light')], ['dark', L('Sombre', 'Dark')]], s.theme, (v) => set('theme', v), L('Thème', 'Theme')),
      h('h3', {}, L('Couleur', 'Colour')), h('div', { class: 'swatches' }, Object.entries(PALETTES).map(([k, p]) => h('button', { type: 'button', class: s.palette === k ? 'on' : '', 'aria-label': L(p[0], p[1]), title: L(p[0], p[1]), 'aria-pressed': s.palette === k ? 'true' : 'false', style: `background:linear-gradient(135deg,${p[2]} 55%,${p[3]} 55%)`, onclick: () => set('palette', k) }))),
      h('h3', {}, L('Taille du texte', 'Text size')), segmented([['normal', L('Normale', 'Normal')], ['large', L('Grande', 'Large')], ['xlarge', L('Très grande', 'Extra large')]], s.textSize, (v) => set('textSize', v), L('Taille du texte', 'Text size'))),
    section(L('Mes données', 'My data'),
      h('p', {}, Account.user ? L('Vos données sont enregistrées dans votre compte, avec une copie sur cet appareil pour travailler hors ligne.', 'Your data is saved in your account, with a copy on this device so you can work offline.') : L('Sans compte, tout est enregistré dans ce navigateur, sur cet appareil. Effacer les données du navigateur les supprime : gardez une sauvegarde ou créez un compte.', 'Without an account, everything is saved in this browser. Clearing browser data deletes it: keep a backup or create an account.')),
      h('div', { class: 'meter' }, h('div', { class: 'bar' }, h('i', { style: `width:${Math.min(100, (used / quota) * 100)}%` })), h('small', {}, L(`${mb(used)} Mo utilisés sur environ ${mb(quota)} Mo`, `${mb(used)} MB used of about ${mb(quota)} MB`))),
      h('p', { class: 'muted' }, s.lastBackupAt ? L('Dernière sauvegarde : ', 'Last backup: ') + formatDate(s.lastBackupAt) : L('Aucune sauvegarde téléchargée pour l’instant.', 'No backup downloaded yet.')),
      h('div', { class: 'row' }, btn(L('Télécharger une sauvegarde', 'Download a backup'), () => { exportBackup(); render(true); }, 'primary', 'download'), btn(L('Restaurer une sauvegarde', 'Restore a backup'), () => file.click(), '', 'upload'), Plan.ent().zipBackup && btn(L('Sauvegarde complète (ZIP)', 'Full backup (ZIP)'), () => { exportFullBackup().then(() => render(true)); }, '', 'download'), file, old.any && btn(L('Reprendre l’ancienne version', 'Import previous version'), () => v1ImportModal(old)), btn(L('Modifier mon profil', 'Edit my profile'), () => go('cv', 'infos'), '', 'edit'))),
    section(L('Confidentialité', 'Privacy'), h('ul', { class: 'bul' }, privacyPoints().map((t) => h('li', {}, t)))),
    section(L('Aide', 'Help'), h('ol', { class: 'guide' },
      h('li', {}, h('strong', {}, L('Profil', 'Profile')), ' ', L('Saisissez vos informations une fois dans CV, ou importez un CV existant.', 'Enter your details once under CV, or import an existing résumé.')),
      h('li', {}, h('strong', {}, 'CV'), ' ', L('Choisissez un modèle, relisez l’aperçu, téléchargez le PDF. Le fichier est identique à l’aperçu.', 'Pick a template, check the preview, download the PDF. The file matches the preview.')),
      h('li', {}, h('strong', {}, L('Lettre', 'Letter')), ' ', L('Indiquez l’entreprise et le poste, rédigez, puis adaptez chaque phrase.', 'Give the company and role, write, then adapt every sentence.')),
      h('li', {}, h('strong', {}, L('Compte', 'Account')), ' ', L('Facultatif. Il sauvegarde votre travail et permet de le retrouver sur un autre appareil. Gardez votre code de récupération.', 'Optional. It backs up your work and lets you open it on another device. Keep your recovery code.')),
      h('li', {}, h('strong', {}, L('Sauvegarde', 'Backup')), ' ', L('Vous pouvez aussi télécharger un fichier de sauvegarde depuis cette page.', 'You can also download a backup file from this page.')))),
    section(L('Zone sensible', 'Danger zone'), h('p', {}, Account.user ? L('Efface le contenu de votre compte, après confirmation. Pour supprimer le compte lui-même, ouvrez la page Compte.', 'Erases your account content, after confirmation. To delete the account itself, open the Account page.') : L('Efface vos données de cet appareil, après confirmation.', 'Erases your data from this device, after confirmation.')), btn(Account.user ? L('Effacer tout mon contenu', 'Erase all my content') : L('Supprimer toutes mes données', 'Delete all my data'), deleteEverything, 'danger', 'trash'))]);
};

/* ===== 12-account.js ===== */
/* Comptes : inscription, connexion et synchronisation avec le serveur.
   Principe : on travaille toujours sur une copie locale (même hors ligne), puis elle est envoyée au compte.
   Rien n’est écrasé en silence : chaque envoi indique la version du compte sur laquelle il se base. */
const SESSION_KEY = 'innovate.session', LOGOUT_KEY = 'innovate.logout';
const userKey = (id) => `innovate.u${id}.data`, syncKey = (id) => `innovate.u${id}.sync`;
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

class ApiError extends Error { constructor(code, data) { super(code); this.code = code; this.data = data || {}; } }
async function api(route, body, ms = 30000) {
  if (!/^https?:$/.test(location.protocol)) throw new ApiError('no_server');
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), ms);
  let res, json;
  try {
    res = await fetch('api/index.php?r=' + route, { method: body ? 'POST' : 'GET', credentials: 'same-origin', cache: 'no-store', signal: ctrl.signal,
      headers: body ? { 'Content-Type': 'application/json', 'X-Innovate': '1' } : { 'X-Innovate': '1' }, body: body ? JSON.stringify(body) : undefined });
    try { json = await res.json(); } catch (e) { if (ctrl.signal.aborted) throw e; throw new ApiError(res.status === 404 || res.status === 405 ? 'no_server' : 'bad_response'); }
  } catch (e) { throw e instanceof ApiError ? e : new ApiError('network'); }
  finally { clearTimeout(timer); }
  if (!res.ok || !json || typeof json !== 'object') throw new ApiError((json && json.error) || 'server', json);
  return json;
}
const API_TEXT = {
  no_server: ['Les comptes ne sont pas disponibles ici : cette copie d’Innovate n’est pas reliée à un serveur.', 'Accounts are not available here: this copy of Innovate has no server.'],
  network: ['Pas de réponse du serveur. Vérifiez votre connexion Internet, puis réessayez.', 'No answer from the server. Check your internet connection and try again.'],
  bad_response: ['Le serveur a répondu de façon inattendue. Rechargez la page, puis réessayez.', 'The server sent an unexpected answer. Reload the page and try again.'],
  not_configured: ['Le serveur n’est pas encore configuré (fichier api/config.php manquant).', 'The server is not configured yet (api/config.php is missing).'],
  db_unavailable: ['La base de données du serveur ne répond pas. Réessayez dans un moment.', 'The server database is not responding. Try again shortly.'],
  server: ['Le serveur a rencontré une erreur. Réessayez.', 'The server hit an error. Try again.'],
  https_required: ['La connexion exige une adresse sécurisée, qui commence par https://.', 'Signing in requires a secure address starting with https://.'],
  invalid_name: ['Indiquez votre nom (80 caractères au maximum).', 'Enter your name (80 characters at most).'],
  invalid_email: ['Cette adresse e-mail n’est pas valide.', 'This email address is not valid.'],
  password_short: ['Le mot de passe doit compter au moins 8 caractères.', 'The password needs at least 8 characters.'],
  password_long: ['Mot de passe trop long (72 caractères au maximum, moins avec des accents).', 'Password too long (72 characters at most, fewer with accents).'],
  password_weak: ['Ce mot de passe est trop facile à deviner. Choisissez-en un autre.', 'This password is too easy to guess. Choose another one.'],
  consent_required: ['Cochez la case pour accepter l’enregistrement de vos informations.', 'Tick the box to agree to your information being stored.'],
  email_taken: ['Un compte existe déjà avec cet e-mail. Connectez-vous.', 'An account already uses this email. Sign in.'],
  registration_closed: ['Les inscriptions sont fermées pour le moment.', 'Sign-ups are closed for now.'],
  bad_credentials: ['E-mail ou mot de passe incorrect.', 'Wrong email or password.'],
  account_suspended: ['Ce compte est suspendu. Contactez le support Innovate.', 'This account is suspended. Contact Innovate support.'],
  bad_recovery: ['E-mail ou code de récupération incorrect.', 'Wrong email or recovery code.'],
  wrong_password: ['Mot de passe incorrect.', 'Wrong password.'],
  too_large: ['Votre compte dépasse 5 Mo. Supprimez des documents ou des photos.', 'Your account exceeds 5 MB. Delete some documents or photos.'],
  not_logged_in: ['Votre session a expiré. Reconnectez-vous.', 'Your session has expired. Sign in again.'],
  invalid_data: ['Le serveur a refusé les données envoyées.', 'The server rejected the data.'],
  bad_request: ['Le serveur a refusé la demande. Vérifiez les champs.', 'The server rejected the request. Check the fields.'],
  forbidden_origin: ['Demande refusée par le serveur. Rechargez la page.', 'Request refused by the server. Reload the page.']
};
function apiMessage(e) {
  if (e && e.code === 'too_many') { const min = Math.ceil((e.data.retry_after || 60) / 60); return L(`Trop d’essais. Réessayez dans ${min} minute${min > 1 ? 's' : ''}.`, `Too many attempts. Try again in ${min} minute${min > 1 ? 's' : ''}.`); }
  const t = e && API_TEXT[e.code]; return t ? L(t[0], t[1]) : L(API_TEXT.server[0], API_TEXT.server[1]);
}

/* Ce qui mérite d’être conservé : un espace vide ne déclenche aucune question. */
function hasWork(st) {
  const p = st.profile;
  return !!(hasProfile(p) || str(p.email) || str(p.phone) || str(p.summary) || p.skills.length || str(st.letter.body) || str(st.letter.company) || st.documents.length || st.applications.length || st.posts.length || st.studio.drafts.length);
}
function spaceSummary(st) {
  const p = st.profile; const n = (c, fr, en) => (c ? L(`${c} ${fr}${c > 1 ? 's' : ''}`, `${c} ${en}${c > 1 ? 's' : ''}`) : null);
  return [str(p.fullName) || L('Profil sans nom', 'Unnamed profile'), str(p.jobTitle), n(p.experiences.length, 'expérience', 'experience'), n(p.educations.length, 'formation', 'education entry'),
    str(st.letter.body) ? L('1 lettre en cours', '1 current letter') : null, n(st.documents.length, 'document', 'document')].filter(Boolean);
}

const Account = {
  user: null, available: null, registration: true, status: 'guest', error: '', frozen: false, applying: false, running: null, again: false, timer: 0, retry: 0, asking: false,
  meta() { return Object.assign({ base: 0, dirty: false, seq: 0, at: 0, dropGuest: false }, this.user && lsGet(syncKey(this.user.id))); },
  setMeta(patch) { if (this.user) lsSet(syncKey(this.user.id), Object.assign(this.meta(), patch)); },
  setState(status, error = '') { this.status = status; this.error = error; boot.status(); },

  /* Avant le premier chargement : choisit l’espace de travail (invité ou compte). */
  init() {
    const s = lsGet(SESSION_KEY);
    if (s && Number.isInteger(s.id) && s.id > 0) {
      this.user = { id: s.id, name: str(s.name), email: str(s.email) };
      /* Les droits de la formule viennent du serveur ; on reprend ceux de la dernière visite pour ne pas verrouiller à tort le temps que le serveur réponde. */
      if (s.entitlements && typeof s.entitlements === 'object') Object.assign(this.user, { tier: s.tier, tierRank: s.tierRank, tierSource: s.tierSource, entitlements: s.entitlements });
      Store.key = userKey(s.id); this.status = this.meta().dirty ? 'pending' : 'synced';
    }
    const flush = Store.flush.bind(Store), touch = Store.touch.bind(Store);
    Store.flush = (force) => {
      /* Un autre onglet a changé de compte : cet onglet ne doit plus rien écrire. */
      const stored = lsGet(SESSION_KEY);
      if (this.frozen || (stored ? stored.id : 0) !== (this.user ? this.user.id : 0)) return true;
      const had = Store.dirty; const ok = flush(force);
      if (this.user && !this.applying && (had || force) && !Store.conflict) this.edited();
      return ok;
    };
    Store.touch = () => { touch(); if (this.user && !['expired', 'conflict'].includes(this.status)) this.setState('pending'); };
  },
  edited() {
    const m = this.meta(); this.setMeta({ dirty: true, seq: m.seq + 1 });
    if (!['expired', 'conflict'].includes(this.status)) { this.setState(navigator.onLine === false ? 'offline' : 'pending'); this.schedule(2000); }
  },
  schedule(ms) { clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), ms); },

  /* Au démarrage, une fois l’écran affiché. */
  async start() {
    if (!/^https?:$/.test(location.protocol)) { this.available = 'no_server'; return this.redraw(); }
    try {
      if (lsGet(LOGOUT_KEY)) { await api('logout', {}); lsSet(LOGOUT_KEY, null); }
      const r = await api('me'); this.available = true; this.registration = r.registration !== false;
      if (this.user) {
        if (r.user && r.user.id === this.user.id) {
          const before = JSON.stringify(this.user.entitlements || null);
          this.user = r.user; lsSet(SESSION_KEY, r.user); boot.chrome();
          /* Les droits de la formule viennent d’arriver : l’écran déjà dessiné (Studio, modèles…) est redessiné s’ils ont changé. */
          if (JSON.stringify(r.user.entitlements || null) !== before) render(true);
          await this.sync();
        } else this.expire();
      } else if (r.user) await this.enter(r.user);
    } catch (e) { this.available = e.code || 'server'; if (this.user) this.problem(e); }
    this.redraw();
  },
  redraw() { if (currentRoute().view === 'compte' && !document.querySelector('#main input:focus')) render(true); boot.status(); },

  /* ---------- Synchronisation ---------- */
  sync() {
    if (!this.user || this.frozen || this.asking || this.status === 'expired') return Promise.resolve();
    if (this.running) { this.again = true; return this.running; }
    clearTimeout(this.timer);
    const id = this.user.id; const run = () => this.cycle();
    this.running = Promise.resolve(navigator.locks ? navigator.locks.request('innovate-sync-' + id, run) : run())
      .catch((e) => this.problem(e))
      .finally(() => { this.running = null; if (this.again) { this.again = false; if (this.user && this.meta().dirty) this.schedule(300); } });
    return this.running;
  },
  async cycle() {
    const user = this.user; if (!user) return;
    if (Store.dirty) Store.flush();
    if (Store.conflict) return;
    let meta = this.meta();
    if (!meta.dirty) {
      const me = await api('me'); if (this.user !== user) return;
      if (!me.user || me.user.id !== user.id) return this.expire();
      this.available = true;
      /* Formule changée pendant la session (paiement validé, abonnement terminé) : on met les droits à jour sans recharger. */
      if (JSON.stringify(me.user.entitlements || null) !== JSON.stringify(user.entitlements || null)) { Object.assign(user, me.user); lsSet(SESSION_KEY, user); boot.chrome(); render(true); }
      if (me.version !== meta.base) {
        const r = await api('data'); if (this.user !== user) return;
        if (r.user !== user.id) return this.expire();
        if (Store.dirty || this.meta().dirty) { this.again = true; return; }
        if (r.data) { this.apply(r.data, r.version); toast(L('Mis à jour depuis votre compte.', 'Updated from your account.')); }
        else { this.setMeta({ base: 0, dirty: true }); this.again = true; return; }
      }
      return this.done();
    }
    this.setState('saving');
    let data = null; try { data = localStorage.getItem(Store.key); } catch (e) { /* stockage bloqué */ }
    if (!data || Store.status === 'error' || Store.status === 'unavailable') data = JSON.stringify(Store.state);
    try {
      const r = await api('data', { user: user.id, base: meta.base, data }, 60000); if (this.user !== user) return;
      const now = this.meta(); this.setMeta({ base: r.version, dirty: now.seq !== meta.seq, at: Date.now() });
      if (now.seq !== meta.seq) { this.again = true; return; }
      this.done();
    } catch (e) {
      if (this.user !== user) return;
      if (e.code === 'conflict') return this.resolve();
      if (e.code === 'other_account') return this.expire();
      throw e;
    }
  },
  done() {
    this.retry = 0; const m = this.meta();
    if (m.dropGuest && !m.dirty) { lsSet(STORE_KEY, null); this.setMeta({ dropGuest: false }); }
    this.setMeta({ at: Date.now() });
    this.setState(m.dirty ? 'pending' : 'synced');
  },
  problem(e) {
    if (!this.user) return;
    if (e.code === 'not_logged_in') return this.expire();
    if (['network', 'bad_response', 'server', 'db_unavailable', 'no_server', 'not_configured'].includes(e.code)) {
      this.setState(e.code === 'network' ? 'offline' : 'error', apiMessage(e));
      this.schedule([5000, 15000, 45000, 120000][Math.min(this.retry++, 3)]);
    } else this.setState('error', apiMessage(e));
  },
  expire() { clearTimeout(this.timer); this.again = false; this.setState('expired'); this.redraw(); },
  /* Remplace l’espace affiché par un contenu venant du compte, sans le compter comme une saisie. */
  replaceState(next) {
    next.rev = Store.storedRev(); next.settings.welcomed = true;
    clearTimeout(Store.timer); Store.state = next; Store.dirty = false; Store.conflict = false;
    this.applying = true; Store.flush(true); this.applying = false;
    document.querySelectorAll('dialog[open]:not([data-keep])').forEach((d) => d.close());
    applySettings(); boot.chrome(); render(true);
  },
  apply(raw, version) { this.replaceState(sanitizeState(JSON.parse(raw))); this.setMeta({ base: version, dirty: false, at: Date.now() }); },

  /* ---------- Deux versions différentes ---------- */
  async resolve() {
    this.setState('conflict');
    const user = this.user; const r = await api('data'); if (this.user !== user) return;
    if (r.user !== user.id) return this.expire();
    if (!r.data) { this.setMeta({ base: 0, dirty: true }); this.setState('pending'); this.again = true; return; }
    const theirs = sanitizeState(JSON.parse(r.data));
    const content = (s) => { const c = sanitizeState(JSON.parse(JSON.stringify(s))); return JSON.stringify([c.profile, c.cv, c.letter, c.documents.map((d) => d.id), c.applications.map((a) => a.id)]); };
    if (content(theirs) === content(S())) { this.setMeta({ base: r.version, dirty: true }); this.setState('pending'); this.again = true; return; }
    this.choose(theirs, r.version);
  },
  choose(theirs, version) {
    if (this.asking) return; this.asking = true; const user = this.user;
    const card = (title, st) => h('div', { class: 'version' }, h('h3', {}, title), h('ul', { class: 'bul' }, spaceSummary(st).map((t) => h('li', {}, t))));
    modal(L('Deux versions de votre travail', 'Two versions of your work'), (body, foot, close) => {
      append(body, [h('p', {}, L('Votre compte a été modifié ailleurs pendant que vous travailliez ici. Laquelle afficher ?', 'Your account changed elsewhere while you were working here. Which one should be shown?')),
        h('div', { class: 'versions' }, card(L('Sur cet appareil', 'On this device'), S()), card(L('Dans le compte', 'In the account'), theirs)),
        h('p', { class: 'muted' }, L('Rien n’est perdu : le CV et la lettre de l’autre version sont rangés dans Documents.', 'Nothing is lost: the other version’s résumé and letter are filed under Documents.'))]);
      append(foot, [btn(L('Afficher celle du compte', 'Show the account one'), () => close('theirs')), btn(L('Garder celle de cet appareil', 'Keep this device’s'), () => close('mine'), 'primary')]);
    }, { wide: true }).then((choice) => {
      this.asking = false;
      if (!choice || this.user !== user) return;
      if (choice === 'mine') { this.keepOther(theirs, L('de l’autre appareil', 'from the other device')); this.setMeta({ base: version }); }
      else { const mine = clone(S()); this.replaceState(theirs); this.setMeta({ base: version }); this.keepOther(mine, L('de cet appareil, avant mise à jour', 'from this device, before update')); }
      this.setState('pending'); Store.touch(); Store.flush(); applySettings(); boot.chrome(); render(true); this.sync();
    });
  },
  /* Ajoute à l’espace affiché tout ce que l’autre version contient en plus. */
  keepOther(other, origin) {
    const mine = S(); const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const pick = new Set(['applications', 'posts', 'documents', 'drafts', 'assistant']);
    if (!same(other.profile, mine.profile) || !same(other.cv, mine.cv)) pick.add('profile');
    if (!same(other.letter.body, mine.letter.body)) pick.add('letter');
    applyBackup(clone(other), pick, false, origin); Store.touch();
  },

  /* ---------- Entrer dans un compte, en sortir ---------- */
  async enter(user) {
    const r = await api('data');
    if (r.user !== user.id) throw new ApiError('not_logged_in');
    Store.flush();
    const guestRaw = lsGet(STORE_KEY); const guest = guestRaw ? sanitizeState(guestRaw) : null;
    const look = clone(S().settings);
    clearTimeout(this.timer); this.again = false;
    this.user = user; this.status = 'pending'; this.error = ''; this.available = true; Store.key = userKey(user.id); lsSet(SESSION_KEY, user); lsSet(LOGOUT_KEY, null);
    const cached = lsGet(userKey(user.id)); const meta = this.meta();
    if (cached && meta.dirty) {
      /* Des changements de ce compte n’avaient pas encore été envoyés : on les reprend. */
      Store.state = sanitizeState(cached); Store.state.rev = cached.rev || 0; Store.baseRev = Store.state.rev; Store.dirty = false; Store.conflict = false;
      applySettings(); boot.chrome(); render(true); this.setState('pending');
    } else if (r.data) { Store.baseRev = 0; this.apply(r.data, r.version); this.setState('synced'); }
    else {
      const blank = defaultState(); blank.settings = Object.assign(look, { welcomed: true, lastBackupAt: '' });
      Store.baseRev = 0; this.setMeta({ base: 0, dirty: true }); this.replaceState(blank); this.setState('pending');
    }
    if (guest && hasWork(guest)) await this.offerGuest(guest);
    /* L’envoi continue en arrière-plan : on n’attend pas le réseau pour ouvrir l’écran suivant. */
    if (this.user === user) this.sync();
  },
  async offerGuest(guest) {
    const empty = !hasWork(S()); const user = this.user;
    const yes = await modal(L('Votre travail sans compte', 'Your work without an account'), (body, foot, close) => {
      append(body, [h('p', {}, empty ? L('Vous avez commencé sur cet appareil sans compte. Le mettre dans votre compte ?', 'You started on this device without an account. Move it into your account?') : L('Cet appareil contient aussi un travail commencé sans compte. L’ajouter à votre compte ?', 'This device also holds work started without an account. Add it to your account?')),
        h('div', { class: 'versions' }, h('div', { class: 'version' }, h('ul', { class: 'bul' }, spaceSummary(guest).map((t) => h('li', {}, t))))),
        h('p', { class: 'muted' }, empty ? L('Si ce travail n’est pas le vôtre, répondez Non : il reste sur l’appareil, hors de votre compte.', 'If this work is not yours, answer No: it stays on the device, outside your account.') : L('Rien n’est remplacé : ce qui diffère est rangé dans Documents. Si ce travail n’est pas le vôtre, répondez Non.', 'Nothing is replaced: differences are filed under Documents. If this work is not yours, answer No.'))]);
      append(foot, [btn(L('Non, le laisser à part', 'No, keep it separate'), () => close(false)), btn(L('Oui, l’ajouter à mon compte', 'Yes, add it to my account'), () => close(true), 'primary')]);
    });
    if (!yes || this.user !== user) return;
    if (empty) { const next = clone(guest); next.settings = Object.assign(next.settings, { welcomed: true }); next.rev = Store.storedRev(); Store.state = next; }
    else this.keepOther(guest, L('commencé sans compte', 'started without an account'));
    Store.touch(); Store.flush();
    /* La copie sans compte n’est effacée qu’après réception confirmée par le serveur. */
    this.setMeta({ dropGuest: true }); applySettings(); boot.chrome(); render(true);
  },
  /* Retire les données du compte de cet appareil et revient à l’espace sans compte. */
  leave() {
    const id = this.user.id; const look = clone(S().settings);
    clearTimeout(this.timer); clearTimeout(Store.timer); this.again = false;
    this.user = null; this.status = 'guest'; this.error = '';
    /* On relève d’abord toutes les clés : l’ordre du stockage change à chaque suppression. */
    try { Object.keys(localStorage).filter((k) => k.startsWith(`innovate.u${id}.`)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* stockage inaccessible */ }
    lsSet(SESSION_KEY, null);
    Store.key = STORE_KEY; Store.state = defaultState(); Store.baseRev = 0; Store.dirty = false; Store.conflict = false;
    if (Store.load().fresh) Store.state.settings = Object.assign(look, { welcomed: true, lastBackupAt: '' });
    Store.setStatus('saved'); IN.docFilter = IN.docTab = undefined; applySettings(); boot.chrome();
  },
  async logout() {
    Store.flush();
    if (this.meta().dirty && this.status !== 'expired') await this.sync();
    if (!this.user || this.asking) return;
    if (this.meta().dirty) {
      const go_ = await modal(L('Changements non envoyés', 'Unsent changes'), (body, foot, close) => {
        append(body, h('p', {}, L('Vos derniers changements ne sont pas encore dans votre compte. Si vous vous déconnectez maintenant, ils seront effacés de cet appareil.', 'Your latest changes are not in your account yet. If you sign out now, they will be erased from this device.')));
        append(foot, [btn(L('Rester connecté', 'Stay signed in'), () => close(false), 'primary'), btn(L('Télécharger une sauvegarde', 'Download a backup'), exportBackup, '', 'download'), btn(L('Me déconnecter quand même', 'Sign out anyway'), () => close(true), 'danger')]);
      });
      if (!go_ || !this.user) return;
    }
    try { await api('logout', {}); } catch (e) { lsSet(LOGOUT_KEY, true); }
    this.leave(); go('accueil'); toast(L('Vous êtes déconnecté. Les données du compte ont été retirées de cet appareil.', 'You are signed out. Account data has been removed from this device.'));
  }
};

/* ---------- Fenêtres ---------- */
/* Le code de récupération n’est montré qu’une fois : la fenêtre ne se ferme qu’après confirmation. */
async function showRecoveryCode(code, email) {
  let done = false;
  while (!done) {
    done = await modal(L('Votre code de récupération', 'Your recovery code'), (body, foot, close) => {
      foot.closest('dialog').dataset.keep = '1';
      const next = btn(L('Continuer', 'Continue'), () => close(true), 'primary'); next.disabled = true;
      append(body, [h('p', {}, L('Si vous oubliez votre mot de passe, ce code est le seul moyen d’en choisir un nouveau. Il ne sera plus affiché.', 'If you forget your password, this code is the only way to choose a new one. It will not be shown again.')),
        h('p', { class: 'code', 'data-code': true }, code),
        h('div', { class: 'row' }, btn(L('Copier', 'Copy'), async () => toast((await copyText(code)) ? L('Code copié.', 'Code copied.') : L('Copie impossible : notez-le à la main.', 'Cannot copy: write it down.')), 'sm', 'copy'),
          btn(L('Télécharger', 'Download'), () => download(new Blob([`Innovate : code de récupération\r\nCompte : ${email}\r\nCode : ${code}\r\n\r\nGardez ce fichier en lieu sûr.\r\n`], { type: 'text/plain;charset=utf-8' }), 'Innovate_code_de_recuperation.txt'), 'sm', 'download')),
        h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: (e) => { next.disabled = !e.target.checked; } }), h('span', {}, L('J’ai gardé ce code en lieu sûr', 'I have saved this code somewhere safe')))]);
      append(foot, next);
    }, { locked: true });
  }
}

/* ---------- Formulaires ---------- */
function authField(name, label, type, autocomplete, extra = {}) {
  const el = h('input', Object.assign({ name, type, autocomplete, required: true }, extra));
  if (type !== 'password') return h('label', { class: 'field wide' }, h('span', { class: 'lab' }, label), el, extra['data-hint'] && h('small', {}, extra['data-hint']));
  const eyeName = (on) => (on ? L('Masquer le mot de passe', 'Hide password') : L('Voir le mot de passe', 'Show password'));
  const show = h('button', { type: 'button', class: 'btn sm', 'aria-label': eyeName(false), onclick: () => { const on = el.type === 'password'; el.type = on ? 'text' : 'password'; show.setAttribute('aria-label', eyeName(on)); show.textContent = on ? L('Masquer', 'Hide') : L('Voir', 'Show'); } }, L('Voir', 'Show'));
  const id = uid('f'); el.id = id;
  return h('div', { class: 'field wide' }, h('label', { class: 'lab', for: id }, label), h('div', { class: 'secret' }, el, show), extra['data-hint'] && h('small', {}, extra['data-hint']));
}
function apiForm(fields, submitLabel, busyLabel, send, cls = 'primary big full') {
  const error = h('p', { class: 'form-error', role: 'alert', hidden: true, tabIndex: -1 });
  const submit = h('button', { type: 'submit', class: 'btn ' + cls }, submitLabel);
  const form = h('form', { class: 'auth-form', noValidate: true }, fields, error, submit);
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (submit.disabled) return;
    const values = Object.fromEntries([...form.elements].filter((x) => x.name).map((x) => [x.name, x.type === 'checkbox' ? x.checked : x.value]));
    const empty = [...form.elements].find((x) => x.required && (x.type === 'checkbox' ? !x.checked : !x.value.trim()));
    if (empty) { error.hidden = false; error.textContent = empty.type === 'checkbox' ? L(API_TEXT.consent_required[0], API_TEXT.consent_required[1]) : L('Remplissez tous les champs.', 'Fill in every field.'); empty.focus(); return; }
    error.hidden = true; submit.disabled = true; submit.textContent = busyLabel;
    try { await send(values, form); }
    catch (err) { console.warn(err); error.hidden = false; error.textContent = apiMessage(err); error.focus(); }
    submit.disabled = false; submit.textContent = submitLabel;
  });
  return form;
}
const passwordHint = () => L('8 caractères au minimum. Une courte phrase est facile à retenir.', 'At least 8 characters. A short sentence is easy to remember.');

function authCard(mode) {
  const p = S().profile; const prefill = Account.user ? Account.user.email : str(p.email);
  const welcome = (name) => toast(L(`Connecté. Bonjour ${name}.`, `Signed in. Hello ${name}.`));
  if (mode === 'oublie') {
    return h('div', { class: 'card auth' }, h('h2', {}, L('Mot de passe oublié', 'Forgotten password')),
      h('p', { class: 'muted' }, L('Saisissez le code de récupération reçu à l’inscription, puis un nouveau mot de passe.', 'Enter the recovery code you got at sign-up, then a new password.')),
      apiForm([authField('email', 'E-mail', 'email', 'username', { value: prefill }), authField('code', L('Code de récupération', 'Recovery code'), 'text', 'off', { placeholder: 'XXXX-XXXX-XXXX-XXXX', spellcheck: false }),
        authField('password', L('Nouveau mot de passe', 'New password'), 'password', 'new-password', { 'data-hint': passwordHint() })],
      L('Changer mon mot de passe', 'Change my password'), L('Vérification…', 'Checking…'), async (v) => {
        const r = await api('recover', { email: v.email, code: v.code, password: v.password });
        await showRecoveryCode(r.recoveryCode, r.user.email); await Account.enter(r.user); go('accueil'); welcome(r.user.name);
      }),
      h('p', {}, h('a', { href: '#/compte/connexion' }, L('Retour à la connexion', 'Back to sign in'))),
      h('p', { class: 'muted' }, L('Code perdu aussi ? Contactez la personne qui administre Innovate.', 'Lost the code too? Contact whoever runs Innovate.')));
  }
  const register = mode === 'inscription';
  const tabs = segmented([['connexion', L('Se connecter', 'Sign in')], ['inscription', L('Créer un compte', 'Create account')]], register ? 'inscription' : 'connexion', (v) => go('compte', v), L('Compte', 'Account'));
  const form = register
    ? apiForm([authField('name', L('Votre nom', 'Your name'), 'text', 'name', { value: str(p.fullName), maxLength: 80 }), authField('email', 'E-mail', 'email', 'username', { value: prefill }),
      authField('password', L('Mot de passe', 'Password'), 'password', 'new-password', { 'data-hint': passwordHint() }),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'accept', required: true }), h('span', {}, L('J’accepte que mes informations soient enregistrées sur le serveur d’Innovate. Je peux supprimer mon compte à tout moment.', 'I agree that my information is stored on the Innovate server. I can delete my account at any time.')))],
    L('Créer mon compte', 'Create my account'), L('Création…', 'Creating…'), async (v) => {
      const r = await api('register', { name: v.name, email: v.email, password: v.password, accept: v.accept });
      await showRecoveryCode(r.recoveryCode, r.user.email); await Account.enter(r.user); go('accueil'); welcome(r.user.name);
    })
    : apiForm([authField('email', 'E-mail', 'email', 'username', { value: prefill }), authField('password', L('Mot de passe', 'Password'), 'password', 'current-password')],
      L('Se connecter', 'Sign in'), L('Connexion…', 'Signing in…'), async (v) => {
        const r = await api('login', { email: v.email, password: v.password });
        await Account.enter(r.user); go('accueil'); welcome(r.user.name);
      });
  return h('div', { class: 'card auth' }, tabs, register && !Account.registration && h('p', { class: 'form-error' }, apiMessage({ code: 'registration_closed' })), form,
    !register && h('p', {}, h('a', { href: '#/compte/oublie' }, L('Mot de passe oublié ?', 'Forgot your password?'))));
}

function deleteAccountModal() {
  const st = S(); const user = Account.user;
  modal(L('Supprimer mon compte', 'Delete my account'), (body, foot, close) => {
    const form = apiForm([authField('password', L('Votre mot de passe', 'Your password'), 'password', 'current-password'),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', name: 'sure', required: false }), h('span', {}, L('Je comprends que cette suppression est définitive', 'I understand this is permanent')))],
    L('Supprimer définitivement mon compte', 'Permanently delete my account'), L('Suppression…', 'Deleting…'), async (v) => {
      if (!v.sure) throw new ApiError('confirm_delete');
      await api('delete-account', { password: v.password }); if (Account.user !== user) return;
      Account.leave(); close(); go('accueil'); toast(L('Votre compte et ses données ont été supprimés.', 'Your account and its data have been deleted.'));
    }, 'danger full');
    append(body, [h('p', {}, L('Ces éléments seront effacés du serveur et de cet appareil :', 'These items will be erased from the server and this device:')),
      h('ul', { class: 'bul' }, [L(`Le compte ${user.email}`, `The account ${user.email}`), ...(hasWork(st) ? spaceSummary(st) : []), Object.keys(st.assets).length ? L(`${Object.keys(st.assets).length} image(s)`, `${Object.keys(st.assets).length} image(s)`) : null].filter(Boolean).map((t) => h('li', {}, t))),
      h('p', { class: 'muted' }, L('Les fichiers déjà téléchargés ou partagés ne sont pas concernés.', 'Files already downloaded or shared are not affected.')), form]);
    append(foot, [btn(L('Annuler', 'Cancel'), () => close()), btn(L('Sauvegarder d’abord', 'Back up first'), exportBackup, '', 'download')]);
  });
}
API_TEXT.confirm_delete = ['Cochez la case pour confirmer la suppression.', 'Tick the box to confirm the deletion.'];

IN.views.compte = (main, param) => {
  const user = Account.user; const card = (title, ...kids) => h('section', { class: 'card' }, h('h2', {}, title), kids);
  const offline = Account.available && Account.available !== true && h('div', { class: 'notice' }, h('span', {}, apiMessage({ code: Account.available, data: {} })),
    btn(L('Réessayer', 'Retry'), async () => { Account.available = null; render(true); await Account.start(); render(true); }, 'sm'));
  if (!user) {
    append(main, [pageHead(L('Compte', 'Account'), L('Connectez-vous pour sauvegarder votre travail et le retrouver sur un autre appareil.', 'Sign in to back up your work and open it on another device.')), offline,
      h('div', { class: 'auth-layout' }, authCard(param || 'connexion'),
        h('aside', { class: 'auth-side' }, h('h2', {}, L('Ce que le compte enregistre', 'What the account stores')), h('ul', { class: 'bul' }, privacyPoints().slice(1, 3).map((t) => h('li', {}, t))),
          h('p', {}, L('Le CV, les lettres et le Studio sont réservés aux comptes Innovate : 7 jours d’essai gratuits, sans carte bancaire.', 'The résumé builder, letters and Studio are reserved for Innovate accounts: 7-day free trial, no card needed.')),
          btn(L('Retour à l’accueil', 'Back to home'), () => go('accueil'))))]);
    return;
  }
  if (Account.status === 'expired') {
    append(main, [pageHead(L('Reconnectez-vous', 'Sign in again'), L(`La session de ${user.email} a expiré. Vos changements restent sur cet appareil.`, `The session for ${user.email} has expired. Your changes remain on this device.`)), offline,
      h('div', { class: 'auth-layout' }, authCard(param || 'connexion'), h('aside', { class: 'auth-side' }, btn(L('Me déconnecter de cet appareil', 'Sign out of this device'), () => Account.logout())))]);
    return;
  }
  const last = Account.meta().at;
  append(main, [pageHead(L('Mon compte', 'My account'), `${user.name} · ${user.email}`), offline,
    card(L('Synchronisation', 'Sync'), h('p', {}, h('strong', { 'data-sync-text': true }, syncText())), h('p', { class: 'muted', 'data-sync-error': true }, Account.error),
      last ? h('p', { class: 'muted' }, L('Dernier échange avec le serveur : ', 'Last exchange with the server: ') + `${formatDate(new Date(last).toISOString().slice(0, 10))}, ${new Date(last).toLocaleTimeString(IN.lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit' })}`) : null,
      h('div', { class: 'row' }, btn(L('Synchroniser maintenant', 'Sync now'), async () => { Account.retry = 0; await Account.sync(); render(true); }, 'primary'), btn(L('Se déconnecter', 'Sign out'), () => Account.logout()))),
    card(L('Mot de passe', 'Password'), apiForm([authField('current', L('Mot de passe actuel', 'Current password'), 'password', 'current-password'), authField('next', L('Nouveau mot de passe', 'New password'), 'password', 'new-password', { 'data-hint': passwordHint() })],
      L('Changer le mot de passe', 'Change password'), L('Enregistrement…', 'Saving…'), async (v, form) => { await api('password', { current: v.current, next: v.next }); form.reset(); toast(L('Mot de passe changé. Vos autres appareils sont déconnectés.', 'Password changed. Your other devices are signed out.')); }, '')),
    card(L('Code de récupération', 'Recovery code'), h('p', {}, L('Vous l’avez perdu ? Créez-en un nouveau : l’ancien cessera de fonctionner.', 'Lost it? Create a new one: the old one will stop working.')),
      apiForm([authField('password', L('Votre mot de passe', 'Your password'), 'password', 'current-password')], L('Créer un nouveau code', 'Create a new code'), L('Création…', 'Creating…'), async (v, form) => { const r = await api('recovery-code', { password: v.password }); form.reset(); await showRecoveryCode(r.recoveryCode, user.email); }, '')),
    card(L('Mes données', 'My data'), h('p', {}, L('Téléchargez une copie complète de votre travail.', 'Download a full copy of your work.')), h('div', { class: 'row' }, btn(L('Télécharger une sauvegarde', 'Download a backup'), () => exportBackup(), '', 'download'))),
    card(L('Supprimer le compte', 'Delete account'), h('p', {}, L('Efface le compte et tout son contenu du serveur, après confirmation.', 'Erases the account and everything in it from the server, after confirmation.')), btn(L('Supprimer mon compte', 'Delete my account'), deleteAccountModal, 'danger', 'trash'))]);
};

const SYNC_TEXT = { synced: ['Synchronisé', 'Synced'], pending: ['Synchronisation…', 'Syncing…'], saving: ['Synchronisation…', 'Syncing…'], offline: ['Hors ligne', 'Offline'], expired: ['Session expirée', 'Session expired'], conflict: ['Deux versions', 'Two versions'], error: ['Non synchronisé', 'Not synced'] };
function syncText() { const t = SYNC_TEXT[Account.status] || SYNC_TEXT.synced; return L(t[0], t[1]); }

/* ===== 99-boot.js ===== */
/* Démarrage : chargement des données, navigation, état d’enregistrement et de synchronisation. */
const NAV = [['accueil', 'home', 'Accueil', 'Home'], ['cv', 'cv', 'CV', 'CV'], ['lettre', 'mail', 'Lettre', 'Letter'], FEATURES.applications && ['candidatures', 'briefcase', 'Candidatures', 'Applications'], FEATURES.studio && ['studio', 'palette', 'Studio', 'Studio'], FEATURES.assistant && ['assistant', 'wand', 'Assistant', 'Assistant'], ['documents', 'folder', 'Documents', 'Documents'], ['compte', 'user', 'Compte', 'Account'], ['parametres', 'settings', 'Paramètres', 'Settings']].filter(Boolean);
/* [texte long, texte court pour les petits écrans] */
const SAVE_TEXT = { saving: [['Enregistrement…', 'Saving…'], ['Enregistrement…', 'Saving…']], saved: [['Enregistré sur cet appareil', 'Saved on this device'], ['Enregistré', 'Saved']], error: [['Non enregistré', 'Not saved'], ['Non enregistré', 'Not saved']], conflict: [['Modifié dans un autre onglet', 'Changed in another tab'], ['Autre onglet', 'Other tab']], unavailable: [['Stockage bloqué', 'Storage blocked'], ['Bloqué', 'Blocked']] };
const SYNC_CSS = { synced: 'saved', pending: 'saving', saving: 'saving', offline: 'saving', expired: 'error', conflict: 'error', error: 'error' };
const boot = {
  tabs() { return ['accueil', 'cv', 'lettre', FEATURES.applications ? 'candidatures' : 'compte']; },
  navLink([view, ic, fr, en]) { return h('a', { class: 'nav', href: '#/' + view, 'data-nav': view }, icon(ic), h('span', {}, L(fr, en))); },
  logoCount: 0,
  /* Chaque copie du logo reçoit ses propres identifiants de dégradés, sinon une copie masquée casse l’autre. */
  brand() { const n = ++boot.logoCount; const a = h('a', { class: 'brand', href: '#/accueil' }); a.innerHTML = window.INV_LOGO.replace(/id="(\w+)"/g, `id="lg${n}-$1"`).replace(/url\(#(\w+)\)/g, `url(#lg${n}-$1)`); a.append(h('span', {}, 'Innovate')); return a; },
  who() {
    const u = Account.user;
    if (!u) return h('a', { class: 'btn sm signin', href: '#/compte/connexion' }, L('Se connecter', 'Sign in'));
    const initials = str(u.name).split(/\s+/).slice(0, 2).map((w) => Array.from(w)[0] || '').join('').toUpperCase() || '?';
    return h('a', { class: 'who', href: '#/compte', title: u.name }, h('i', { 'aria-hidden': true }, initials), h('span', {}, h('b', { class: 'sr' }, L('Mon compte : ', 'My account: ')), u.name));
  },
  chrome() {
    const app = document.getElementById('app'); const main = document.getElementById('main') || h('main', { id: 'main', tabIndex: -1 });
    const embedded = new URLSearchParams(window.location.search).get('embed') === '1' && window.parent !== window;
    const save = (size) => h('button', { type: 'button', class: 'save', 'data-save': size, onclick: () => { if (Account.user) go('compte'); else if (Store.status !== 'saved' && Store.status !== 'saving') go('parametres'); } });
    const offline = () => h('p', { class: 'offline', 'data-offline': true, hidden: true }, L('Hors connexion. La lecture de PDF et la synchronisation reprendront avec le réseau.', 'Offline. PDF reading and sync will resume with the network.'));
    if (embedded) {
      document.body.classList.add('innovate-embedded');
      document.documentElement.dataset.theme = 'dark';
      replace(app, h('div', { class: 'content embedded-content' },
        h('div', { id: 'sticky' }, h('div', { id: 'banner' }), h('div', { id: 'syncbanner' })), main));
      boot.status(); boot.online();
      return;
    }
    document.body.classList.remove('innovate-embedded');
    const more = h('button', { type: 'button', class: 'nav', 'data-nav': 'plus', onclick: () => boot.more() }, icon('more'), h('span', {}, L('Plus', 'More')));
    const tabs = boot.tabs();
    replace(app,
      h('a', { class: 'skip', href: '#main', onclick: (e) => { e.preventDefault(); main.focus(); } }, L('Aller au contenu', 'Skip to content')),
      h('nav', { class: 'rail', 'aria-label': L('Navigation principale', 'Main navigation') }, boot.brand(), NAV.map(boot.navLink), h('div', { class: 'foot' }, offline(), boot.who(), save('long'))),
      h('div', { class: 'content' }, h('header', { class: 'topbar' }, boot.brand(), save('short'), boot.who()), h('div', { id: 'sticky' }, h('div', { id: 'banner' }), h('div', { id: 'syncbanner' })), main),
      h('nav', { class: 'tabbar', 'aria-label': L('Navigation', 'Navigation') }, NAV.filter((n) => tabs.includes(n[0])).map(boot.navLink), more));
    boot.status(); boot.online();
    if (main.dataset.view) document.querySelectorAll('[data-nav]').forEach((n) => { const on = n.dataset.nav === main.dataset.view || (n.dataset.nav === 'plus' && !tabs.includes(main.dataset.view)); n.classList.toggle('on', on); if (on) n.setAttribute('aria-current', 'page'); });
  },
  more() {
    modal(L('Autres rubriques', 'More pages'), (body, foot, close) => {
      append(body, h('div', { class: 'navlist' }, NAV.filter((n) => !boot.tabs().includes(n[0])).map((n) => { const a = boot.navLink(n); a.addEventListener('click', () => close()); a.classList.toggle('on', currentRoute().view === n[0]); return a; }), document.querySelector('[data-offline]:not([hidden])') && h('p', { class: 'offline' }, L('Hors connexion.', 'Offline.'))));
    });
  },
  status() {
    const s = Store.status; const account = Account.user && !['error', 'conflict', 'unavailable'].includes(s);
    document.querySelectorAll('[data-save]').forEach((el) => {
      const t = SAVE_TEXT[s] || SAVE_TEXT.saved; const pair = t[el.dataset.save === 'short' ? 1 : 0];
      el.dataset.state = account ? SYNC_CSS[Account.status] || 'saved' : s; el.textContent = account ? syncText() : L(pair[0], pair[1]);
    });
    document.querySelectorAll('[data-sync-text]').forEach((el) => { el.textContent = syncText(); });
    document.querySelectorAll('[data-sync-error]').forEach((el) => { el.textContent = Account.error; });
    boot.syncBanner();
    const banner = document.getElementById('banner'); if (!banner || banner.dataset.state === s) return;
    if (s === 'saving' && banner.dataset.state && banner.dataset.state !== 'saved') return;
    banner.dataset.state = s;
    if (s === 'conflict') replace(banner, h('div', { class: 'banner', role: 'alert' }, h('span', {}, L('Un autre onglet a enregistré des changements. Quelle version garder ?', 'Another tab saved changes. Which version should be kept?')), btn(L('Garder cet onglet', 'Keep this tab'), () => Store.flush(true), 'sm'), btn(L('Charger l’autre version', 'Load the other version'), () => { Store.reload(); applySettings(); boot.chrome(); render(); }, 'sm')));
    else if (s === 'error') replace(banner, h('div', { class: 'banner', role: 'alert' }, h('span', {}, L('Impossible d’enregistrer : l’espace du navigateur est plein ou bloqué. Ne fermez pas la page.', 'Cannot save: browser storage is full or blocked. Do not close the page.')), btn(L('Télécharger une sauvegarde', 'Download a backup'), exportBackup, 'sm', 'download'), btn(L('Réessayer', 'Retry'), () => { Store.dirty = true; Store.flush(); }, 'sm')));
    else if (s === 'unavailable') replace(banner, h('div', { class: 'banner', role: 'alert' }, h('span', {}, L('Ce navigateur bloque l’enregistrement (navigation privée ?). Vos saisies seront perdues à la fermeture : téléchargez vos documents.', 'This browser blocks saving (private browsing?). Your input will be lost on close: download your documents.'))));
    else replace(banner);
  },
  syncBanner() {
    const el = document.getElementById('syncbanner'); if (!el) return;
    const s = Account.user ? Account.status : ''; const key = [s, Account.error, IN.lang].join('|'); if (el.dataset.key === key) return; el.dataset.key = key;
    const show = (text, label, action) => replace(el, h('div', { class: 'banner', role: 'alert' }, h('span', {}, text), btn(label, action, 'sm')));
    if (s === 'expired') show(L('Votre session a expiré. Vos changements restent sur cet appareil jusqu’à la reconnexion.', 'Your session has expired. Your changes stay on this device until you sign in again.'), L('Se reconnecter', 'Sign in again'), () => go('compte', 'connexion'));
    else if (s === 'conflict') show(L('Votre travail existe en deux versions.', 'Your work exists in two versions.'), L('Choisir', 'Choose'), () => Account.sync());
    else if (s === 'error') show(Account.error || L('Synchronisation impossible pour le moment.', 'Cannot sync right now.'), L('Réessayer', 'Retry'), () => { Account.retry = 0; Account.sync(); });
    else replace(el);
  },
  online() { document.querySelectorAll('[data-offline]').forEach((el) => { el.hidden = navigator.onLine !== false; }); },
  welcome() {
    modal(L('Bienvenue dans Innovate', 'Welcome to Innovate'), (body, foot, close) => {
      append(body, [h('p', {}, L('Créez votre CV et votre lettre de motivation, puis téléchargez-les en PDF ou en Word.', 'Build your résumé and cover letter, then download them as PDF or Word.')),
        h('p', {}, L('Votre compte Innovate sauvegarde votre travail et le retrouve sur tous vos appareils. L’essai gratuit dure 7 jours, sans carte bancaire.', 'Your Innovate account backs up your work and opens it on all your devices. The free trial lasts 7 days, no card needed.')),
        segmented([['fr', 'Français'], ['en', 'English']], S().settings.lang, (v) => { S().settings.lang = v; Store.touch(); applySettings(); boot.chrome(); render(); close('lang'); }, 'Langue / Language')]);
      const start = btn(L('Commencer', 'Get started'), () => close('guest'), 'primary'); start.autofocus = true;
      append(foot, [btn(L('Se connecter ou s’inscrire', 'Sign in or sign up'), () => close('login')), start]);
    }).then((r) => {
      if (Account.user) return;
      if (r === 'lang') return boot.welcome();
      S().settings.welcomed = true; Store.touch();
      if (r === 'login') return go('compte', 'connexion');
      const old = V1.scan(); if (old.any) v1ImportModal(old);
    });
  },
  start() {
    Engine.init();
    for (const [view, flag] of [['candidatures', 'applications'], ['studio', 'studio'], ['assistant', 'assistant']]) if (!FEATURES[flag]) delete IN.views[view];
    Account.init();
    const loaded = Store.load();
    /* Copie locale du compte absente ou illisible : elle sera reprise depuis le serveur. */
    if (Account.user && loaded.fresh) Account.setMeta({ base: 0, dirty: false });
    applySettings(); boot.chrome();
    Store.listeners.add(boot.status);
    const closeDialogs = () => document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    window.addEventListener('hashchange', () => { closeDialogs(); render(); });
    window.addEventListener('storage', (e) => {
      if (e.key === SESSION_KEY) {
        const s = lsGet(SESSION_KEY);
        /* Connexion ou déconnexion dans un autre onglet : celui-ci repart du bon espace, sans rien écrire. */
        if ((s ? s.id : 0) !== (Account.user ? Account.user.id : 0)) { Account.frozen = true; Store.dirty = false; location.reload(); }
        return;
      }
      if (e.key !== Store.key || e.newValue == null) return;
      if (Store.dirty) { Store.conflict = true; Store.setStatus('conflict'); return; }
      closeDialogs(); Store.reload(); applySettings(); boot.chrome(); render(true);
    });
    const save = () => { if (Store.dirty && !Store.conflict) Store.flush(); };
    const resume = () => { if (Account.user && !['expired', 'conflict'].includes(Account.status)) Account.sync(); };
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); else resume(); });
    window.addEventListener('beforeunload', (e) => { save(); if (Store.dirty && !Account.frozen) { e.preventDefault(); e.returnValue = ''; } });
    window.addEventListener('online', () => { boot.online(); Account.retry = 0; if (Account.available !== true) Account.start(); else resume(); });
    window.addEventListener('offline', () => { boot.online(); if (Account.user && Account.status === 'pending') Account.setState('offline'); });
    /* Les changements faits sur un autre appareil arrivent tout seuls. */
    setInterval(() => { if (document.visibilityState === 'visible' && Account.status === 'synced') resume(); }, 60000);
    if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', () => { applySettings(); render(true); });
    /* Entrée passe au champ suivant dans les formulaires. */
    document.addEventListener('keydown', (e) => {
      const t = e.target; if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || t.tagName !== 'INPUT' || ['checkbox', 'file', 'color', 'search'].includes(t.type)) return;
      const scope = t.closest('.grid'); if (!scope) return;
      const all = [...(t.closest('.col-form, .modal-body') || scope).querySelectorAll('input:not([type=file]):not([type=checkbox]),select,textarea')].filter((x) => !x.disabled && x.offsetParent);
      const next = all[all.indexOf(t) + 1]; if (next) { e.preventDefault(); next.focus(); }
    });
    render();
    if (loaded.corrupted) modal(L('Données illisibles', 'Unreadable data'), (body, foot, close) => {
      append(body, h('p', {}, L('Les données enregistrées n’ont pas pu être lues. Elles ont été mises de côté, sans être effacées. Téléchargez-les pour les faire récupérer, ou restaurez une sauvegarde.', 'Saved data could not be read. It was set aside, not deleted. Download it for recovery, or restore a backup.')));
      append(foot, [btn(L('Télécharger la copie', 'Download the copy'), () => download(new Blob([localStorage.getItem(loaded.corrupted) || ''], { type: 'application/json' }), 'Innovate_donnees_illisibles.json'), '', 'download'), btn(L('Aller aux paramètres', 'Open settings'), () => { close(); go('parametres'); }, 'primary')]);
    });
    else if (!Account.user && !S().settings.welcomed && currentRoute().view !== 'compte' && !document.body.classList.contains('innovate-embedded')) boot.welcome();
    if (/^https?:$/.test(location.protocol)) {
      document.head.append(h('link', { rel: 'manifest', href: 'manifest.webmanifest' }));
      if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    Account.start();
  }
};

/* L'atelier ne s'ouvre plus seul : une seule présentation, celle des pages « Mon CV » et « Mes lettres ». */
const standalone = !(new URLSearchParams(window.location.search).get('embed') === '1' && window.parent !== window);
if (standalone && /^https?:$/.test(location.protocol)) {
  const v = (location.hash || '').split('/')[1] || 'cv';
  const to = { lettre: 'app/lettres.php', compte: 'connexion.php', parametres: 'app/cv.php', accueil: 'app/cv.php', cv: 'app/cv.php' }[v] || 'app/cv.php?view=' + encodeURIComponent(v);
  location.replace(to);
} else boot.start();
if (new URLSearchParams(window.location.search).get('embed') === '1' && window.parent !== window) {
  const sendEditorHeight = () => {
    const main = document.getElementById('main');
    const height = Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, main ? main.scrollHeight : 0) + 28);
    window.parent.postMessage({ type: 'innovate:editor-height', height }, window.location.origin);
  };
  const scheduleHeight = () => window.requestAnimationFrame(sendEditorHeight);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(scheduleHeight);
    ro.observe(document.documentElement);
    if (document.body) ro.observe(document.body);
  }
  if (window.MutationObserver && document.body) {
    const mo = new MutationObserver(scheduleHeight);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true });
  }
  window.addEventListener('load', sendEditorHeight);
  window.addEventListener('resize', scheduleHeight);
  scheduleHeight();
  window.setTimeout(sendEditorHeight, 500);
  window.setTimeout(sendEditorHeight, 1500);
}
