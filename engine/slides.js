/* Ayming Slides - Unified JS */

// Palette centralisee (increment A des jetons de marque). Portee module,
// visible de toutes les IIFE soeurs qui suivent dans ce fichier puisqu'elle
// est declaree avant elles au premier niveau du script (jamais dans une IIFE).
// Miroir partiel des jetons CSS de slides.css : voir DESIGN.md (repo ayming)
// pour la table de correspondance complete.
var AY_TOKENS = {
  'blue-primary': '#00AEEF', // bleu de marque, identique au jeton CSS --blue-primary
  'gradient-blue-start': '#00AEEF', // arret gauche du degrade de marque
  'gradient-green-end': '#00B08B', // arret droit du degrade de marque
  'blue-dark': '#004A76', // marine profond, identique au jeton CSS --blue-dark
  'bg-white': '#ffffff', // blanc de surface, identique au jeton CSS --bg-white
  'tint-white': '#fff', // blanc court, identique au jeton CSS --tint-white
  'tint-amber': '#fbbf24', // ambre, identique au jeton CSS --tint-amber
  'collecte-color': '#e8930c', // orange Collecte (aucune variable CSS ne la porte)
  'acciline-color': '#e63946', // rouge Acciline+ (aucune variable CSS ne la porte)
  'ui-ink': '#13324d', // texte principal du panneau et de la fenetre de notes
  'ui-navy': '#003d79', // bandeaux et liens forts (toast, en-tete, dlbtn)
  'ui-navy-title': '#0e2438', // titre de boite de dialogue
  'ui-slate': '#5b7085', // sous-titre et texte secondaire
  'ui-slate-dark': '#34495c', // texte secondaire fonce
  'ui-slate-body': '#3d5568', // texte de description du guide driver.js
  'ui-slate-label': '#56697a', // libelle de champ
  'ui-slate-hint': '#7c8ea0', // texte d'indice, discret
  'ui-slate-sub': '#6b8296', // sous-texte d'autocompletion
  'ui-slate-disabled': '#8fa2b3', // texte desactive
  'ui-slate-muted': '#93a6b6', // bouton fermer du guide
  'ui-slate-hover': '#4b6579', // texte au survol du bouton precedent du guide
  'ui-slate-await': '#7b8fa1', // texte du bouton en attente d'un geste
  'ui-blue-active': '#0a6f9c', // lien actif, barre de version
  'ui-blue-hover': '#0d96cb', // survol du bouton bleu principal
  'ui-red': '#c0392b', // suppression, alerte
  'ui-red-border': '#e8c4be', // bordure du bouton reinitialiser
  'ui-red-accent': '#e8443a', // pointe du pointeur laser
  'ui-navy-tool': '#22384c', // corps du feutre et du pointeur dessines
  'ui-black': '#000', // fond du canvas d'annotation
  'ui-highlighter': '#ff9500', // feutre surligneur
  'ui-highlight-mark': '#ffd08a', // surlignage de texte dans le guide
  'ui-navy-mark': '#2b3f52', // texte surligne dans le guide
  'ui-border': '#cfd9e3', // bordure de champ
  'ui-border-soft': '#dfe7ee', // bordure de bouton d'onglet
  'ui-border-soft-2': '#c9d6e2', // bordure du feutre dessine
  'ui-log-bg': '#0e1b2a', // fond du journal d'evenements
  'ui-log-text': '#cfe8ff', // texte du journal d'evenements
  'ui-mist-1': '#eef3f8', // fond clair de bouton, separateur
  'ui-mist-2': '#e3ebf2', // survol du bouton annuler
  'ui-mist-3': '#eef1f5', // separateur horizontal
  'ui-mist-4': '#eaf6fd', // survol d'item d'autocompletion
  'ui-mist-5': '#f2f6fa', // survol de bouton rond ou de ligne
  'ui-mist-6': '#f6f9fc', // survol d'accordeon
  'ui-mist-7': '#eaf7fd', // bandeau de version active
  'ui-mist-8': '#fafcfe', // fond de pied de panneau
  'ui-mist-9': '#e6edf4', // bordure desactivee de bouton
  'ui-mist-10': '#e6eef5', // filet du remerciement final du guide
  'ui-mist-11': '#e9eff5', // separateur de la barre d'outils
  'ui-mist-12': '#e4ecf4', // survol de bouton rond de la barre d'outils
  'ui-mist-13': '#eef7fc', // fond de l'illustration d'accueil du guide
  'ui-mist-14': '#e9f7f2', // fond de l'illustration d'accueil du guide, second arret
  'ui-mist-15': '#fbfdff', // corps du feutre dessine
  'ui-mist-16': '#d6ecf7', // bordure sous la barre de version
  'ui-mist-17': '#e2ebf3', // survol du bouton precedent du guide
  'ui-note-yellow': '#ffd968', // pense-bete, corps jaune
  'ui-note-yellow-soft': '#fff6d5', // fond de l'onglet pense-bete actif
  'ui-note-yellow-border': '#e8c66a', // bordure de l'onglet pense-bete actif
  'ui-note-yellow-text': '#7a5c0c', // texte de l'onglet pense-bete actif
  'ui-note-yellow-text-dark': '#4a3a10', // texte du pense-bete jaune
  'ui-note-yellow-meta': '#a17c17', // meta du pense-bete jaune
  'ui-note-yellow-cap': '#f0b429', // capuchon du pense-bete
  'ui-note-yellow-body': '#e8a91f', // corps de l'icone pense-bete
  'ui-note-yellow-line': '#b98514', // lignes du pense-bete
  'ui-note-blue-soft': '#e8f4fd', // fond de l'onglet pense-bete general actif
  'ui-note-blue-border': '#a8d5f0', // bordure de l'onglet pense-bete general actif
  'ui-note-blue-text': '#0d6f9e', // texte de l'onglet pense-bete general actif
  'ui-note-blue-text-dark': '#123c52', // texte du pense-bete general
  'ui-note-dot-gen': '#5cb8e8', // pastille du pense-bete general
  'ui-note-delete': '#6b5a2a', // icone de suppression du pense-bete
  'deco-purple': '#8b5cf6', // confettis
  'deco-teal': '#7fdcc4', // confettis
};

// Échappement HTML et format du lien ?pm=, partagés par tous les blocs du moteur :
// une seule définition, que la slide Partenaires, l'éditeur, le partage et le
// changement de langue appellent.
function ayEsc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function ayPmEncode(st) { return btoa(unescape(encodeURIComponent(JSON.stringify(st)))); }
function ayPmDecode(s) { return JSON.parse(decodeURIComponent(escape(atob(s)))); }

// Table de chaines de la chrome du moteur (bandeau de confidentialite, rappels
// clavier, et toute autre chaine de chrome a venir). Portee module comme
// AY_TOKENS : visible de toutes les IIFE soeurs. fr est la langue par defaut.
var AY_STRINGS = {
  fr: {
    confidential: 'CONFIDENTIEL · Document propriété exclusive d’Ayming',
    kbdNav: 'Naviguer',
    kbdPrev: 'Slide précédente (←)',
    kbdNext: 'Slide suivante (→ ou espace)',
    kbdFs: 'Plein écran (F)',
    kbdTools: 'Outils (T)',
    kbdShare: 'Partager (P)',
    kbdDownload: 'Télécharger (P)',
    popLink: 'Envoyer le lien',
    popLinkSub: 'Vous voyez ce que le client a lu',
    popPdf: 'Télécharger en PDF',
    popPptx: 'Télécharger en PowerPoint',
    shareTitle: 'Partager ce deck',
    shareSub: 'Indiquez l’entreprise destinataire pour suivre la consultation. N’entrez jamais le nom d’une personne.',
    shareCompany: 'Nom de l’entreprise',
    shareGo: 'Copier le lien',
    shareDone: 'Lien copié.',
    shareDoneFor: 'Lien pour « {n} » copié.',
    shareFail: 'Copie impossible, autorisez le presse-papiers dans le navigateur.',
    pmLinkBroken: 'Ce lien personnalisé est incomplet, le deck s’affiche tel que publié. Demandez le lien complet à votre interlocuteur Ayming.',
    langSwitch: 'Langue du document',
    pmPdfTitle: 'Préparation de votre PDF',
    pmPptxTitle: 'Préparation de votre PowerPoint',
    pmSlideOf: 'Slide {n} sur {t}',
    pmPdfDone: 'PDF téléchargé',
    pmPptxDone: 'PowerPoint téléchargé',
    pmError: 'L’export n’a pas abouti, réessayez dans un instant.',
    pmPickTitle: 'Choisissez les slides à inclure',
    pmPickAll: 'Tout sélectionner',
    pmPickNone: 'Tout désélectionner',
    pmPickCancel: 'Annuler',
    pmPickGo: 'Exporter {n} {s} en {f}',
    pmPickOne: 'slide',
    pmPickMany: 'slides',
    pmPickPrep: 'Préparation des aperçus, {n} sur {t}',
    pmPickFail: 'Aperçu indisponible',
    pmQuips: [
      'On chauffe l’appareil photo', 'On aligne les logos, ils ne tiennent pas en place',
      'On redresse les drapeaux', 'On vérifie chaque accent, même les plus timides',
      'On recompte les coches, deux fois', 'On demande aux graphiques de sourire',
      'On range les marges', 'Dernière retouche',
    ],
  },
  es: {
    confidential: 'CONFIDENCIAL · Documento propiedad exclusiva de Ayming',
    kbdNav: 'Navegar',
    kbdPrev: 'Diapositiva anterior (←)',
    kbdNext: 'Diapositiva siguiente (→ o espacio)',
    kbdFs: 'Pantalla completa (F)',
    kbdTools: 'Herramientas (T)',
    kbdShare: 'Compartir (P)',
    kbdDownload: 'Descargar (P)',
    popLink: 'Enviar el enlace',
    popLinkSub: 'Verá lo que ha leído el cliente',
    popPdf: 'Descargar en PDF',
    popPptx: 'Descargar en PowerPoint',
    shareTitle: 'Compartir esta presentación',
    shareSub: 'Indique la empresa destinataria para hacer el seguimiento de la lectura. No introduzca nunca el nombre de una persona.',
    shareCompany: 'Nombre de la empresa',
    shareGo: 'Copiar el enlace',
    shareDone: 'Enlace copiado.',
    shareDoneFor: 'Enlace para «{n}» copiado.',
    shareFail: 'No se ha podido copiar, autorice el portapapeles en el navegador.',
    pmLinkBroken: 'Este enlace personalizado está incompleto, la presentación se muestra tal como se publicó. Pida el enlace completo a su contacto en Ayming.',
    langSwitch: 'Idioma del documento',
    pmPdfTitle: 'Preparando su PDF',
    pmPptxTitle: 'Preparando su PowerPoint',
    pmSlideOf: 'Diapositiva {n} de {t}',
    pmPdfDone: 'PDF descargado',
    pmPptxDone: 'PowerPoint descargado',
    pmError: 'La exportación no se ha completado, inténtelo de nuevo en un momento.',
    pmPickTitle: 'Elija las diapositivas que incluir',
    pmPickAll: 'Seleccionar todo',
    pmPickNone: 'Deseleccionar todo',
    pmPickCancel: 'Cancelar',
    pmPickGo: 'Exportar {n} {s} en {f}',
    pmPickOne: 'diapositiva',
    pmPickMany: 'diapositivas',
    pmPickPrep: 'Preparando las vistas previas, {n} de {t}',
    pmPickFail: 'Vista previa no disponible',
    pmQuips: [
      'Calentando la cámara', 'Alineando los logos, no se están quietos',
      'Enderezando las banderas', 'Revisando cada tilde, incluso las más tímidas',
      'Contando las marcas, dos veces', 'Pidiendo a los gráficos que sonrían',
      'Ordenando los márgenes', 'Último retoque',
    ],
  },
  en: {
    confidential: 'CONFIDENTIAL · Document the exclusive property of Ayming',
    kbdNav: 'Navigate',
    kbdPrev: 'Previous slide (←)',
    kbdNext: 'Next slide (→ or space)',
    kbdFs: 'Full screen (F)',
    kbdTools: 'Tools (T)',
    kbdShare: 'Share (P)',
    kbdDownload: 'Download (P)',
    popLink: 'Send the link',
    popLinkSub: 'You see what the client has read',
    popPdf: 'Download as PDF',
    popPptx: 'Download as PowerPoint',
    shareTitle: 'Share this deck',
    shareSub: 'Enter the recipient company to follow how the deck is read. Never enter a person’s name.',
    shareCompany: 'Company name',
    shareGo: 'Copy the link',
    shareDone: 'Link copied.',
    shareDoneFor: 'Link for “{n}” copied.',
    shareFail: 'Copy failed, allow clipboard access in the browser.',
    pmLinkBroken: 'This personalised link is incomplete, so the deck is shown as published. Ask your Ayming contact for the full link.',
    langSwitch: 'Document language',
    pmPdfTitle: 'Preparing your PDF',
    pmPptxTitle: 'Preparing your PowerPoint',
    pmSlideOf: 'Slide {n} of {t}',
    pmPdfDone: 'PDF downloaded',
    pmPptxDone: 'PowerPoint downloaded',
    pmError: 'The export didn’t finish, please try again in a moment.',
    pmPickTitle: 'Choose the slides to include',
    pmPickAll: 'Select all',
    pmPickNone: 'Deselect all',
    pmPickCancel: 'Cancel',
    pmPickGo: 'Export {n} {s} as {f}',
    pmPickOne: 'slide',
    pmPickMany: 'slides',
    pmPickPrep: 'Preparing previews, {n} of {t}',
    pmPickFail: 'Preview unavailable',
    pmQuips: [
      'Warming up the camera', 'Lining up the logos, they never stand still',
      'Straightening the flags', 'Checking every accent, even the shy ones',
      'Counting the ticks, twice', 'Asking the charts to smile',
      'Tidying up the margins', 'One last touch',
    ],
  },
};

// Langue du deck lue sur <html lang>, normalisee sur les deux premieres
// lettres, repli fr si absente ou inconnue de AY_STRINGS.
function ayLang() {
  var raw = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
  return AY_STRINGS[raw] ? raw : 'fr';
}

// Vrai sur un lien « ?pm= », celui que le commercial envoie : le lecteur est le client.
function ayClientLink() { return /[?&]pm=/.test(location.search); }

// Acces a une chaine de chrome dans la langue du deck courant.
function ayT(key) {
  return AY_STRINGS[ayLang()][key];
}


// Un export (voir pmCapture) rejoue tout le deck dans un iframe hors ecran a
// 1280x720 pour obtenir une geometrie fixe. Ce clone reinitialise TOUT le
// moteur, y compris ce bloc Umami plus bas : sans ce marqueur, chaque export
// enverrait une session fantome (page vue humaine, evenements deck_*) au
// tableau de bord reel. Lu via window.frameElement, seul moyen pour un
// document dans un iframe de savoir depuis SON PROPRE contexte global si
// c'est bien l'element que pmCapture a cree et marque.
var PM_OFFSCREEN = (function () {
  try { return !!(window.frameElement && window.frameElement.hasAttribute('data-pm-offscreen')); }
  catch (e) { return false; }
})();
// Signal public « capture en cours » pour les scripts propres a un deck (un
// compteur en requestAnimationFrame, par exemple) : le moteur fige les
// animations CSS lui-meme, mais pas un script qu'il ne connait pas. Un tel
// script lit window.__ayCapture au moment de jouer et affiche alors
// directement son etat final. deck_capture.py pose le meme drapeau.
if (PM_OFFSCREEN) window.__ayCapture = true;
// La copie hors ecran partage le stockage de la vraie page, mais son adresse n'a pas
// le parametre pm= : elle se croirait rep et ecrirait ay-role=rep chez un client qui
// exporte depuis un lien partage. Toute ecriture est neutralisee, dans son seul
// royaume JS, la vraie page garde son propre Storage.prototype.
if (PM_OFFSCREEN) {
  try { Storage.prototype.setItem = Storage.prototype.removeItem = Storage.prototype.clear = function () {}; } catch (e) { }
}

// ===== Umami analytics (self-hosted on Vercel, privacy-friendly) =====
// Injected once here so every deck that loads the shared engine is tracked with
// zero per-deck markup. Pageviews are automatic; the deck's own custom events
// (slide views, PDF downloads, link clicks, ...) are bridged into Umami from the
// internal track() helper further down.
(function injectUmami() {
  try {
    if (PM_OFFSCREEN) return; // pas de session fantome pour une capture d'export
    if (window.__umamiInjected) return; window.__umamiInjected = true;
    // Allow-list: only the client-facing offer decks are tracked. Internal /
    // personal decks (marketing dashboards, lead prioritization, abo-dat, the
    // hub homepage, ...) also load this shared engine but are excluded. Add a
    // slug here when a new CLIENT deck goes live.
    // TRACKED-START (généré par sync_tracked.py)
    var TRACKED = [
      'accidents-tiers', 'accompagnement-controle-urssaf',
      'aides-apprentissage', 'air-liquide-cotizaciones',
      'alstom-defensa-propuesta', 'alstom-tratamiento-datos',
      'charges-sociales-europe', 'charges-sociales-spain',
      'charges-sociales-zendsn', 'charges-sociales-zendsn-court',
      'collecte-et-traitement-des-arrets', 'cotisations-atmp',
      'cotizacion-at-ep', 'declarer-un-accident-du-travail', 'duerp',
      'ecosystem-digital', 'en-contribution-rate-review',
      'es-cotizaciones-sociales', 'es-revision-tipo-cotizacion',
      'gestion-des-atmp', 'ij-activite-non-autorisee',
      'magic-hotel-cotizaciones', 'maitrise-des-charges-sociales',
      'maitrise-des-ijss', 'offre-essentiel', 'pilotage-arrets-longue-duree',
      'questionnaires-de-maladie-professionnelle',
      'rattrapage-visites-medicales', 'recuperer-ij', 'remboursements-ijss',
      'veille-net-entreprises', 'visites-medicales'
    ];
    // TRACKED-END
    var slug = (location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
    if (TRACKED.indexOf(slug) < 0) return; // not a client deck -> no analytics
    // Audience role, computed here so it rides as a native Umami TAG on every hit
    // (including the gated pageview) -> filterable dashboard-wide via Filter > Tag.
    var role = (function () {
      try {
        var stored = localStorage.getItem('ay-role');
        if (stored === 'rep' || stored === 'client') return stored;
        var r = /[?&]pm=/.test(location.search) ? 'client' : 'rep';
        localStorage.setItem('ay-role', r); return r;
      } catch (e) { return 'rep'; }
    })();
    window.__AY_ROLE = role;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://umami-analytics-three-fawn.vercel.app/script.js';
    s.setAttribute('data-website-id', 'b3424f11-6037-4c00-a72e-97dfdd6377a5');
    s.setAttribute('data-tag', role);
    // La slide courante est dans le « # » de l'adresse : sans cela, un deck ouvert
    // sur « #11 » compterait comme une autre page.
    s.setAttribute('data-exclude-hash', 'true');
    // Don't auto-send the pageview on load: gate it behind a human signal so
    // link-scanners (email/chat security bots that fetch the URL and leave in
    // <1s, from Dublin/Amsterdam datacenters) never create a session.
    s.setAttribute('data-auto-track', 'false');
    (document.head || document.documentElement).appendChild(s);
    // Fire ONE manual pageview on the first sign of a real human: an interaction
    // (key/pointer/wheel/touch) or ~4s of visible presence. A scanner does
    // neither. Custom events (slide_time, link_click, ...) also only fire on
    // interaction, so a scanner that fetches and leaves stays entirely untracked.
    var _pv = false, _sig = ['keydown', 'pointerdown', 'wheel', 'touchstart'];
    function _firePv() {
      if (_pv) return; _pv = true;
      _sig.forEach(function (ev) { window.removeEventListener(ev, _firePv, true); });
      // Umami bloqué (bloqueur de pub, réseau) : on cesse d'attendre après 15 s.
      (function go(n) {
        if (window.umami && window.umami.track) { try { window.umami.track(); } catch (e) {} }
        else if (n < 75) setTimeout(function () { go(n + 1); }, 200);
      })(0);
    }
    _sig.forEach(function (ev) { window.addEventListener(ev, _firePv, true); });
    var _dw = 0, _iv = setInterval(function () {
      if (document.visibilityState === 'visible') _dw += 500;
      if (_pv || _dw >= 4000) { clearInterval(_iv); _firePv(); }
    }, 500);
  } catch (e) { /* never let analytics break the deck */ }
})();

/* ============================================================================
   Shared "Clients par secteur" slide — single source for every deck.
   A deck opts in with: <section class="slide" data-chapter="clients" data-shared="clients"></section>
   Edit CLIENTS_SLIDE below once here and all decks update. Guarded: never breaks decks.
   ========================================================================== */
const CLIENTS_SLIDE = {
  title: 'Plus de 2 500 clients nous font confiance',
  base: 'https://ayming-france.github.io/assets/imagery/clients/',
  // "file.ext" or "file.ext|cssClass" (lg-trim wide wordmarks, lg-boost compact emblems, lg-xl detailed)
  sectors: [
    ['Agroalimentaire', ['bonduelle.svg|lg-boost', 'andros.png', 'unilever.svg', 'lindt.svg', 'haribo.svg', 'arterris.svg', 'cooperl.png', 'terrena.png|lg-boost']],
    ['Distribution & Commerce', ['intermarche.svg', 'systeme-u.svg', 'leclerc.svg', 'casino.svg', 'sodexo.svg|lg-trim', 'accor.svg|lg-trim', 'loreal.svg|lg-trim', 'lvmh.svg|lg-trim', 'ikea.svg']],
    ['Industrie', ['airbus.svg', 'safran.svg', 'seb.svg|lg-boost', 'engie.svg', 'edf.svg', 'legrand.svg', 'nexans.svg', 'arcelormittal.svg', 'knauf.svg', 'mersen.svg', 'hermes.svg']],
    ['BTP & Construction', ['vinci.svg', 'cegelec.png', 'bouygues.svg', 'eiffage.svg', 'fayat.png', 'nge.svg', 'spie-batignolles.svg', 'otis.svg|lg-trim']],
    ['Transport & Logistique', ['transdev.svg', 'sncf.svg', 'cmacgm.svg', 'jacky-perrenot.png', 'gls.svg', 'airfrance-klm.svg|lg-trim']],
    ['Santé & Pharma', ['pierre-fabre.png', 'vivalto.png|lg-boost', 'baxter.svg|lg-trim', 'virbac.svg', 'delpharm.png', 'gsk.png', 'elsan.png']],
    ['Services & Finance', ['veolia.svg', 'suez.svg', 'credit-agricole.svg', 'credit-mutuel.svg', 'cdc.svg', 'laposte.svg', 'nicollin.png']],
    ['Technologies & Médias', ['thales.svg|lg-trim', 'orange.svg', 'solocal.svg', 'sqli.png']],
    ['Public & ESS', ['omnes.svg', 'upjv.png|lg-boost', 'oppbtp.png|lg-boost', 'aftral.svg', 'min-culture.png|lg-xl']]
  ]
};
(function renderSharedClients() {
  try {
    var ph = document.querySelector('section[data-shared="clients"]');
    if (!ph || ph.getAttribute('data-rendered')) return;
    var cards = CLIENTS_SLIDE.sectors.map(function (s) {
      var imgs = s[1].map(function (l) {
        var p = l.split('|'), file = p[0], cls = p[1] ? ' class="' + p[1] + '"' : '';
        return '<img src="' + CLIENTS_SLIDE.base + file + '" alt="' + file.replace(/\.[^.]+$/, '') + '"' + cls + '>';
      }).join('');
      return '<div class="client-sector"><h4>' + s[0] + '</h4><div class="client-logos">' + imgs + '</div></div>';
    }).join('');
    ph.innerHTML =
      '<div class="slide-inner"><h1 class="slide-title">' + CLIENTS_SLIDE.title + '</h1>' +
      '<div class="clients-grid">' + cards + '</div></div>' +
      '<div class="company-logo"><img src="https://ayming-france.github.io/assets/logos/ayming-logo.png" alt="Ayming"></div>';
    ph.setAttribute('data-rendered', '1');
  } catch (e) { if (window.console) console.warn('shared clients slide render failed', e); }
})();

/* ============================================================================
   Slide Partenaires, reservee aux decks d'offre du hub. Le signal est la slide
   Clients partagee (section[data-shared="clients"]) : les 17 offres du hub la
   portent, aucun autre deck (rapports marketing, decks etrangers, abo-dat,
   Ecosystem Digital). Verifie sur les decks en ligne le 2026-09-16. Le moteur
   ajoute la section lui-meme, JUSTE APRES la slide Clients (demande du
   2026-09-30). Les numeros « data-slide » de la nav sont ecrits a la main dans
   chaque deck : ceux qui pointent au-dela de Clients sont decales d'un cran ici,
   avant que la navigation ne lise les index plus bas dans ce fichier.
   Un partenaire peut appartenir a plusieurs marches : « m » est une liste, et
   le filtre teste l'appartenance, jamais l'egalite.
   Un logo absent n'enleve pas le partenaire, il s'affiche sous son nom.
   ========================================================================== */
const PARTNERS_SLIDE = {
  title: 'Nos partenaires',
  base: 'https://ayming-france.github.io/assets/imagery/partenaires/',
  filters: [['tous', 'Tous'], ['PRIVE', 'Privé'], ['PUBLIC', 'Public'], ['ESS', 'ESS'], ['DROM', 'DROM'], ['TRANSVERSE', 'Transverse']],
  items: [
    { n: 'UNA', s: 'una', f: 'una.png', m: ['ESS'] },
    { n: 'FHP Val de Loire - Océan', s: 'fhp-val-de-loire-ocean', f: 'fhp-val-de-loire-ocean.jpg', m: ['PRIVE'] },
    { n: 'UDE MEDEF Guadeloupe', s: 'ude-medef-guadeloupe', f: 'ude-medef-guadeloupe.svg', c: 'lg-wide', m: ['PRIVE', 'DROM'] },
    { n: 'NUMEUM', s: 'numeum', f: 'numeum.svg', c: 'lg-sq', m: ['PRIVE'] },
    { n: 'LCL', s: 'lcl', f: 'lcl.svg', c: 'lg-sq', m: ['TRANSVERSE'] },
    { n: 'DFCG', s: 'dfcg', f: 'dfcg.svg', c: 'lg-sq', m: ['TRANSVERSE'] },
    { n: 'JobPublic', s: 'jobpublic', f: 'jobpublic.png', c: 'lg-wide', m: ['PUBLIC'] },
    { n: 'FRBTP Guyane', s: 'frbtp-guyane', f: 'frbtp-guyane.png', c: 'lg-wide', m: ['PRIVE', 'DROM'] },
    { n: 'FRBTP Martinique', s: 'frbtp-martinique', f: 'frbtp-martinique.png', c: 'lg-sq', m: ['PRIVE', 'DROM'] },
    { n: 'AMF Assurances', s: 'amf-assurances', f: 'amf-assurances.png', m: ['PUBLIC'] },
    { n: 'CNA', s: 'cna', f: 'cna.png', m: ['TRANSVERSE'] },
    { n: 'Octime', s: 'octime', f: 'octime.png', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: 'Primexis', s: 'primexis', f: 'primexis.svg', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: 'Mercer | ConvictionsRH', s: 'mercer-convictionsrh', f: 'mercer-convictionsrh.png', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: 'Groupe JLO', s: 'groupe-jlo', f: 'groupe-jlo.png', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: 'Eleas', s: 'eleas', f: 'eleas.png', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: 'MEDEF Guyane', s: 'medef-guyane', f: 'medef-guyane.png', m: ['PRIVE', 'DROM'] },
    { n: 'UNCCAS', s: 'unccas', f: 'unccas.svg', m: ['PUBLIC'] },
    { n: 'Nexem', s: 'nexem', f: 'nexem.svg', c: 'lg-wide', m: ['ESS'] },
    { n: 'RESAH', s: 'resah', f: 'resah.png', c: 'lg-wide', m: ['PUBLIC', 'ESS'] },
    { n: 'KPMG', s: 'kpmg', f: 'kpmg.svg', m: ['PUBLIC'] },
    { n: 'AREA Centre-Val de Loire', s: 'area-centre-val-de-loire', f: 'area-centre-val-de-loire.png', c: 'lg-wide', m: ['PRIVE'] },
    { n: 'UPE 13', s: 'upe13', f: 'upe13.png', m: ['PRIVE'] },
    { n: 'MEOGROUP', s: 'meogroup', f: 'meogroup.svg', c: 'lg-wide', m: ['TRANSVERSE'] },
    { n: "ACCD'OM", s: 'accdom', f: 'accdom.png', c: 'lg-sq', m: ['PUBLIC', 'DROM'] }
  ]
};
// Un partenaire sans logo ne demande AUCUNE image : la premiere version
// essayait quatre extensions par slug, ce qui envoyait trente-six 404 par deck
// et faisait echouer le harnais de regression sur les dix-neuf. Le fichier reel
// est nomme ici quand il existe. En ajouter un plus tard, c'est deposer le
// fichier et ajouter son nom sur cette ligne.
(function renderPartnersSlide() {
  try {
    // Opt-out par deck : un deck localise ou propre a un client pose
    // <body data-no-partners> et la slide Partenaires n'est pas injectee.
    // Les partenaires listes ici sont francais et n'ont pas leur place, par
    // exemple, sur un deck espagnol.
    if (document.body && document.body.hasAttribute('data-no-partners')) return;
    // Hors deck d'offre, pas de partenaires (un rapport mensuel les recevait).
    var clients = document.querySelector('section[data-shared="clients"]');
    if (!clients || !clients.parentNode) return;
    if (document.querySelector('section[data-shared="partenaires"]')) return;
    var clientsIdx = Array.prototype.indexOf.call(document.querySelectorAll('.slide'), clients);


    var pills = PARTNERS_SLIDE.filters.map(function (f, i) {
      return '<button type="button" class="pfilter' + (i === 0 ? ' on' : '') +
        '" data-m="' + f[0] + '">' + ayEsc(f[1]) + '</button>';
    }).join('');

    var tiles = PARTNERS_SLIDE.items.map(function (it) {
      // Chargement differe : la slide arrive tard dans le deck et n'est souvent
      // jamais atteinte. Sans cela, vingt-quatre images partent a l'ouverture de
      // n'importe quel deck et retardent la fin du chargement pour tout le monde.
      // Le nom sert de repli visible : un logo introuvable laisse une tuile
      // lisible au lieu d'un cadre vide.
      var img = it.f
        ? '<img src="' + PARTNERS_SLIDE.base + it.f + '" alt="' + ayEsc(it.n) + '"' +
          (it.c ? ' class="' + it.c + '"' : '') + ' loading="lazy" decoding="async"' +
          ' onerror="var p=this.parentNode;this.remove();if(p)p.classList.add(\'no-logo\')">'
        : '';
      return '<div class="partner-tile' + (it.f ? '' : ' no-logo') + '" data-m="' + it.m.join(' ') +
        '" title="' + ayEsc(it.n) + '">' + img +
        '<span class="partner-name">' + ayEsc(it.n) + '</span></div>';
    }).join('');

    var sec = document.createElement('section');
    sec.className = 'slide';
    sec.setAttribute('data-chapter', 'partenaires');
    sec.setAttribute('data-shared', 'partenaires');
    sec.innerHTML =
      '<div class="slide-inner"><h1 class="slide-title">' + ayEsc(PARTNERS_SLIDE.title) + '</h1>' +
      '<div class="partners-filters">' + pills + '</div>' +
      '<div class="partners-count"></div>' +
      '<div class="partners-grid">' + tiles + '</div></div>' +
      '<div class="company-logo"><img src="https://ayming-france.github.io/assets/logos/ayming-logo.png" alt="Ayming"></div>';
    clients.parentNode.insertBefore(sec, clients.nextSibling);
    document.querySelectorAll('.nav-item[data-slide]').forEach(function (n) {
      var v = parseInt(n.getAttribute('data-slide'), 10);
      if (!isNaN(v) && v > clientsIdx) n.setAttribute('data-slide', String(v + 1));
    });

    var grid = sec.querySelector('.partners-grid');
    var count = sec.querySelector('.partners-count');
    function apply(market) {
      var shown = 0;
      grid.querySelectorAll('.partner-tile').forEach(function (t) {
        var hit = market === 'tous' || t.getAttribute('data-m').split(' ').indexOf(market) >= 0;
        t.classList.toggle('is-off', !hit);
        if (hit) shown++;
      });
      count.textContent = shown + (shown > 1 ? ' partenaires' : ' partenaire');
    }
    sec.querySelectorAll('.pfilter').forEach(function (b) {
      b.addEventListener('click', function () {
        sec.querySelectorAll('.pfilter').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
        apply(b.getAttribute('data-m'));
      });
    });
    apply('tous');
  } catch (e) { if (window.console) console.warn('partners slide render failed', e); }
})();

/* ============================================================================
   Shared certification strip on every deck's cover. Renders the badges into the
   cover's .cover-right (over the photo, on a white gradient). Single source: edit
   CERT_BADGES once here. Guarded: never breaks a deck.
   ========================================================================== */
const CERT_BADGES = ['afaq-iso-9001', 'afaq-iso-27001', 'rse-iso-26000', 'opqcm', 'qualiopi', 'un-global-compact', 'ecovadis'];

/* Product brands, opted into with <body data-brand="...">. A brand swaps every
   Ayming logo (cover, nav, shared slides, and the banner, which reads the nav
   logo below) and adjusts the cover certifications. Acciline+ is sold by Ayming
   Digital, a subsidiary, so the group certs still cover it: it adds its own HDS
   badge after ISO 27001 and drops OPQCM, a consulting qualification outside the
   product perimeter. Mapping: ayming repo, references/certifications.md. */
const BRANDS = {
  acciline: {
    logo: 'https://ayming-france.github.io/assets/imagery/essentiel/acciline-logo.png',
    alt: 'Acciline+',
    certAdd: [{ slug: 'afaq-hds', after: 'afaq-iso-27001' }],
    certDrop: ['opqcm']
  }
};
const DECK_BRAND = BRANDS[document.body.getAttribute('data-brand')] || null;
(function applyBrandLogos() {
  try {
    if (!DECK_BRAND) return;
    document.querySelectorAll('.cover-logo img, .company-logo img, .nav-logo img').forEach(function (img) {
      img.src = DECK_BRAND.logo; img.alt = DECK_BRAND.alt;
    });
  } catch (e) { if (window.console) console.warn('brand logo swap failed', e); }
})();

(function renderCertStrip() {
  try {
    // Only client-facing sales decks opt in (marked <body data-audience="client">).
    // Internal decks that share the engine (e.g. performance-marketing, methode) stay clean.
    if (document.body.getAttribute('data-audience') !== 'client') return;
    var cr = document.querySelector('.slide.cover .cover-right');
    if (!cr || cr.querySelector('.cert-strip')) return;
    var base = 'https://ayming-france.github.io/assets/imagery/certifications/';
    var strip = document.createElement('div');
    strip.className = 'cert-strip';
    // The UN Global Compact badge carries a sentence, so non-French decks get the English one.
    var lang = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();
    var badges = CERT_BADGES.slice();
    if (DECK_BRAND) {
      badges = badges.filter(function (s) { return DECK_BRAND.certDrop.indexOf(s) < 0; });
      DECK_BRAND.certAdd.forEach(function (a) {
        var i = badges.indexOf(a.after);
        badges.splice(i < 0 ? badges.length : i + 1, 0, a.slug);
      });
    }
    strip.innerHTML = badges.map(function (s) {
      var file = (s === 'un-global-compact' && lang !== 'fr') ? s + '-en' : s;
      return '<span class="cert-chip"><img src="' + base + file + '.png" alt="' + s + '"></span>';
    }).join('');
    cr.appendChild(strip);
  } catch (e) { if (window.console) console.warn('cert strip render failed', e); }
})();

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const navItems = document.querySelectorAll('.nav-item');
const counter = document.querySelector('.slide-counter');
const totalSlides = slides.length;

// ===== Legacy logo repoint =====
// Older deck HTML hardcodes the Ayming nav logo as a wp-content URL on
// ayming.fr, outside our control. Repoint any such image to the copy hosted in
// this assets repo, before the brand banner reads the nav logo below, so a
// WordPress media cleanup can never blank the logo on a live deck.
(function repointLegacyLogo() {
  try {
    const LEGACY = '2025/07/Ayming.png';
    const HOSTED = 'https://ayming-france.github.io/assets/logos/ayming-logo.png';
    const imgs = document.querySelectorAll('img[src*="' + LEGACY + '"]');
    for (let i = 0; i < imgs.length; i++) imgs[i].src = HOSTED;
  } catch (e) { /* never let a logo swap break the deck */ }
})();

// ===== Brand banner =====
// Injected once on every deck (zero per-deck markup). Carries the Ayming logo
// (click = download popover), the confidentiality line, and the consolidated
// prev / counter / next / fullscreen controls. Hidden on the full-bleed cover.
let brandBanner = null;
let bannerCounter = null;
(function injectBrandBanner() {
  try {
    // The export copy (pmOffscreenClone) inherits the live page's banner : drop
    // it so the engine starting again there builds one, not a second.
    document.querySelectorAll('.brand-banner').forEach(function (b) { b.remove(); });
    const logoImg = document.querySelector('.nav-logo img, .company-logo img') || {};
    const logoSrc = logoImg.src || 'https://ayming-france.github.io/assets/logos/ayming-logo.png';
    const logoAlt = DECK_BRAND ? DECK_BRAND.alt : 'Ayming';
    const svg = (inner) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
    const banner = document.createElement('div');
    banner.className = 'brand-banner';
    banner.innerHTML =
      '<div class="banner-logo"><img src="' + logoSrc + '" alt="' + logoAlt + '"></div>'
      + '<div class="banner-divider"></div>'
      + '<div class="banner-confidential">' + ayT('confidential') + '</div>'
      + '<div class="banner-controls">'
      +   '<button class="banner-btn" data-act="prev" aria-label="Précédent">' + svg('<polyline points="15 18 9 12 15 6"/>') + '</button>'
      +   '<span class="banner-counter"></span>'
      +   '<button class="banner-btn" data-act="next" aria-label="Suivant">' + svg('<polyline points="9 18 15 12 9 6"/>') + '</button>'
      +   '<button class="banner-btn" data-act="help" aria-label="Revoir le guide" title="Revoir le guide">' + svg('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/>') + '</button>'
      +   '<button class="banner-btn" data-act="tools" aria-label="Outils de présentation (T)" title="Outils de présentation (T)">' + svg('<path d="m9 11-6 6v3h3l6-6"/><path d="m15 5 4 4"/><path d="M13 3.5 20.5 11l-5 5L8 8.5z"/>') + '</button>'
      +   '<button class="banner-btn" data-act="fs" aria-label="Plein écran">' + svg('<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/>') + '</button>'
      + '</div>';
    document.body.appendChild(banner);
    brandBanner = banner;
    bannerCounter = banner.querySelector('.banner-counter');
    banner.querySelector('[data-act="prev"]').addEventListener('click', () => prevSlide());
    banner.querySelector('[data-act="next"]').addEventListener('click', () => nextSlide());
    banner.querySelector('[data-act="fs"]').addEventListener('click', () => toggleFullscreen());
    // Le bandeau vit dans une autre IIFE que la couche d'annotation : il annonce
    // l'intention, celle-ci l'ecoute.
    banner.querySelector('[data-act="tools"]').addEventListener('click', function () {
      document.dispatchEvent(new CustomEvent('ay-tools-toggle'));
    });
    banner.querySelector('[data-act="help"]').addEventListener('click', function () {
      if (window.ayTour) window.ayTour();
    });
  } catch (e) { /* never let the banner break navigation */ }
})();

function updateSlide() {
  slides.forEach((s, i) => {
    s.classList.remove('active');
    if (i === currentSlide) s.classList.add('active');
  });

  // Highlight nav: find nav item with largest data-slide index <= currentSlide
  navItems.forEach(item => item.classList.remove('active'));
  let bestNav = null;
  let bestIdx = -1;
  navItems.forEach(item => {
    const ns = parseInt(item.dataset.slide, 10);
    if (!isNaN(ns) && ns <= currentSlide && ns > bestIdx) {
      bestIdx = ns;
      bestNav = item;
    }
  });
  if (bestNav) bestNav.classList.add('active');

  if (counter) counter.innerHTML = `<span class="current">${pmVisibleIndex()}</span>/${pmVisibleTotal()}`;

  // Brand banner: update counter, hide on the full-bleed cover slide
  if (bannerCounter) bannerCounter.textContent = `${pmVisibleIndex()}/${pmVisibleTotal()}`;
  if (brandBanner) brandBanner.classList.toggle('is-hidden', slides[currentSlide].classList.contains('cover'));

  // Counter animation (conditional: only if intro stat numbers exist)
  const introSlide = document.querySelector('.slide-introduction');
  if (introSlide && slides[currentSlide] === introSlide) {
    setTimeout(animateIntroCounters, 500);
  }

  // Scale the slide to fit the viewport; re-fit once entrance animations have
  // settled and when its images finish loading
  fitSlide();
  slides[currentSlide].querySelectorAll('img').forEach(img => {
    if (!img.complete) img.addEventListener('load', fitSlide, { once: true });
  });

  if (pmSlidesPanelSync) pmSlidesPanelSync();
  slideToUrl();
}

// La slide courante vit dans l'adresse, « #12 » pour la douzieme, comptee dans
// le DOM a partir de 1 (slides masquees comprises, pour qu'une adresse designe la
// meme slide dans chaque langue et dans chaque etat de l'editeur). La couverture
// garde une adresse nue. replaceState n'ajoute rien a l'historique, et ne touche
// ni la recherche (« ?pm= », « ?to= », « ?siren= ») ni l'etat d'historique.
// Un recharge, une adresse partagee et le selecteur de langue tombent ainsi sur
// la meme slide. Seul un « # » fait de chiffres compte : une ancre nommee reste
// a la page.
function slideFromUrl() {
  var m = /^#(\d+)$/.exec(location.hash);
  return m ? parseInt(m[1], 10) - 1 : -1;
}
function slideToUrl() {
  if (PM_OFFSCREEN) return;
  try {
    var h = currentSlide > 0 ? '#' + (currentSlide + 1) : '';
    if (location.hash === h || (!h && slideFromUrl() < 0)) return;
    history.replaceState(history.state, '', location.pathname + location.search + h);
  } catch (e) { /* une page sans historique garde son adresse */ }
}

// Auto-fit: scale a slide's content wrapper so it always fits the viewport on
// both axes (e.g. 1280x720), capped at each layout's design scale so larger
// screens stay unchanged. Measures the real geometry of the wrapper and its
// direct children, then scales around the wrapper's centre, handling the nav
// offset and any off-centre or oversized content. Cover and full-bleed slides
// have none of these wrappers and are left untouched.
// La navigation des chapitres tient dans la hauteur disponible plutot que de
// defiler : on resserre le rythme vertical jusqu'a ce que tout entre. Les
// valeurs sont posees en style inline plutot qu'en variable CSS, parce qu'un
// deck peut redefinir ces regles et gagner la cascade.
// Le dernier membre marque ce qui se resserre en douceur : on mange d'abord le
// blanc, on ne touche au corps du texte et aux pastilles que si c'est necessaire.
var NAV_FIT_SPECS = [
  ['.nav-header', 'marginBottom', 40, 12, false],
  ['.nav-logo', 'height', 32, 20, true],
  ['.nav-logo', 'marginBottom', 8, 2, false],
  ['.nav-section', 'marginBottom', 28, 8, false],
  ['.nav-section-title', 'marginBottom', 14, 4, false],
  ['.nav-item', 'paddingTop', 10, 3, false],
  ['.nav-item', 'paddingBottom', 10, 3, false],
  ['.nav-item', 'marginBottom', 6, 1, false],
  ['.nav-item', 'fontSize', 13, 11, true],
  ['.nav-item-number', 'width', 22, 17, true],
  ['.nav-item-number', 'height', 22, 17, true],
  ['.nav-item-number', 'marginRight', 12, 7, false]
];
function navApplyFit(nav, k) {
  var soft = 0.45 + 0.55 * k;
  nav.style.paddingTop = Math.max(12, 40 * k) + 'px';
  nav.style.paddingBottom = Math.max(12, 40 * k) + 'px';
  NAV_FIT_SPECS.forEach(function (spec) {
    var px = Math.max(spec[3], spec[2] * (spec[4] ? soft : k)) + 'px';
    nav.querySelectorAll(spec[0]).forEach(function (el) { el.style[spec[1]] = px; });
  });
}
function fitNav() {
  try {
    var nav = document.querySelector('.chapter-nav');
    if (!nav) return;
    var k = 1;
    navApplyFit(nav, k);
    // Les planchers rendent la hauteur non lineaire en k, donc une estimation
    // par le ratio ne converge pas seule : premiere passe au ratio pour aller
    // vite, puis on descend par paliers jusqu'a ce que ca rentre vraiment.
    for (var pass = 0; pass < 14; pass++) {
      var need = nav.scrollHeight, have = nav.clientHeight;
      if (need <= have + 1) return;
      k = Math.max(0.15, pass === 0 ? k * (have / need) * 0.97 : k * 0.93);
      navApplyFit(nav, k);
      if (k <= 0.15) break;
    }
  } catch (e) { /* la navigation ne doit jamais casser le deck */ }
}

function fitSlide() {
  const slide = slides[currentSlide];
  if (!slide) return;
  const wrap = slide.querySelector(':scope > .slide-inner, :scope > .value-detail-layout, :scope > .layout-split');
  if (!wrap) return;
  // Design scale baked into each layout's CSS — never enlarge past it
  let designScale = 1;
  if (wrap.classList.contains('slide-inner')) designScale = 1.2;
  else if (wrap.classList.contains('value-detail-layout')) designScale = 1.15;
  // Measure at natural size: wrapper box plus the extent of its direct children.
  // --fit-scale revient à 1 le temps de la mesure, sinon un élément qui
  // compense l'échelle (le hero de la slide introduction) se mesure déjà
  // élargi et fait rétrécir le facteur à chaque passage.
  slide.style.setProperty('--fit-scale', '1');
  wrap.style.transform = 'scale(1)';
  const w = wrap.getBoundingClientRect();
  let minL = w.left, minT = w.top, maxR = w.right, maxB = w.bottom;
  for (const c of wrap.children) {
    const b = c.getBoundingClientRect();
    if (b.width || b.height) {
      if (b.left < minL) minL = b.left;
      if (b.top < minT) minT = b.top;
      if (b.right > maxR) maxR = b.right;
      if (b.bottom > maxB) maxB = b.bottom;
    }
  }
  // The wrapper scales around its own box centre (transform-origin: center)
  const ox = w.left + w.width / 2;
  const oy = w.top + w.height / 2;
  const M = 16; // keep this margin from each viewport edge
  // Reserve the brand banner's height at the bottom (cover has no banner)
  const bh = slide.classList.contains('cover') ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--banner-h'));
  const VW = window.innerWidth, VH = window.innerHeight;
  // Largest scale before a given content edge (offset d from origin) crosses
  // the [lo, hi] safe band, both measured relative to the scaling origin
  const cap = (d, lo, hi) => d < 0 ? lo / d : d > 0 ? hi / d : Infinity;
  let scale = Math.min(
    designScale,
    cap(minL - ox, M - ox, VW - M - ox),
    cap(maxR - ox, M - ox, VW - M - ox),
    cap(minT - oy, M - oy, VH - M - bh - oy),
    cap(maxB - oy, M - oy, VH - M - bh - oy)
  );
  if (!isFinite(scale) || scale <= 0) scale = designScale;
  // La mise a l'echelle se fait autour du centre de la boite, donc un bloc
  // reduit se recentre verticalement et laisse une bande au-dessus. Sur la
  // slide introduction le hero est plein cadre et doit toucher le bord haut :
  // on remonte le bloc d'exactement ce que la reduction a laisse. Le translate
  // precede l'echelle dans la composition, son amplitude est donc divisee par
  // le facteur pour donner le deplacement voulu a l'ecran.
  var tf = 'scale(' + scale + ')';
  if (slide.classList.contains('slide-introduction')) {
    var renderedTop = oy + (minT - oy) * scale - slide.getBoundingClientRect().top;
    if (renderedTop > 0.5) tf += ' translateY(' + (-renderedTop / scale) + 'px)';
  }
  wrap.style.transform = tf;
  // Publie le facteur pour les éléments plein cadre qui doivent le neutraliser
  slide.style.setProperty('--fit-scale', String(scale));
}

// Une slide masquee depuis l'editeur (icone oeil) est sautee pendant la
// presentation, pas seulement dans l'export : le commercial la masque parce que
// le client ne doit pas la voir. L'etat vit sur le DOM (data-pm-hidden), pose
// par l'editeur, donc lisible ici sans dependre de sa portee.
function pmSlideHidden(i) { return !!(slides[i] && slides[i].dataset.pmHidden === '1'); }
function pmSeek(i, step) { while (i >= 0 && i < totalSlides && pmSlideHidden(i)) i += step; return (i >= 0 && i < totalSlides) ? i : -1; }
function pmVisibleTotal() { return Array.prototype.filter.call(slides, function (s) { return s.dataset.pmHidden !== '1'; }).length; }
function pmVisibleIndex() { var n = 0; for (var i = 0; i <= currentSlide && i < totalSlides; i++) { if (!pmSlideHidden(i)) n++; } return n || 1; }
// Le numero qu'une slide montrerait dans le bandeau si on y allait, null si
// elle est masquee. Seule source de numerotation, le bandeau ET la liste de
// l'editeur l'appellent tous les deux, pour ne jamais diverger.
function pmDisplayIndex(i) { if (pmSlideHidden(i)) return null; var n = 0; for (var k = 0; k <= i; k++) { if (!pmSlideHidden(k)) n++; } return n; }
function nextSlide() { const t = pmSeek(currentSlide + 1, 1); if (t !== -1) { currentSlide = t; updateSlide(); } }
function prevSlide() { const t = pmSeek(currentSlide - 1, -1); if (t !== -1) { currentSlide = t; updateSlide(); } }
function goToSlide(i) { if (i < 0 || i >= totalSlides) return; let t = pmSeek(i, 1); if (t === -1) t = pmSeek(i, -1); if (t !== -1) { currentSlide = t; updateSlide(); } }
// Poste par l'editeur une fois son panneau construit : synchronise la ligne
// active de la liste de slides a chaque navigation, meme au clavier.
var pmSlidesPanelSync = null;
// Safari before 16.4 only has the webkit-prefixed calls, and iPhone Safari has
// none at all : the button then does nothing instead of throwing.
function toggleFullscreen() {
  var d = document, el = d.documentElement;
  try {
    if (!(d.fullscreenElement || d.webkitFullscreenElement)) { var go = el.requestFullscreen || el.webkitRequestFullscreen; if (go) Promise.resolve(go.call(el)).catch(function () { }); }
    else { var out = d.exitFullscreen || d.webkitExitFullscreen; if (out) Promise.resolve(out.call(d)).catch(function () { }); }
  } catch (e) { }
}

// Introduction slide counter animation. Seul le texte qui porte le nombre change, les
// balises autour restent. Le nombre garde l'ecriture du deck : « 2026 » reste sans espace,
// « 1,500 » garde sa virgule, un groupe separe par une espace prend l'espace fine francaise.
const countingNodes = new Set(); // une slide rouverte en plein comptage lirait un nombre a mi-course
function animateIntroCounters() {
  document.querySelectorAll('.slide-introduction.active .intro-stat-number').forEach(el => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node && !/\d/.test(node.nodeValue)) node = walker.nextNode();
    if (!node || countingNodes.has(node)) return;
    const text = node.nodeValue;
    const match = /\d{1,3}([\s.,])\d{3}(?:\1\d{3})*(?!\d)|\d+/.exec(text);
    const before = text.slice(0, match.index), after = text.slice(match.index + match[0].length);
    const sep = (match[1] || '').replace(/\s/, '\u202f');
    const target = parseInt(match[0].replace(/\D/g, ''), 10);
    const show = digits => { node.nodeValue = before + digits + after; };
    const final = match[0].replace(/\s/g, '\u202f');
    // Une capture d'export montre l'etat final, sans compter.
    if (window.__ayCapture) { show(final); return; }
    const startTime = performance.now(), duration = 800;
    countingNodes.add(node);
    requestAnimationFrame(function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      if (progress < 1) {
        show(String(Math.max(0, Math.floor(target * progress))).replace(/\B(?=(\d{3})+$)/g, sep));
        requestAnimationFrame(update);
      } else { show(final); countingNodes.delete(node); }
    });
  });
}

// Une touche n'est pas un raccourci du deck quand elle sert déjà ailleurs : saisie dans
// un champ, un curseur ou un texte éditable, ou raccourci du navigateur (Cmd/Ctrl/Alt).
// Un bouton qui garde le focus après un clic laisse passer les flèches. Seul test pour tous les gestionnaires clavier du moteur.
function ayKeyIgnored(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return true;
  var t = e.target;
  // Une fenêtre du moteur ouverte (choix des slides, partage, confirmation) garde ses touches.
  return !!(t && t.nodeType === 1 && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest('.pm-ovl')));
}

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (ayKeyIgnored(e)) return;
  // Espace sur un bouton ou un lien au focus appuie dessus, sans changer de slide.
  if (e.key === ' ' && e.target && e.target.closest && e.target.closest('button, a[href], [role="button"]')) return;
  switch(e.key) {
    case 'ArrowRight': case ' ': e.preventDefault(); nextSlide(); break;
    case 'ArrowLeft': prevSlide(); break;
    case 'f': case 'F': toggleFullscreen(); break;
    case 'p': case 'P': { const pp = document.querySelector('.pdf-popover'); if (pp) pp.classList.toggle('visible'); break; }
    case 'Home': goToSlide(0); break;
    case 'End': goToSlide(totalSlides - 1); break;
  }
});

// Discreet keyboard hint (top-right). Aids reps; hidden in fullscreen (during a
// live pitch, CSS) and excluded from exports (pmFilter). Deliberately does NOT
// advertise the secret 'E' editor, so prospects with the link can't discover it.
(function () {
  try {
    const hint = document.createElement('div');
    hint.className = 'deck-help';
    // Meme logique que pour la touche E : un client qui a recu un lien « ?pm= »
    // n'a pas a decouvrir les outils du commercial.
    var forClient = ayClientLink();
    // Beaucoup de lecteurs cliquent sur ces rappels : chacun fait donc aussi ce
    // que fait sa touche. ← recule, → avance. Le bandeau du bas porte deja ces
    // fleches, mais pas sur la couverture, ou le lecteur est justement bloque.
    hint.innerHTML = '<span aria-label="' + ayT('kbdNav') + '"><b data-act="prev" title="' + ayT('kbdPrev') + '">&#8592;</b> <b data-act="next" title="' + ayT('kbdNext') + '">&#8594;</b></span>'
      + '<span data-act="fs">' + ayT('kbdFs') + '</span>'
      + (forClient ? '' : '<span data-act="tools">' + ayT('kbdTools') + '</span>')
      + '<span data-act="share">' + ayT(forClient ? 'kbdDownload' : 'kbdShare') + '</span>';
    hint.addEventListener('click', function (ev) {
      var el = ev.target.closest && ev.target.closest('[data-act]');
      if (!el) return;
      ev.preventDefault();
      // Sans cela le clic remonte au document, qui referme aussitot le menu de partage.
      ev.stopPropagation();
      var act = el.getAttribute('data-act');
      if (act === 'prev') prevSlide();
      else if (act === 'next') nextSlide();
      else if (act === 'fs') toggleFullscreen();
      else if (act === 'tools') document.dispatchEvent(new CustomEvent('ay-tools-toggle'));
      else if (act === 'share') { var pp = document.querySelector('.pdf-popover'); if (pp) pp.classList.toggle('visible'); }
    });
    document.body.appendChild(hint);
  } catch (e) { /* never let the hint break the deck */ }
})();

// Selecteur de langue. Un deck traduit declare ses versions soeurs dans son
// <head> par des <link rel="alternate" hreflang="xx" href="...">, la sienne
// comprise, et le moteur en tire un choix ES · EN · FR a cote des rappels
// clavier, en petit menu deroulant. Une URL sert ainsi toutes les langues. Sans au moins deux versions
// declarees, rien ne s'affiche, les decks monolingues ne changent donc pas.
// On garde la slide courante d'une langue a l'autre, par l'adresse (« #12 »). Un lien personnalise
// « ?pm= » garde ses slides et elements masques, mais pas ses textes retouches,
// qui sont ecrits dans la langue quittee.
(function () {
  try {
    var alts = Array.prototype.slice.call(document.querySelectorAll('link[rel="alternate"][hreflang][href]'))
      .filter(function (l) { return /^[a-z]{2}$/i.test(l.hreflang); });
    if (alts.length < 2) return;
    var cur = ayLang();
    var names = { fr: 'Français', es: 'Español', en: 'English' };
    function carrySearch() {
      // Lu comme le lit l'éditeur (URLSearchParams, même décodage) : un format de lien
      // qui change change ici aussi.
      try {
        var raw = new URLSearchParams(location.search).get('pm');
        if (!raw) return '';
        var st = ayPmDecode(raw);
        st.text = {};
        return '?pm=' + encodeURIComponent(ayPmEncode(st));
      } catch (e) { return ''; }
    }
    var box = document.createElement('div');
    box.className = 'deck-lang';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'deck-lang-btn';
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', ayT('langSwitch'));
    btn.textContent = cur.toUpperCase();
    var menu = document.createElement('div');
    menu.className = 'deck-lang-menu';
    menu.setAttribute('role', 'menu');
    alts.forEach(function (l) {
      var code = l.hreflang.toLowerCase();
      var a = document.createElement('a');
      a.setAttribute('role', 'menuitem');
      a.lang = code;
      a.textContent = names[code] || code.toUpperCase();
      a.href = l.href;
      if (code === cur) { a.className = 'is-current'; a.setAttribute('aria-current', 'true'); }
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (code === cur) { toggle(false); return; }
        // Sans « ?pm= », les slides et elements masques dans l'editeur ne vivent qu'en
        // memoire et dans le brouillon de la langue quittee : on les passe a la page
        // d'arrivee, qui les repose. Pas par l'URL, qui ferait du commercial un client.
        try { if (!/[?&]pm=/.test(location.search) && window.pmCarry) { var cs = window.pmCarry(); if (cs) { sessionStorage.setItem('ay-lang-state', cs); window.__ayLangCarry = true; } } } catch (e) { }
        // La slide voyage dans l'adresse, qui passe d'une origine a l'autre (apercu local vers github.io).
        location.href = l.href.split('?')[0].split('#')[0] + carrySearch() + (currentSlide > 0 ? '#' + (currentSlide + 1) : '');
      });
      menu.appendChild(a);
    });
    function toggle(open) {
      box.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (ev) { ev.stopPropagation(); toggle(!box.classList.contains('open')); });
    document.addEventListener('click', function (ev) { if (!box.contains(ev.target)) toggle(false); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') toggle(false); });
    box.appendChild(btn);
    box.appendChild(menu);
    var hint = document.querySelector('.deck-help');
    if (hint) { hint.classList.add('has-lang'); hint.appendChild(box); } else { document.body.appendChild(box); }
  } catch (e) { /* never let the switch break the deck */ }
})();

// Nav clicks: data-slide values are always slide indices
navItems.forEach(item => {
  item.addEventListener('click', () => {
    const idx = parseInt(item.dataset.slide, 10);
    if (!isNaN(idx)) goToSlide(idx);
  });
});

// Nav toggle click (touch support)
const navToggle = document.querySelector('.nav-toggle');
const chapterNav = document.querySelector('.chapter-nav');
if (navToggle && chapterNav) navToggle.addEventListener('click', () => chapterNav.classList.toggle('open'));

// Keyboard hint buttons (conditional)
const keyPrev = document.getElementById('key-prev');
const keyNext = document.getElementById('key-next');
const keyFs = document.getElementById('key-fullscreen');
if (keyPrev) keyPrev.addEventListener('click', prevSlide);
if (keyNext) keyNext.addEventListener('click', nextSlide);
if (keyFs) keyFs.addEventListener('click', toggleFullscreen);

// Links during a fullscreen presentation: a new tab opened from a fullscreen
// page stays hidden behind it, so a CTA looks dead. Drop the deck out of
// fullscreen on any link click; the native target="_blank" then opens and
// focuses the tab normally. No preventDefault, so nothing gets popup-blocked.
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (a && document.fullscreenElement) { try { document.exitFullscreen(); } catch (x) {} }
}, false);

// Touch swipe
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
document.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) { diff > 0 ? nextSlide() : prevSlide(); }
});

// Re-fit on resize and once all assets (fonts, images) have loaded
let fitQueued = 0;
function queueFit() {
  if (fitQueued) return;
  fitQueued = requestAnimationFrame(function () { fitQueued = 0; fitSlide(); fitNav(); });
}
window.addEventListener('resize', queueFit);
// An entrance animation moves the children fitSlide measures, so the fit is
// only final once the last one ends.
document.addEventListener('animationend', queueFit);
window.addEventListener('load', function () { fitSlide(); fitNav(); });
// La navigation est deja dans le HTML, on peut la resserrer sans attendre les
// images : sinon le premier rendu montre une liste trop haute.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fitNav);
else fitNav();

// Init
(function () {
  var i = slideFromUrl();
  if (i > 0 && i < totalSlides) currentSlide = i;
  updateSlide();
  // Une adresse retapee a la main (« #5 » puis Entree) change de slide sans recharger.
  window.addEventListener('hashchange', function () {
    var j = slideFromUrl();
    if (j >= 0 && j !== currentSlide) goToSlide(j);
  });
})();

// Remise du deck : clicking the Ayming logo in the brand banner opens a small
// menu whose first and primary entry is the shareable link, followed by the PDF
// and PowerPoint downloads. All three entries always exist, the HEAD probe only
// decides whether a download serves the static file sitting next to index.html
// or a freshly captured personalized one.
(function () {
  try {
    const logo = document.querySelector('.banner-logo');
    if (!logo || !window.fetch) return;
    const title = (document.title || 'presentation').replace(/[\\/:*?"<>|]/g, ' ').trim();
    const DL_ICON =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
    // Single download/share point. Each format downloads the instant static deck
    // when unmodified, or a browser-captured personalized file when the rep has
    // edited (window.pm* exposed by the personalization editor). Plus a link to
    // share the personalized live version. No need to open the editor to download.
    // Flèche qui sort de la boîte, l'inverse exact de la flèche de
    // téléchargement juste en dessous. Les deux gestes se lisent donc d'un coup
    // d'oeil, l'un envoie vers l'extérieur, l'autre ramène un fichier.
    const SHARE_ICON =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';
    const formats = [
      { file: 'deck.pdf', ext: 'pdf', label: ayT('popPdf'), fn: 'pmExportPdf' },
      { file: 'deck.pptx', ext: 'pptx', label: ayT('popPptx'), fn: 'pmExportPptx' },
    ];
    Promise.all(
      formats.map(f => fetch(f.file, { method: 'HEAD' }).then(r => r.ok).catch(() => false))
    ).then(oks => {
      const pop = document.createElement('div');
      pop.className = 'pdf-popover';
      // The link comes FIRST and looks like the main action, because it is the
      // only way out of here that reports back: a PDF sent as an attachment is
      // read in silence. The two downloads stay underneath for the client who
      // asks for a file.
      // A client reading a ?pm= link gets the downloads only.
      if (!ayClientLink()) {
        const cl = document.createElement('a');
        cl.href = '#';
        cl.className = 'primary';
        cl.innerHTML = '<span class="pop-ico">' + SHARE_ICON + '</span>'
          + '<span class="pop-txt"><span>' + ayT('popLink') + '</span>'
          + '<span class="pop-sub">' + ayT('popLinkSub') + '</span></span>';
        cl.addEventListener('click', e => { e.preventDefault(); if (window.pmCopyLink) window.pmCopyLink(); pop.classList.remove('visible'); });
        pop.appendChild(cl);
      }
      formats.forEach((f, i) => {
        const a = document.createElement('a');
        a.href = f.file; a.setAttribute('download', title + '.' + f.ext);
        a.innerHTML = DL_ICON + f.label;
        a.addEventListener('click', e => {
          // Export is the moment the rep picks what the client keeps: the
          // slide picker opens first, and serves the instant static deck
          // itself when every slide stays ticked on an unedited deck.
          if (window.pmPickSlides) { e.preventDefault(); window.pmPickSlides(f.ext, oks[i] ? f.file : null, title + '.' + f.ext); return; }
          const edited = window.pmHasEdits && window.pmHasEdits();
          if ((edited || !oks[i]) && window[f.fn]) { e.preventDefault(); window[f.fn](a); }
          // no static file and the exporter not loaded yet: the link would save GitHub's 404 page
          else if (!oks[i]) e.preventDefault();
          // else: the native <a download> serves the instant static deck
          else pop.classList.remove('visible');
        });
        pop.appendChild(a);
      });
      document.body.appendChild(pop);
      logo.style.cursor = 'pointer';
      logo.addEventListener('click', e => { e.stopPropagation(); pop.classList.toggle('visible'); });
      document.addEventListener('click', e => { if (!pop.contains(e.target)) pop.classList.remove('visible'); });
    }).catch(() => {});
  } catch (e) { /* never let the download affordance break navigation */ }
})();

/* ===== PERSONNALISATION EDITOR (appended) ===== */
/* Personnalisation editor (client-side). Hidden by default; press E to toggle. */
window.addEventListener('load', function () {
  try {
  window.dataLayer = window.dataLayer || [];
  // Audience role for analytics: default "rep" (Sales). A visitor becomes a
  // "client" if they arrived via a personalized "?pm=" share link. That sticks
  // for the browsing session (sessionStorage), so if a client then strips the
  // URL down to the hub they still count as a client, not a rep.
  // Reuse the role computed in injectUmami (drives the native tag). First touch
  // wins and is remembered: a browser marked "rep" stays a rep even on a ?pm= link.
  var AY_ROLE = window.__AY_ROLE || (function () {
    try {
      var stored = localStorage.getItem('ay-role');
      if (stored === 'rep' || stored === 'client') return stored;
      var role = /[?&]pm=/.test(location.search) ? 'client' : 'rep';
      localStorage.setItem('ay-role', role);
      return role;
    } catch (e) { return 'rep'; }
  })();
  // Optional COMPANY identity from the share link "?to=<company>". A company name
  // is a legal entity, NOT personal data, so it is allowed; an individual's name
  // is PII and must never be entered (the dialog asks for the entreprise only). It
  // rides in the payload via umami.identify + a recipient property, sticky per session.
  var AY_RECIPIENT = '';
  try {
    var _m = location.search.match(/[?&]to=([^&]+)/);
    AY_RECIPIENT = _m ? decodeURIComponent(_m[1]) : '';
    if (AY_RECIPIENT) sessionStorage.setItem('ay-to', AY_RECIPIENT);
    else AY_RECIPIENT = sessionStorage.getItem('ay-to') || '';
  } catch (e) {}
  // Stable company key from "?siren=", present when the rep picked the entreprise
  // in the share dialog's SIRENE autocomplete. The recipient NAME stays the display
  // label and the identify key (history stays continuous), the SIREN is what lets
  // two spellings of one company be recognised as the same company.
  var AY_SIREN = '';
  try {
    var _ms = location.search.match(/[?&]siren=(\d{9})/);
    AY_SIREN = _ms ? _ms[1] : '';
    if (AY_SIREN) sessionStorage.setItem('ay-siren', AY_SIREN);
    else AY_SIREN = sessionStorage.getItem('ay-siren') || '';
  } catch (e) {}
  // No rep identity: the company typed on a share link is the only label a
  // read carries. Clear the first name older engines stored, and ignore the
  // "?by=" of links sent before that change.
  try { localStorage.removeItem('ay-rep'); sessionStorage.removeItem('ay-by'); } catch (e) {}
  // Sans Umami (deck hors TRACKED, bloqueur de pub) on cesse d'attendre après 15 s.
  (function ayIdentify(n) {
    if (PM_OFFSCREEN || !AY_RECIPIENT) return;
    if (window.umami && window.umami.identify) { try { window.umami.identify(AY_RECIPIENT, { role: AY_ROLE }); } catch (e) {} }
    else if (n < 50) setTimeout(function () { ayIdentify(n + 1); }, 300);
  })(0);
  // Un deck traduit sert chaque langue dans un sous-dossier du meme depot :
  // l'evenement porte le depot comme deck et la langue a part, pour que les
  // versions se comptent ensemble et se filtrent par langue.
  var trackDeck = location.pathname.split('/').filter(Boolean)[0] || 'deck';
  function track(event, detail) {
    // Cloning the live page for an offscreen export (pmOffscreenClone) also
    // clones whatever injectUmami already appended to <head> at runtime, the
    // umami <script> tag itself, so window.umami exists in the clone even
    // though injectUmami's own gate never re-runs there. Guard here too,
    // the actual send path, or every slide navigated during capture would
    // bridge a real event to the dashboard for an export nobody watched.
    if (PM_OFFSCREEN) return;
    window.dataLayer.push(Object.assign({ event: event }, detail || {}));
    // Bridge every deck event into Umami, tagged with role + deck name (+ company).
    try { if (window.umami && window.umami.track) window.umami.track(event, Object.assign({ role: AY_ROLE, deck: trackDeck, lang: ayLang() }, AY_RECIPIENT ? { recipient: AY_RECIPIENT } : {}, AY_SIREN ? { siren: AY_SIREN } : {}, detail || {})); } catch (e) { }
    var l = document.getElementById('pm-log');
    if (l) { var d = document.createElement('div'); d.className = 'pm-log-line'; d.innerHTML = '<span class="pm-dot"></span>'; d.appendChild(document.createTextNode(event + '  ' + JSON.stringify(detail || {}))); l.prepend(d); }
  }
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'pm-toast'; t.textContent = msg; document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  }
  function confirmDialog(msg, onYes) {
    var ov = document.createElement('div'); ov.className = 'pm-ovl';
    ov.innerHTML = '<div class="pm-dlg"><div class="pm-dlg-msg"></div><div class="pm-dlg-btns"><button class="pm-dlg-cancel">Annuler</button><button class="pm-dlg-ok">Confirmer</button></div></div>';
    ov.querySelector('.pm-dlg-msg').textContent = msg; document.body.appendChild(ov);
    function close() { ov.remove(); }
    ov.querySelector('.pm-dlg-cancel').addEventListener('click', close);
    ov.querySelector('.pm-dlg-ok').addEventListener('click', function () { close(); onYes(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  }
  function ICO(p, s) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (s || 15) + '" height="' + (s || 15) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var ICON = {
    eye: ICO('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: ICO('<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>'),
    contrast: ICO('<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12z"/>', 14),
    type: ICO('<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>', 14),
    layers: ICO('<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m6.08 9.5-3.48 1.59a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.84L17.92 9.5"/>', 14),
    download: ICO('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>', 14),
    save: ICO('<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>', 14),
    activity: ICO('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>', 14),
    note: ICO('<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z"/><path d="M9 13h6"/><path d="M9 17h4"/>', 15),
    bold: ICO('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>', 14),
    italic: ICO('<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>', 14),
    underline: ICO('<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>', 14),
    clearFmt: ICO('<path d="M4 7V4h16v3"/><path d="M5 20h6"/><path d="M13 4 8 20"/><path d="m15 15 5 5"/><path d="m20 15-5 5"/>', 14),
    grip: ICO('<circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/>', 14)
  };

  var slides = document.querySelectorAll('.slide');
  // /slug/ et /slug/index.html sont le même deck : même clé de brouillons, versions et notes.
  var deckKey = location.pathname.replace(/index\.html?$/, '').replace(/\//g, '') || 'deck';
  function slideIndex(el) { var s = el.closest('.slide'); return s ? Array.prototype.indexOf.call(slides, s) + 1 : 0; }
  // Human-readable slide label for analytics: the slide's heading, else its
  // chapter, else "slide N". Lets Umami show which slide, not just a number.
  function slideTitle(s) {
    if (!s) return '';
    var t = s.querySelector('.slide-title, .value-detail-title, .section-title, .intro-title-band, .intro-title, h1, h2');
    var txt = t ? (t.textContent || '').replace(/\s+/g, ' ').trim() : '';
    return txt.slice(0, 60) || s.dataset.chapter || ('slide ' + (Array.prototype.indexOf.call(slides, s) + 1));
  }
  function fieldName(el) { var b = (el.className || el.tagName).toString().split(' ')[0].replace(/[^a-z0-9_-]/gi, '') || el.tagName.toLowerCase(); return b + '@s' + slideIndex(el); }
  // Clé d'un élément retouché : "chapitre#rang|chemin|empreinte". La slide est nommée par son
  // data-chapter (et son rang parmi les slides du même chapitre), pas par sa position, donc
  // ajouter ou déplacer des slides ne décale plus les versions enregistrées. L'empreinte
  // (balise, première classe, début du texte d'origine) retrouve l'élément s'il a bougé dans
  // sa slide ; introuvable, la retouche est ignorée plutôt que posée sur un autre élément.
  // Les clés d'avant 2026-09-29, "indexSlide:chemin", restent lues comme avant.
  function textNorm(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function slideKey(s) { var ch = s.dataset.chapter || '', n = 0; for (var i = 0; i < slides.length && slides[i] !== s; i++) if ((slides[i].dataset.chapter || '') === ch) n++; return ch + '#' + n; }
  function slideByKey(k) { var m = /^(.*)#(\d+)$/.exec(k), n; if (!m) return null; n = +m[2]; for (var i = 0; i < slides.length; i++) if ((slides[i].dataset.chapter || '') === m[1] && n-- === 0) return slides[i]; return null; }
  function elFp(el) { var t = el.dataset.pmOrig !== undefined ? el.dataset.pmOrig : textNorm(el); return el.tagName.toLowerCase() + '.' + (String(el.getAttribute('class') || '').split(' ')[0]) + '~' + t.slice(0, 40); }
  // Un texte nu posé à côté d'un enfant bloc n'a pas de balise : à l'ouverture de l'éditeur
  // il est enveloppé dans <span data-pm-tw>. Les chemins ignorent ces enveloppes (kids) et
  // la nomment "t<rang du texte dans son parent>", donc les chemins enregistrés restent valides.
  function kids(n) { return Array.prototype.filter.call(n.children, function (c) { return !c.hasAttribute('data-pm-tw'); }); }
  function textSlots(n) { return Array.prototype.filter.call(n.childNodes, function (c) { return c.nodeType === 1 ? c.hasAttribute('data-pm-tw') : c.nodeType === 3 && c.nodeValue.trim(); }); }
  function wrapSlot(c) { if (c.nodeType === 1) return c; var w = document.createElement('span'); w.setAttribute('data-pm-tw', ''); c.parentNode.insertBefore(w, c); w.appendChild(c); return w; }
  function slotParentOk(p) {
    if (!p || p.closest('#pm-panel, svg, button, script, style, textarea, select, noscript, template') || /^(IMG|CANVAS|INPUT)$/.test(p.tagName)) return false;
    return Array.prototype.some.call(p.children, function (c) { return !INLINE[c.tagName] && !c.hasAttribute('data-pm-tw') && (c.textContent || '').trim(); });
  }
  function wrapBareText() { slides.forEach(function (s) { s.querySelectorAll('*').forEach(function (p) { if (slotParentOk(p)) textSlots(p).forEach(wrapSlot); }); }); }
  function elPath(el) { var s = el.closest('.slide'); if (!s) return null; var idx = [], n = el; while (n && n !== s) { var p = n.parentElement; idx.unshift(n.hasAttribute('data-pm-tw') ? 't' + textSlots(p).indexOf(n) : kids(p).indexOf(n)); n = p; } return slideKey(s) + '|' + idx.join('-') + '|' + elFp(el); }
  function resolve(key) {
    var a = key.indexOf('|'), b = a < 0 ? -1 : key.indexOf('|', a + 1), s, n;
    if (b < 0) { var pr = key.split(':'); s = slides[+pr[0]]; if (!s) return null; n = s; if (pr[1]) pr[1].split('-').forEach(function (i) { n = n && kids(n)[+i]; }); return n; }
    s = slideByKey(key.slice(0, a)); if (!s) return null;
    var path = key.slice(a + 1, b), fp = key.slice(b + 1); n = s;
    if (path) path.split('-').forEach(function (i) { n = n && (i.charAt(0) === 't' ? (slotParentOk(n) && textSlots(n)[+i.slice(1)] ? wrapSlot(textSlots(n)[+i.slice(1)]) : null) : kids(n)[+i]); });
    if (n && elFp(n) === fp) return n;
    var all = s.querySelectorAll('*'); for (var i = 0; i < all.length; i++) if (elFp(all[i]) === fp) return all[i];
    // même place, même type d'élément, texte reformulé par une mise à jour du deck
    return n && elFp(n).split('~')[0] === fp.split('~')[0] ? n : null;
  }
  // Forme enregistrée (version, brouillon, lien ?pm=) : les slides masquées y sont nommées
  // comme les éléments, par chapitre, et redeviennent des positions au chargement.
  function toStored(st) { var o = JSON.parse(JSON.stringify(st)); o.slidesHidden = (o.slidesHidden || []).map(function (i) { return typeof i === 'number' && slides[i] ? slideKey(slides[i]) : i; }); return o; }
  function elName(el, key) { return el ? (el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : '')) : key; }

  var INLINE = { STRONG: 1, EM: 1, B: 1, I: 1, A: 1, SPAN: 1, BR: 1, SUP: 1, SUB: 1, SMALL: 1, U: 1, MARK: 1, ABBR: 1 };
  // Une retouche arrive aussi d'un lien ?pm= que n'importe qui peut fabriquer. Son texte et
  // ses balises de mise en forme passent, mais un attribut (adresse, classe, image, icône)
  // ne passe que s'il figure déjà dans le bloc publié, « pub ». Un style passe aussi quand
  // il ne règle que l'aspect du texte, ce que le navigateur écrit pendant la frappe.
  var PM_DROP = /^(script|style|iframe|frame|frameset|object|embed|applet|link|meta|base|form|input|button|select|textarea|template|noscript|foreignobject|animate|set|animatemotion|animatetransform|handler|portal|math)$/;
  var PM_TEXT_STYLE = /^(color|background-color|font-.+|text-align|text-decoration-.+|line-height|letter-spacing)$/;
  function pmStyles(el) { return Array.prototype.map.call(el.style || [], function (p) { return [p, p + ':' + el.style.getPropertyValue(p)]; }); }
  function pmClean(html, pub) {
    var known = {}, ref = document.createElement('template'), t = document.createElement('template');
    ref.innerHTML = String(pub || ''); t.innerHTML = String(html);
    ref.content.querySelectorAll('*').forEach(function (el) {
      Array.prototype.forEach.call(el.attributes, function (a) { known[a.name + '=' + a.value] = 1; });
      el.classList.forEach(function (c) { known['.' + c] = 1; });
      pmStyles(el).forEach(function (d) { known['~' + d[1]] = 1; });
    });
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 8) { c.remove(); return; }
        if (c.nodeType !== 1) return;
        if (PM_DROP.test(c.localName.toLowerCase())) { c.remove(); return; }
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          var n = a.name.toLowerCase();
          if (n === 'style') pmStyles(c).forEach(function (d) { if (!PM_TEXT_STYLE.test(d[0]) && !known['~' + d[1]]) c.style.removeProperty(d[0]); });
          else if (n === 'class') a.value = a.value.split(/\s+/).filter(function (k) { return known['.' + k]; }).join(' ');
          else if (n !== 'data-pm-tw' && (/^on/.test(n) || !known[a.name + '=' + a.value])) { c.removeAttribute(a.name); return; }
          if (/^(style|class)$/.test(n) && !c.getAttribute(n)) c.removeAttribute(n);
        });
        if (c.localName === 'img' && !c.hasAttribute('src')) { c.remove(); return; }
        walk(c);
      });
    })(t.content);
    return t.innerHTML;
  }
  function isTextLeaf(el) {
    if (el.closest('#pm-panel') || !(el.innerText || '').trim() || /^(IMG|SVG|CANVAS|INPUT|BUTTON)$/.test(el.tagName)) return false;
    for (var i = 0; i < el.children.length; i++) { var c = el.children[i]; if (!INLINE[c.tagName] && (c.innerText || '').trim()) return false; }
    return true;
  }
  function editableEls() {
    // Un bloc déjà retouché reste éditable même si son HTML sauvegardé contient un
    // enfant non inline (un <div> ou une liste collés), qui le sortirait de isTextLeaf.
    var out = Object.keys(state.text).map(resolve).filter(Boolean);
    slides.forEach(function (s) { s.querySelectorAll('*').forEach(function (el) { if (out.indexOf(el) < 0 && isTextLeaf(el)) out.push(el); }); });
    return out.filter(function (el) { return !out.some(function (o) { return o !== el && o.contains(el); }); });
  }

  // ---- live state (auto-saved as draft; named saves are snapshots) ----
  function pmAttr(t) { return ayEsc(t); }
  function blank() { return { text: {}, masked: [], opacity: {}, slidesHidden: [], pub: {} }; }
  // Empreinte du HTML publié sous chaque retouche (state.pub), prise au moment de la
  // retouche : si le deck a changé ce bloc depuis, la retouche est signalée au rechargement.
  // Le navigateur rogne les blancs repliables quand le curseur les traverse : un texte
  // revenu à l'identique se compare blancs repliés, sinon il reste dans le brouillon.
  function pmSameHtml(a, b) { return String(a || '').replace(/\s+/g, ' ').trim() === String(b || '').replace(/\s+/g, ' ').trim(); }
  function pmHash(t) { var h = 5381; t = String(t || ''); for (var i = 0; i < t.length; i++) h = (h * 33 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  var state = blank();
  // Le brouillon est gardé à chaque retouche mais n'est plus réappliqué seul à l'ouverture :
  // un masquage oublié cachait sinon une slide pour toujours, et les mises à jour du deck
  // restaient invisibles. À l'ouverture suivante, un bandeau propose de le restaurer.
  function autosave() {
    try { localStorage.setItem('pm:draft:' + deckKey, JSON.stringify(toStored(state))); localStorage.setItem('pm:draftts:' + deckKey, String(Date.now())); } catch (e) { }
    var b = document.getElementById('pm-restore'); if (b) b.remove();
  }
  function isBlankState(st) { return !st || (!Object.keys(st.text || {}).length && !(st.masked || []).length && !Object.keys(st.opacity || {}).length && !(st.slidesHidden || []).length); }
  function sameState(a, b) { return JSON.stringify(Object.assign(blank(), a)) === JSON.stringify(Object.assign(blank(), b)); }
  // Retouches absentes de toute version enregistrée : c'est elles que la fermeture perdrait.
  function isDirty() { if (isBlankState(state)) return false; var sv = getSaves()[curVersion]; return !(curVersion && sv && sameState(sv, toStored(state))); }
  // La version chargee est ce qui identifie le client du moment. Les notes
  // s'estampillent avec, sinon celles de La Poste et celles de Bobcat finissent
  // dans le meme tas, separees par rien.
  var curVersion = '';
  try { curVersion = localStorage.getItem('pm:version:' + deckKey) || ''; } catch (e) { }
  function setVersion(name) {
    curVersion = name || '';
    try {
      if (curVersion) localStorage.setItem('pm:version:' + deckKey, curVersion);
      else localStorage.removeItem('pm:version:' + deckKey);
    } catch (e) { }
    renderSaves(); presRender(); presSyncHead();
  }
  function getSaves() { try { return JSON.parse(localStorage.getItem('pm:saves:' + deckKey) || '{}'); } catch (e) { return {}; } }
  function setSaves(o) { try { localStorage.setItem('pm:saves:' + deckKey, JSON.stringify(o)); } catch (e) { } }
  // UTF-8 safe base64 of the state -> a shareable "?pm=" link. The export
  // pipeline (and any viewer) replays it through applyState, so personalization
  // lives in the URL and is rendered headlessly without re-implementing it.
  function pmEncode(st) { return ayPmEncode(st); }
  function pmDecode(s) { return ayPmDecode(s); }
  // Le lien ne porte pas state.pub : il ne sert qu'à signaler au commercial un texte
  // mis à jour sous ses retouches, et chaque caractère allonge un lien qu'un client mail peut couper.
  function pmLink() { var st = toStored(state); delete st.pub; return location.origin + location.pathname + '?pm=' + encodeURIComponent(pmEncode(st)); }

  var mode = null, selected = null;
  function deselect() { if (selected) { selected.style.outline = ''; selected = null; } document.getElementById('pm-style').style.display = 'none'; }
  function clearEditable() { editableEls().forEach(function (el) { el.style.outline = ''; el.style.cursor = ''; el.contentEditable = 'false'; }); deselect(); }
  // HTML publié de chaque bloc, pris avant toute retouche : un texte revenu à l'identique
  // n'est pas une retouche et ne doit ni rester dans le brouillon ni rouvrir le bandeau.
  var pubHtml = new WeakMap();
  function markPub(el) { if (!pubHtml.has(el)) pubHtml.set(el, el.innerHTML); }
  function bindText(el) {
    markPub(el);
    if (el.dataset.pmBound) return; el.dataset.pmBound = '1'; var t;
    // Snapshot the text as it was when first made editable, so each edit event
    // can report what it changed from -> to (truncated for analytics).
    if (el.dataset.pmOrig === undefined) el.dataset.pmOrig = textNorm(el);
    el.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { var k = elPath(el); if (pmSameHtml(el.innerHTML, pubHtml.get(el))) { delete state.text[k]; delete state.pub[k]; } else { state.text[k] = el.innerHTML; state.pub[k] = pmHash(pubHtml.get(el)); } autosave(); track('deck_field_edit', { field: fieldName(el), slide: slideIndex(el), title: slideTitle(el.closest('.slide')), before: (el.dataset.pmOrig || '').slice(0, 500), after: (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 500) }); }, 500); });
    el.addEventListener('keydown', function (e) { e.stopPropagation(); });
    // Un collage est nettoyé tout de suite, pour que le commercial voie ce que son client verra.
    el.addEventListener('paste', function (e) {
      var h = e.clipboardData && e.clipboardData.getData('text/html'); if (!h) return;
      e.preventDefault(); document.execCommand('insertHTML', false, pmClean(h, pubHtml.get(el)));
    });
  }
  function applyMode(m) {
    mode = m; if (m === 'text') wrapBareText(); clearEditable();
    if (m === 'text') editableEls().forEach(function (el) { el.contentEditable = 'true'; el.style.outline = '2px dashed rgba(15,167,226,.9)'; el.style.outlineOffset = '2px'; el.style.cursor = 'text'; bindText(el); });
  }

  function updateHideBtn() { var b = document.getElementById('pm-hide'); if (b) b.textContent = (selected && selected.style.display === 'none') ? 'Démasquer' : 'Masquer'; }
  function selectEl(el) {
    if (!el || el === document.body || el.closest('#pm-panel')) return;
    if (selected) selected.style.outline = '';
    selected = el; el.style.outline = '2px solid ' + AY_TOKENS['gradient-green-end']; el.style.outlineOffset = '2px';
    document.getElementById('pm-style').style.display = 'block';
    document.getElementById('pm-selname').textContent = elName(el);
    var op = parseFloat(getComputedStyle(el).opacity), cur = Math.round((isNaN(op) ? 1 : op) * 100);
    document.getElementById('pm-opacity').value = cur; document.getElementById('pm-opval').textContent = cur + '%';
    updateHideBtn();
  }
  function isRow(p) { var k = Array.prototype.filter.call(p.children, function (c) { return c.offsetWidth > 0 && c.offsetHeight > 0; }); if (k.length < 2) return false; var r0 = k[0].getBoundingClientRect(), r1 = k[1].getBoundingClientRect(); return Math.abs(r0.top - r1.top) < r0.height && r1.left > r0.left + 3; }
  // Une carte se sélectionne entière : sa mise en page interne (icône à côté du texte,
  // image sous un bandeau) forme elle aussi une rangée, que isRow prendrait pour les colonnes.
  function isCard(n) { return /(^|\s)([\w-]+-card|value-detail|feature-item|tool-detail|dual-panel-grid-item)(\s|$)/.test((n.getAttribute && n.getAttribute('class')) || ''); }
  function pickBlock(el) { var slide = el.closest('.slide'); if (!slide) return el; var card = null; for (var c = el; c && c !== slide; c = c.parentElement) if (isCard(c)) card = c; if (card) return card; var n = el; while (n && n.parentElement && n !== slide) { var p = n.parentElement; if (p === slide || p.closest('#pm-panel')) break; if (isRow(p)) return n; n = p; } return el; }
  // Center remaining columns with minimal change: keep the grid, just narrow it to
  // the visible cards (at their original width) and center the group. Restore on un-hide.
  function recenterRow(row) {
    if (!row) return;
    // Une slide hors écran n'a pas de mise en page (largeur 0) : la mesure attend
    // qu'elle s'affiche, sinon la grille gardait le trou de la carte masquée.
    if (!row.offsetWidth) { row.dataset.pmRecenter = '1'; return; }
    delete row.dataset.pmRecenter;
    var grid = getComputedStyle(row).display.indexOf('grid') >= 0;
    if (row.dataset.pmGTC === undefined) {
      row.dataset.pmGTC = row.style.gridTemplateColumns || '__none__';
      row.dataset.pmJC2 = row.style.justifyContent || '__none__';
      var c0 = Array.prototype.filter.call(row.children, function (c) { return c.offsetWidth > 0; })[0];
      row.dataset.pmCardW = c0 ? c0.offsetWidth : 0;
      // nombre de colonnes d'origine : une grille 2x2 doit rester sur deux colonnes
      row.dataset.pmCols = grid ? getComputedStyle(row).gridTemplateColumns.split(' ').length : 0;
    }
    var n = Array.prototype.filter.call(row.children, function (c) { return getComputedStyle(c).display !== 'none'; }).length;
    if (grid && +row.dataset.pmCardW > 0) row.style.gridTemplateColumns = 'repeat(' + Math.max(1, Math.min(n, +row.dataset.pmCols || n)) + ', ' + row.dataset.pmCardW + 'px)';
    row.style.justifyContent = 'center';
  }
  function restoreRow(row) {
    if (!row) return;
    var anyMasked = Array.prototype.some.call(row.children, function (c) { return c.style.display === 'none'; });
    if (!anyMasked) delete row.dataset.pmRecenter;
    if (row.dataset.pmGTC === undefined) return;
    // une autre carte reste masquee : recalculer le nombre de colonnes, sinon la grille
    // reste a une colonne et les cartes reaffichees s'empilent
    if (anyMasked) { recenterRow(row); return; }
    row.style.gridTemplateColumns = row.dataset.pmGTC === '__none__' ? '' : row.dataset.pmGTC;
    row.style.justifyContent = row.dataset.pmJC2 === '__none__' ? '' : row.dataset.pmJC2;
    delete row.dataset.pmGTC; delete row.dataset.pmJC2; delete row.dataset.pmCardW; delete row.dataset.pmCols;
  }

  Array.prototype.forEach.call(slides, function (s) {
    new MutationObserver(function () { if (s.classList.contains('active')) s.querySelectorAll('[data-pm-recenter]').forEach(recenterRow); })
      .observe(s, { attributes: true, attributeFilter: ['class'] });
  });
  function maskEl(el) { var k = elPath(el); el.dataset.pmPrev = el.style.display; el.style.display = 'none'; recenterRow(el.parentElement); if (state.masked.indexOf(k) < 0) state.masked.push(k); }
  function unmaskKey(k) { var el = resolve(k); if (el) { el.style.display = el.dataset.pmPrev || ''; restoreRow(el.parentElement); } state.masked = state.masked.filter(function (x) { return x !== k; }); }

  document.addEventListener('click', function (e) {
    if (mode !== 'style' || e.target.closest('#pm-panel') || !e.target.closest('.slide')) return;
    e.preventDefault(); e.stopPropagation();
    var blk = pickBlock(e.target);
    if (selected === blk) { deselect(); return; }
    selectEl(blk);
  }, true);
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (a && !a.hasAttribute('data-no-track')) track('deck_link_click', { href: a.href, slide: slideIndex(a) }); });
  // Dwell time per slide + deck-completed. When the active slide changes we log
  // how long the PREVIOUS slide was on screen (deck_slide_time), but only if it
  // was dwelt on >= 5s: below that is a glance, not a read, so it stays out of
  // the timeline. The exact seconds ride in the event for depth analysis.
  // Reaching the last slide fires deck_completed once.
  var _curSlide = null, _curEnter = 0, _curTitle = '', _completed = false;
  // Per-session read state, built up alongside the per-slide dwell events:
  // _readMap accumulates seconds per slide across re-visits, _maxSlide is the
  // furthest slide reached, _lastReadSent dedupes the deck_read summary below.
  var _readMap = {}, _maxSlide = 0, _lastReadSent = '';
  function flushSlideTime() {
    if (_curSlide === null) return;
    var secs = Math.round((Date.now() - _curEnter) / 1000);
    // Accumulate every visit's dwell into the read map regardless of the 5s
    // threshold below, the deck_read summary needs the true total even if no
    // single visit counts as a "read" on its own.
    if (secs > 0) _readMap[_curSlide] = (_readMap[_curSlide] || 0) + secs;
    // Only log slides the visitor actually read (>= 5s), so quick glances and
    // fly-through navigation don't flood the session timeline with events.
    if (secs >= 5 && secs < 3600) track('deck_slide_time', { slide: _curSlide + 1, title: _curTitle, seconds: secs });
  }
  // Session-level "how much of this deck did they actually read" summary, sent
  // once per meaningful change on tab-hide/close rather than per slide.
  function readSummary() {
    var slidesSeen = 0, total = 0, top = 0, topSecs = 0;
    for (var k in _readMap) {
      if (!_readMap.hasOwnProperty(k)) continue;
      var v = _readMap[k];
      if (v >= 2) slidesSeen++;
      total += v;
      if (v > topSecs) { topSecs = v; top = +k; }
    }
    if (total > 3600) total = 3600;
    // Le temps réel passé sur CHAQUE slide, pas seulement leur nombre. Le
    // compteur les tenait déjà toutes, sans seuil, et les jetait au moment de
    // l'envoi : un rapport pouvait donc dire combien de slides avaient retenu
    // le lecteur, jamais lesquelles ni combien de temps. Format compact
    // « 1:5,2:12 », les slides sans temps sont absentes. La colonne de la base
    // accepte 500 caractères, un deck de quarante slides en occupe environ 200,
    // et la coupure protège un deck hors norme sans casser le reste.
    var parts = [];
    for (var k2 in _readMap) {
      if (_readMap.hasOwnProperty(k2) && _readMap[k2] > 0) parts.push([+k2 + 1, _readMap[k2]]);
    }
    parts.sort(function (a, b) { return a[0] - b[0]; });
    var perSlide = parts.map(function (p) { return p[0] + ':' + p[1]; }).join(',');
    if (perSlide.length > 480) perSlide = perSlide.slice(0, perSlide.lastIndexOf(',', 480));
    return {
      max_slide: _maxSlide + 1,
      slides_seen: slidesSeen,
      total_slides: slides.length,
      pct_read: Math.round(100 * slidesSeen / Math.max(1, pmVisibleTotal())),
      seconds_total: total,
      top_slide: top + 1,
      top_seconds: topSecs,
      slides: perSlide
    };
  }
  function sendReadSummary() {
    var summary = readSummary();
    // A sub-second visibility flip has nothing to say: skip empty summaries.
    if (!summary.seconds_total && !summary.slides_seen) return;
    var snap = JSON.stringify(summary);
    if (snap === _lastReadSent) return;
    _lastReadSent = snap;
    track('deck_read', summary);
  }
  function onSlideActive(s, i) {
    if (_curSlide === i) return;
    flushSlideTime();
    _curSlide = i; _curEnter = Date.now(); _curTitle = slideTitle(s);
    if (i > _maxSlide) _maxSlide = i;
    if (i === pmSeek(slides.length - 1, -1) && !_completed) { _completed = true; track('deck_completed', { slides: slides.length }); }
  }
  slides.forEach(function (s, i) { new MutationObserver(function () { if (s.classList.contains('active')) onSlideActive(s, i); }).observe(s, { attributes: true, attributeFilter: ['class'] }); });
  // Seed the tracker with the slide already active at load: the observers only
  // fire on a class CHANGE, so without this the first slide's dwell is
  // invisible until the visitor navigates once (most client opens never do).
  function seedActiveSlide() { slides.forEach(function (s, i) { if (s.classList.contains('active') && _curSlide !== i) { _curSlide = i; _curEnter = Date.now(); _curTitle = slideTitle(s); if (i > _maxSlide) _maxSlide = i; } }); }
  seedActiveSlide();
  // Flush the final slide's time when the tab is hidden or closed, then send
  // the deck_read summary (Umami's tracker uses keepalive, so this is safe on
  // pagehide too). Coming back re-arms the dwell clock on the current slide,
  // otherwise the rest of the visit would go uncounted until a navigation.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { flushSlideTime(); _curSlide = null; sendReadSummary(); }
    else if (document.visibilityState === 'visible' && _curSlide === null) seedActiveSlide();
  });
  window.addEventListener('pagehide', function () { flushSlideTime(); sendReadSummary(); });

  function sec(id, icon, title, extra, body) { return '<div class="pm-acc" data-sec="' + id + '"><div class="pm-achead">' + icon + ' <span>' + title + '</span>' + (extra || '') + ICO('<path d="m6 9 6 6 6-6"/>', 16) + '</div><div class="pm-acbody">' + body + '</div></div>'; }
  var panel = document.createElement('div'); panel.id = 'pm-panel';
  panel.innerHTML =
    '<div class="pm-h" id="pm-drag">' + ICON.grip + ' Personnalisation</div><div class="pm-body">' +
    sec('text', ICON.type, 'Texte', '', '<div class="pm-hint">Cliquez un texte (titre, chiffre, description) et tapez. Sélectionnez un passage pour le mettre en forme.</div>' +
      '<div class="pm-fmt">' +
      '<button data-cmd="bold" title="Gras (Cmd+B)">' + ICON.bold + '</button>' +
      '<button data-cmd="italic" title="Italique (Cmd+I)">' + ICON.italic + '</button>' +
      '<button data-cmd="underline" title="Souligné (Cmd+U)">' + ICON.underline + '</button>' +
      '<button data-cmd="removeFormat" title="Effacer la mise en forme">' + ICON.clearFmt + '</button>' +
      '</div>') +
    sec('visual', ICON.contrast, 'Visuel', '',
      '<div class="pm-hint">Cliquez un bloc (colonne, carte, image).</div>' +
      '<div id="pm-style"><div class="pm-elname">Élément : <b id="pm-selname">—</b></div>' +
      '<div class="pm-row2"><button id="pm-hide" class="pm-mini">Masquer</button><button id="pm-deselect" class="pm-mini">Désélectionner</button></div>' +
      '<div class="pm-oprow"><span class="pm-oplab">Opacité</span><input type="range" id="pm-opacity" min="0" max="100" value="100"><span id="pm-opval">100%</span></div></div>' +
      '<div id="pm-maskedwrap"><div class="pm-modhd">Éléments masqués</div><div id="pm-masked"></div></div>') +
    sec('slides', ICON.layers, 'Slides', '<span id="pm-count" class="pm-count"></span>',
      '<div class="pm-sbulk"><label class="pm-sall"><input type="checkbox" id="pm-sbulk-all" class="pm-schk"><span id="pm-sbulk-alllab">Tout sélectionner</span></label><button id="pm-sbulk-hide" class="pm-mini" disabled>Masquer</button><button id="pm-sbulk-show" class="pm-mini" disabled>Afficher</button></div>' +
      '<div id="pm-slides"></div>') +
    sec('versions', ICON.save, 'Versions', '',
      '<div class="pm-hint">Sauvegardez vos modifications sous un nom. Le deck se rouvre toujours tel que publié ; des retouches non enregistrées vous sont proposées à l\'ouverture suivante.</div>' +
      '<div class="pm-vrow"><input id="pm-vname" placeholder="Nom de la version" /><button id="pm-vsave" class="pm-mini">Enregistrer</button></div>' +
      '<div id="pm-saves"></div><button id="pm-vreset" class="pm-mini pm-reset">Réinitialiser le deck</button>') +
    sec('events', ICON.activity, 'Évènements (GA4)', '', '<div id="pm-log" class="pm-log"></div>') +
    '</div>';
  panel.style.display = 'none';
  document.body.appendChild(panel);
  // keystrokes inside the panel (e.g. typing a version name) must not reach the deck's nav
  panel.addEventListener('keydown', function (e) { e.stopPropagation(); });
  panel.addEventListener('keyup', function (e) { e.stopPropagation(); });

  var css = document.createElement('style');
  css.textContent =
    // Garde : le panneau sert TOUS les decks, donc aucune feuille de style de deck ne doit
    // l'atteindre (un .pm-mini de deck avait sorti les boutons de la liste des slides).
    // Specificite d'un id seul : toute regle du moteur, toujours ancree sur #pm-panel PLUS une
    // classe ou une balise, passe devant ; toute regle de deck sans id passe derriere. Les SVG
    // gardent leurs attributs de presentation, et le * global de slides.css est repris.
    '#pm-panel :where(:not(svg, svg *)){all:revert;margin:0;padding:0;box-sizing:border-box}' +
    '#pm-panel{position:fixed;top:14px;right:14px;width:300px;max-height:92vh;flex-direction:column;z-index:99999;background:' + AY_TOKENS['tint-white'] + ';border-radius:16px;box-shadow:0 18px 50px rgba(2,30,60,.32);font-family:system-ui,Arial,sans-serif;font-size:13px;color:' + AY_TOKENS['ui-ink'] + ';border:1px solid rgba(0,61,121,.08);overflow:hidden}' +
    '#pm-restore{position:fixed;bottom:58px;left:50%;transform:translateX(-50%);z-index:100000;display:flex;align-items:center;gap:10px;background:' + AY_TOKENS['ui-navy'] + ';color:' + AY_TOKENS['tint-white'] + ';font-family:system-ui,Arial,sans-serif;font-size:13px;font-weight:600;padding:9px 10px 9px 16px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.28)}'
    + '#pm-restore button{font:inherit;font-size:12px;border:0;border-radius:8px;padding:6px 12px;cursor:pointer;background:' + AY_TOKENS['tint-white'] + ';color:' + AY_TOKENS['ui-navy'] + '}#pm-restore button[data-r="0"]{background:transparent;color:' + AY_TOKENS['tint-white'] + ';box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}' +
    '.pm-toast{position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(10px);z-index:100000;background:' + AY_TOKENS['ui-navy'] + ';color:' + AY_TOKENS['tint-white'] + ';font-family:system-ui,Arial,sans-serif;font-size:13px;font-weight:600;padding:11px 20px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.28);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}.pm-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}' +
    '.pm-ovl{position:fixed;inset:0;z-index:100000;background:rgba(8,24,44,.45);display:flex;align-items:center;justify-content:center;font-family:system-ui,Arial,sans-serif}.pm-dlg{background:' + AY_TOKENS['tint-white'] + ';border-radius:16px;padding:22px;max-width:340px;box-shadow:0 24px 70px rgba(0,0,0,.32)}.pm-dlg-msg{font-size:14px;color:' + AY_TOKENS['ui-ink'] + ';margin-bottom:18px;line-height:1.5}.pm-dlg-btns{display:flex;gap:10px;justify-content:flex-end}.pm-dlg button{font-size:13px;font-weight:700;border-radius:9px;padding:9px 18px;cursor:pointer;border:0}.pm-dlg-cancel{background:' + AY_TOKENS['ui-mist-1'] + ';color:' + AY_TOKENS['ui-slate-dark'] + '}.pm-dlg-ok{background:' + AY_TOKENS['ui-red'] + ';color:' + AY_TOKENS['tint-white'] + '}.pm-dlg-input{width:100%;box-sizing:border-box;border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:9px;padding:10px 12px;font-size:14px;margin-bottom:16px;font-family:inherit}.pm-dlg-input:focus{outline:none;border-color:' + AY_TOKENS['gradient-blue-start'] + '}.pm-dlg-go{background:' + AY_TOKENS['gradient-blue-start'] + '!important;color:' + AY_TOKENS['tint-white'] + '!important}.pm-share{max-width:400px;padding:26px;text-align:left}.pm-share-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,' + AY_TOKENS['blue-primary'] + ',' + AY_TOKENS['gradient-green-end'] + ');color:' + AY_TOKENS['tint-white'] + ';margin-bottom:15px}.pm-dlg-title{font-size:17px;font-weight:800;color:' + AY_TOKENS['ui-navy-title'] + ';margin-bottom:6px}.pm-dlg-sub{font-size:13px;color:' + AY_TOKENS['ui-slate'] + ';line-height:1.5;margin-bottom:16px}.pm-dlg-go:hover{filter:brightness(1.06)}.pm-dlg-cancel:hover{background:' + AY_TOKENS['ui-mist-2'] + '}.pm-ac-wrap{position:relative;margin-bottom:16px}.pm-ac-wrap .pm-dlg-input{margin-bottom:0}.pm-ac{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:2;background:' + AY_TOKENS['tint-white'] + ';border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:10px;box-shadow:0 14px 32px rgba(8,24,44,.18);max-height:236px;overflow:auto;display:none}.pm-ac.on{display:block}.pm-ac-item{padding:9px 12px;cursor:pointer;border-bottom:1px solid ' + AY_TOKENS['ui-mist-1'] + ';font-size:14px;line-height:1.35;color:' + AY_TOKENS['ui-ink'] + '}.pm-ac-item:last-child{border-bottom:0}.pm-ac-item.hi,.pm-ac-item:hover{background:' + AY_TOKENS['ui-mist-4'] + '}.pm-ac-sub{display:block;font-size:12px;color:' + AY_TOKENS['ui-slate-sub'] + ';margin-top:1px}' +
    '#pm-panel .pm-h{font-weight:800;font-size:14px;padding:13px 16px;display:flex;gap:8px;align-items:center;cursor:grab;background:linear-gradient(135deg,' + AY_TOKENS['ui-navy'] + ',' + AY_TOKENS['gradient-green-end'] + ');color:' + AY_TOKENS['tint-white'] + ';user-select:none}' +
    '#pm-panel .pm-body{overflow:auto}#pm-panel .pm-acc{border-top:1px solid ' + AY_TOKENS['ui-mist-3'] + '}' +
    '#pm-panel .pm-achead{display:flex;align-items:center;gap:9px;padding:12px 16px;cursor:pointer;font-weight:700;font-size:13px;user-select:none}#pm-panel .pm-achead:hover{background:' + AY_TOKENS['ui-mist-6'] + '}#pm-panel .pm-acc.open>.pm-achead{color:' + AY_TOKENS['gradient-green-end'] + '}' +
    '#pm-panel .pm-achead .pm-count{margin-left:6px;color:' + AY_TOKENS['gradient-green-end'] + ';font-weight:700;font-size:11px}#pm-panel .pm-achead>svg:last-of-type{margin-left:auto;transition:transform .2s;opacity:.5}#pm-panel .pm-acc.open .pm-achead>svg:last-of-type{transform:rotate(180deg)}' +
    '#pm-panel .pm-acbody{display:none;padding:2px 0 12px}#pm-panel .pm-acc.open .pm-acbody{display:block}' +
    '#pm-panel .pm-hint{font-size:11.5px;color:' + AY_TOKENS['ui-slate-hint'] + ';font-style:italic;padding:0 16px 6px}' +
    '#pm-panel #pm-style{display:none;padding:0 16px}#pm-panel .pm-elname{font-size:11px;color:' + AY_TOKENS['ui-slate-label'] + ';margin:6px 0}' +
    '#pm-panel .pm-fmt{display:flex;gap:6px;padding:2px 16px 12px}'
    + '#pm-panel .pm-fmt button{display:flex;align-items:center;justify-content:center;width:34px;height:30px;background:' + AY_TOKENS['tint-white'] + ';border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:8px;cursor:pointer;color:' + AY_TOKENS['ui-slate-dark'] + '}'
    + '#pm-panel .pm-fmt button:hover:not(:disabled):not(.on){border-color:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['gradient-blue-start'] + '}'
    + '#pm-panel .pm-fmt button.on{background:' + AY_TOKENS['gradient-blue-start'] + ';border-color:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['tint-white'] + '}'
    + '#pm-panel .pm-fmt button:disabled{opacity:.4;cursor:default}' +
    '#pm-panel .pm-row2{display:flex;gap:8px;margin:2px 0 8px}' +
    '#pm-panel .pm-mini{font-size:11.5px;background:' + AY_TOKENS['tint-white'] + ';border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:8px;padding:7px 11px;cursor:pointer;color:' + AY_TOKENS['ui-slate-dark'] + ';font-weight:600}#pm-panel .pm-mini:hover{border-color:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['gradient-blue-start'] + '}' +
    '#pm-panel .pm-oprow{display:flex;align-items:center;gap:8px}#pm-panel .pm-oplab{font-size:11px;color:' + AY_TOKENS['ui-slate-label'] + '}#pm-panel #pm-opacity{flex:1}#pm-panel #pm-opval{width:42px;text-align:right;font-weight:700}' +
    '#pm-panel #pm-maskedwrap{display:none;padding:6px 16px 0}#pm-panel .pm-modhd{font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;color:' + AY_TOKENS['ui-slate-hint'] + ';font-weight:700;margin-bottom:4px}#pm-panel .pm-modrow{display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:3px 0;gap:8px}#pm-panel .pm-modrow span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#pm-panel .pm-vactive{background:' + AY_TOKENS['ui-mist-7'] + ';border-radius:8px;padding:3px 8px;margin:0 -8px}#pm-panel .pm-vactive .pm-vname-txt{color:' + AY_TOKENS['ui-blue-active'] + '}' +
    '#pm-panel .pm-vrow{display:flex;gap:8px;padding:0 16px 8px}#pm-panel #pm-vname{flex:1;border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:8px;padding:7px 10px;font-size:12px}#pm-panel #pm-saves{padding:0 16px}#pm-panel .pm-reset{margin:8px 16px 0;color:' + AY_TOKENS['ui-red'] + ';border-color:' + AY_TOKENS['ui-red-border'] + '}' +
    '#pm-panel #pm-slides{display:flex;flex-direction:column;gap:1px;max-height:200px;overflow:auto;padding:0 8px}#pm-panel .pm-srow{display:flex;gap:8px;align-items:center;font-size:12px;padding:4px 8px;border-radius:7px;cursor:pointer}#pm-panel .pm-srow:hover{background:' + AY_TOKENS['ui-mist-5'] + '}#pm-panel .pm-srow.pm-active{background:' + AY_TOKENS['ui-mist-7'] + ';font-weight:600}#pm-panel .pm-srow.pm-hidden .pm-sname{opacity:.4;text-decoration:line-through}#pm-panel .pm-eye{cursor:pointer;display:inline-flex}#pm-panel .pm-schk{margin:0;cursor:pointer;flex:none}' +
    '#pm-panel .pm-sbulk{display:flex;gap:6px;align-items:center;padding:4px 8px 8px}#pm-panel .pm-sall{display:flex;align-items:center;gap:8px;margin:0 auto 0 8px;font-size:12px;cursor:pointer;white-space:nowrap}#pm-panel .pm-sbulk .pm-mini{padding:5px 9px;font-size:11px}#pm-panel .pm-sbulk .pm-mini:disabled{opacity:.4;cursor:not-allowed}' +
    '#pm-panel .pm-log{background:' + AY_TOKENS['ui-log-bg'] + ';color:' + AY_TOKENS['ui-log-text'] + ';border-radius:10px;margin:0 16px;padding:9px;font-family:ui-monospace,monospace;font-size:11px;line-height:1.5;max-height:200px;overflow:auto}#pm-panel .pm-log-line{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-bottom:1px solid rgba(255,255,255,.06);padding:2px 0}' +
    '#pm-panel svg{vertical-align:-2px;flex:none}#pm-panel .pm-h svg{opacity:.85}#pm-panel .pm-modrow svg{margin-right:3px}#pm-panel .pm-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:' + AY_TOKENS['gradient-blue-start'] + ';margin-right:7px;vertical-align:1px}';
  document.head.appendChild(css);

  function renderMasked() {
    var wrap = document.getElementById('pm-maskedwrap'), box = document.getElementById('pm-masked');
    box.innerHTML = ''; wrap.style.display = state.masked.length ? 'block' : 'none';
    state.masked.forEach(function (k) { var el = resolve(k); var r = document.createElement('div'); r.className = 'pm-modrow'; r.innerHTML = '<span>' + ICON.eyeOff + ' ' + pmAttr(elName(el, k)) + '</span><button class="pm-mini" data-k="' + pmAttr(k) + '">Démasquer</button>'; box.appendChild(r); });
  }
  var list = document.getElementById('pm-slides');
  var sbulkHide = document.getElementById('pm-sbulk-hide'), sbulkShow = document.getElementById('pm-sbulk-show'), sbulkAll = document.getElementById('pm-sbulk-all');
  var sLastChecked = null; // pour l'etendue au clic Maj
  function updateCount() { var v = Array.prototype.filter.call(slides, function (s) { return s.dataset.pmHidden !== '1'; }).length; document.getElementById('pm-count').textContent = v + '/' + slides.length; }
  function getCheckedSlideIndices() { return Array.prototype.map.call(list.querySelectorAll('.pm-schk:checked'), function (c) { return +c.dataset.i; }); }
  // Masquer et Afficher sont contextuels : chacun ne s'allume que si au moins
  // une slide cochee peut encore changer dans ce sens.
  function updateBulkBar() {
    var idxs = getCheckedSlideIndices(), n = idxs.length;
    var anyHidden = idxs.some(function (i) { return slides[i].dataset.pmHidden === '1'; });
    sbulkHide.disabled = !idxs.some(function (i) { return slides[i].dataset.pmHidden !== '1'; }); sbulkShow.disabled = !anyHidden; sbulkAll.checked = n > 0 && n === slides.length; document.getElementById('pm-sbulk-alllab').textContent = sbulkAll.checked ? 'Tout désélectionner' : 'Tout sélectionner'; sbulkAll.indeterminate = n > 0 && n < slides.length; }
  // Le numero affiche ET la ligne active viennent tous les deux d'une seule
  // source (pmDisplayIndex, currentSlide) : jamais de decalage avec le bandeau.
  function renderSlides() {
    var checked = {};
    Array.prototype.forEach.call(list.querySelectorAll('.pm-schk:checked'), function (c) { checked[c.dataset.i] = true; });
    list.innerHTML = '';
    slides.forEach(function (s, i) {
      var hidden = s.dataset.pmHidden === '1';
      var num = hidden ? '' : pmDisplayIndex(i);
      var r = document.createElement('div');
      r.className = 'pm-srow' + (hidden ? ' pm-hidden' : '') + (i === currentSlide ? ' pm-active' : '');
      r.dataset.i = i;
      r.innerHTML = '<input type="checkbox" class="pm-schk" data-i="' + i + '"' + (checked[i] ? ' checked' : '') + '>' +
        '<span class="pm-eye" data-i="' + i + '">' + (hidden ? ICON.eyeOff : ICON.eye) + '</span>' +
        '<span class="pm-sname">' + (hidden ? '' : num + '. ') + (s.dataset.chapter || 'slide') + '</span>';
      list.appendChild(r);
    });
    updateCount();
    updateBulkBar();
  }
  // Suit la navigation (clavier compris) sans reconstruire la liste, pour
  // garder la selection de cases intacte.
  function syncActiveRow() { Array.prototype.forEach.call(list.children, function (r, i) { r.classList.toggle('pm-active', i === currentSlide); }); }
  pmSlidesPanelSync = syncActiveRow;
  // La selection est un etat d'interface, elle ne survit pas a l'action.
  function clearSelection() { Array.prototype.forEach.call(list.querySelectorAll('.pm-schk:checked'), function (c) { c.checked = false; }); sLastChecked = null; }
  function bulkSetHidden(hide) {
    var idxs = getCheckedSlideIndices(); if (!idxs.length) return;
    // Un deck sans aucune slide visible n'a plus rien a montrer : si le lot
    // les masquerait toutes, la slide affichee reste visible.
    var visibleLeft = Array.prototype.filter.call(slides, function (s, i) { return s.dataset.pmHidden !== '1' && idxs.indexOf(i) === -1; }).length;
    if (hide && !visibleLeft) idxs = idxs.filter(function (i) { return i !== currentSlide; });
    idxs.forEach(function (i) {
      slides[i].dataset.pmHidden = hide ? '1' : '';
      track(hide ? 'deck_slide_hidden' : 'deck_slide_shown', { slide: i + 1, title: slideTitle(slides[i]), chapter: slides[i].dataset.chapter || '' });
    });
    state.slidesHidden = Array.prototype.filter.call(slides, function (s) { return s.dataset.pmHidden === '1'; }).map(function (s) { return Array.prototype.indexOf.call(slides, s); });
    clearSelection();
    // Si la slide affichee vient d'etre masquee, on la quitte tout de suite.
    var t = pmSeek(currentSlide, 1); if (t === -1) t = pmSeek(currentSlide, -1); if (t !== -1) currentSlide = t;
    updateSlide(); renderSlides(); autosave();
  }
  sbulkHide.addEventListener('click', function () { bulkSetHidden(true); });
  sbulkShow.addEventListener('click', function () { bulkSetHidden(false); });
  sbulkAll.addEventListener('change', function () {
    var on = sbulkAll.checked;
    Array.prototype.forEach.call(list.querySelectorAll('.pm-schk'), function (c) { c.checked = on; });
    sLastChecked = null; updateBulkBar();
  });
  function renderSaves() {
    var box = document.getElementById('pm-saves'), o = getSaves(); box.innerHTML = '';
    Object.keys(o).forEach(function (name) {
      var r = document.createElement('div');
      r.className = 'pm-modrow' + (name === curVersion ? ' pm-vactive' : '');
      r.innerHTML = '<span>' + ICON.save + ' <b class="pm-vname-txt"></b></span><span><button class="pm-mini" data-load="' + pmAttr(name) + '">Charger</button> <button class="pm-mini" data-del="' + pmAttr(name) + '">✕</button></span>';
      r.querySelector('.pm-vname-txt').textContent = name;
      box.appendChild(r);
    });
  }

  // Retourne les retouches posées sur un texte que le deck a changé depuis (le début du
  // texte d'origine dans la clé, ou l'empreinte state.pub), pour que l'appelant le dise.
  // opts.noSave : un lien ?pm= s'affiche sans écraser le brouillon du commercial.
  function keyFp(k) { var a = k.indexOf('|'), b = a < 0 ? -1 : k.indexOf('|', a + 1); return b < 0 ? null : k.slice(b + 1); }
  function applyState(st, opts) {
    opts = opts || {};
    state = Object.assign(blank(), st || {});
    state.slidesHidden = (state.slidesHidden || []).map(function (k) { if (typeof k === 'number') return k; var sl = slideByKey(k); return sl ? Array.prototype.indexOf.call(slides, sl) : -1; }).filter(function (i) { return i >= 0; });
    // Chaque clé, même d'avant 2026-09-29, est résolue AVANT de poser le moindre texte puis
    // réécrite au format par nom : l'empreinte se calcule sur le texte d'origine, et une
    // retouche faite ensuite retombe sur la même clé. Une clé introuvable est abandonnée.
    var ref = {}; function at(k) { if (!(k in ref)) { var el = resolve(k); ref[k] = el ? { el: el, k: elPath(el) } : null; } return ref[k]; }
    var tx = {}, op = {}, mk = [], pb = {}, stale = [];
    Object.keys(state.text).forEach(function (k) {
      var r = at(k); if (!r) return; tx[r.k] = state.text[k];
      if (state.pub[k] !== undefined) pb[r.k] = state.pub[k];
      var fp = keyFp(k); if ((fp !== null && fp !== keyFp(r.k)) || (state.pub[k] !== undefined && (markPub(r.el), state.pub[k] !== pmHash(pubHtml.get(r.el))))) stale.push(r.el);
    });
    Object.keys(state.opacity).forEach(function (k) { var r = at(k); if (r) op[r.k] = state.opacity[k]; });
    state.masked.forEach(function (k) { var r = at(k); if (r && mk.indexOf(r.k) < 0) mk.push(r.k); });
    state.text = tx; state.opacity = op; state.masked = mk; state.pub = pb;
    Object.keys(ref).forEach(function (k) { var r = ref[k]; if (r && tx[r.k] !== undefined && r.el.dataset.pmOrig === undefined) r.el.dataset.pmOrig = textNorm(r.el); });
    Object.keys(state.text).forEach(function (k) { var el = resolve(k); if (!el) return; markPub(el); if (pmSameHtml(state.text[k], pubHtml.get(el))) { delete state.text[k]; return; } el.innerHTML = state.text[k] = pmClean(state.text[k], pubHtml.get(el)); bindText(el); });
    Object.keys(state.opacity).forEach(function (k) { var el = resolve(k); if (el) { el.style.setProperty('animation', 'none', 'important'); el.style.setProperty('opacity', state.opacity[k] / 100, 'important'); } });
    state.masked.forEach(function (k) { var el = resolve(k); if (el && el.style.display !== 'none') { el.dataset.pmPrev = el.style.display; el.style.display = 'none'; recenterRow(el.parentElement); } });
    state.slidesHidden.forEach(function (i) { if (slides[i]) slides[i].dataset.pmHidden = '1'; });
    renderMasked(); renderSlides(); if (!opts.noSave) autosave();
    // Compteur et slide courante suivent les slides masquées par l'état posé.
    goToSlide(currentSlide);
    return stale;
  }
  // Bandeau d'information, même place et même style que celui de restauration.
  function pmNotice(msg) {
    var old = document.getElementById('pm-restore'); if (old) old.remove();
    var b = document.createElement('div'); b.id = 'pm-restore'; b.className = 'pm-restore';
    b.innerHTML = '<span></span><button data-r="0">OK</button>';
    b.querySelector('span').textContent = msg;
    b.querySelector('button').addEventListener('click', function () { b.remove(); });
    document.body.appendChild(b);
  }
  function noticeStale(stale) {
    if (!stale || !stale.length) return;
    var nums = stale.map(function (el) { var r = slideIndex(el); return r ? shownNum(r - 1) : 0; }).filter(function (n, i, a) { return n && a.indexOf(n) === i; }).sort(function (a, b) { return a - b; });
    pmNotice(stale.length + (stale.length > 1 ? ' retouches portent' : ' retouche porte') + ' sur un texte que le deck a mis à jour depuis' + (nums.length ? ' (slide' + (nums.length > 1 ? 's ' : ' ') + nums.join(', ') + ')' : '') + ', à relire.');
  }

  // ---- notes (retours terrain saisis pendant un rendez-vous) ----
  // Gardées par deck à côté du brouillon de personnalisation, puis reprises
  // dans le journal de retours de l'offre. Volontairement anonymes : une note
  // porte la slide visée, jamais qui l'a écrite.
  function getNotes() { try { return JSON.parse(localStorage.getItem('pm:notes:' + deckKey) || '[]'); } catch (e) { return []; } }
  function setNotes(a) { try { localStorage.setItem('pm:notes:' + deckKey, JSON.stringify(a)); } catch (e) { } }
  function activeSlide() { return document.querySelector('.slide.active') || slides[0]; }
  // Une note n'est pas une retouche, elle ne vit donc pas dans le panneau de
  // personnalisation. Elle vit dans une fenetre separee, gardee sur l'ecran du
  // commercial pendant que le client voit l'onglet du deck : partager un onglet
  // ou une fenetre, plutot que tout l'ecran, suffit a la garder privee, meme
  // sans second ecran. Aucun apercu de slide ici, le deck du client garde donc
  // sa taille, et rien n'est reserve aux slides qui n'ont pas de note.
  var pmWin = null, pmTick = null;
  // Habillage repris du panneau de personnalisation : meme degrade d'en-tete,
  // memes boutons, memes cartes, pour que la fenetre de notes ne ressemble pas
  // a une page a part.
  var PRES_CSS = '*{box-sizing:border-box}'
    + 'body{margin:0;font-family:system-ui,Arial,sans-serif;font-size:13px;color:' + AY_TOKENS['ui-ink'] + ';background:' + AY_TOKENS['tint-white'] + ';display:flex;flex-direction:column;height:100vh;overflow:hidden}'
    + '.hd{background:linear-gradient(135deg,' + AY_TOKENS['ui-navy'] + ',' + AY_TOKENS['gradient-green-end'] + ');color:' + AY_TOKENS['tint-white'] + ';padding:13px 16px;display:flex;gap:9px;align-items:flex-start}'
    + '.hd svg{flex:none;margin-top:1px;opacity:.9}.hd b{font-weight:800;font-size:14px;display:block;line-height:1.2}'
    + '.hd span{font-size:11.5px;opacity:.88;display:block;margin-top:3px;line-height:1.35}'
    + '.vbar{background:' + AY_TOKENS['ui-mist-7'] + ';color:' + AY_TOKENS['ui-blue-active'] + ';font-size:11.5px;font-weight:700;padding:7px 16px;border-bottom:1px solid ' + AY_TOKENS['ui-mist-16'] + '}'
    + '.ngroup{font-size:10.5px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:' + AY_TOKENS['ui-slate-hint'] + ';margin:14px 0 7px;grid-column:1/-1}'
    + '.ngroup:first-child{margin-top:2px}'
    + '.ngroup.on{color:' + AY_TOKENS['ui-blue-active'] + '}'
    + '.bd{flex:1;overflow:auto;padding:14px 16px}'
    + 'textarea{width:100%;min-height:96px;border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:10px;padding:9px 11px;font:inherit;font-size:13px;line-height:1.45;resize:vertical;color:' + AY_TOKENS['ui-ink'] + '}'
    + 'textarea:focus{outline:none;border-color:' + AY_TOKENS['gradient-blue-start'] + '}'
    // Deux onglets plutot qu'une case a cocher : le type se voit, et chacun
    // porte deja la couleur que la note aura une fois posee.
    + '.seg{display:flex;gap:6px;margin:10px 0 11px}'
    + '.seg button{flex:1;border:1px solid ' + AY_TOKENS['ui-border-soft'] + ';background:' + AY_TOKENS['tint-white'] + ';border-radius:9px;padding:8px 6px;font:inherit;font-size:12px;font-weight:600;color:' + AY_TOKENS['ui-slate'] + ';cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}'
    + '.seg button .dot{width:9px;height:9px;border-radius:2px;flex:none}'
    + '.seg button[data-t="slide"] .dot{background:' + AY_TOKENS['ui-note-yellow'] + '}.seg button[data-t="gen"] .dot{background:' + AY_TOKENS['ui-note-dot-gen'] + '}'
    + '.seg button.on[data-t="slide"]{background:' + AY_TOKENS['ui-note-yellow-soft'] + ';border-color:' + AY_TOKENS['ui-note-yellow-border'] + ';color:' + AY_TOKENS['ui-note-yellow-text'] + '}'
    + '.seg button.on[data-t="gen"]{background:' + AY_TOKENS['ui-note-blue-soft'] + ';border-color:' + AY_TOKENS['ui-note-blue-border'] + ';color:' + AY_TOKENS['ui-note-blue-text'] + '}'
    + '.go{width:100%;padding:11px;border:0;border-radius:10px;background:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['tint-white'] + ';font-weight:700;font-size:13px;cursor:pointer}'
    + '.go:hover{background:' + AY_TOKENS['ui-blue-hover'] + '}'
    + '.hint{font-size:11.5px;color:' + AY_TOKENS['ui-slate-hint'] + ';font-style:italic;margin:14px 0 8px}'
    // Des carres, comme un pense-bete, deux par rangee.
    // Colonnes qui se multiplient avec la largeur plutot que deux qui s'etirent :
    // un carre de 500 px de cote pour trois mots n'est pas un pense-bete.
    + '#p-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}'
    + '.nrow{position:relative;aspect-ratio:1;max-height:210px;display:flex;flex-direction:column;border-radius:3px;padding:10px 11px 14px;box-shadow:0 2px 7px rgba(60,50,10,.16);cursor:pointer}'
    + '.nrow.gen{cursor:default}'
    + '.nrow::after{content:"";position:absolute;right:0;bottom:0;width:0;height:0;border-style:solid;border-width:0 0 15px 15px;border-color:transparent transparent ' + AY_TOKENS['tint-white'] + ' transparent}'
    + '.nrow.slide{background:' + AY_TOKENS['ui-note-yellow-soft'] + '}.nrow.slide .nmeta{color:' + AY_TOKENS['ui-note-yellow-meta'] + '}.nrow.slide .ntxt{color:' + AY_TOKENS['ui-note-yellow-text-dark'] + '}'
    + '.nrow.gen{background:' + AY_TOKENS['ui-note-blue-soft'] + '}.nrow.gen .nmeta{color:' + AY_TOKENS['ui-note-blue-text'] + '}.nrow.gen .ntxt{color:' + AY_TOKENS['ui-note-blue-text-dark'] + '}'
    + '.nmeta{font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;font-weight:700;margin-bottom:5px;padding-right:22px}'
    + '.ntxt{font-size:12.5px;white-space:pre-wrap;line-height:1.4;overflow:auto;flex:1}'
    + '.ndel{position:absolute;top:7px;right:7px;background:rgba(60,50,10,.10);border:0;border-radius:6px;color:' + AY_TOKENS['ui-note-delete'] + ';padding:2px 6px;line-height:1;cursor:pointer;font-size:11px;font-family:inherit}'
    + '.ndel:hover{background:rgba(192,57,43,.16);color:' + AY_TOKENS['ui-red'] + '}'
    + '.ndel.arm{background:' + AY_TOKENS['ui-red'] + ';color:' + AY_TOKENS['tint-white'] + ';font-weight:700;padding:2px 8px}'
    + '.ft{border-top:1px solid ' + AY_TOKENS['ui-mist-3'] + ';background:' + AY_TOKENS['ui-mist-8'] + ';padding:11px 16px}'
    + '.ft button{width:100%;font-size:12.5px;background:' + AY_TOKENS['tint-white'] + ';border:1px solid ' + AY_TOKENS['ui-border'] + ';border-radius:9px;padding:10px;cursor:pointer;color:' + AY_TOKENS['ui-slate-dark'] + ';font-weight:600;display:flex;align-items:center;justify-content:center;gap:7px;font-family:inherit}'
    + '.ft button:hover{border-color:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['gradient-blue-start'] + '}.ft svg{flex:none}'
    + '.ft button:disabled{opacity:.45;cursor:default;border-color:' + AY_TOKENS['ui-mist-9'] + ';color:' + AY_TOKENS['ui-slate-disabled'] + '}';
  var noteType = 'slide';
  function presBody() {
    return '<div class="hd">' + ICON.note + '<div><b id="p-slide">Slide</b><span id="p-title"></span></div></div>'
      + '<div class="vbar" id="p-version"></div>'
      + '<div class="bd"><textarea id="p-text" placeholder="' + "Ce que dit le client, ce qu'il faut changer..." + '"></textarea>'
      + '<div class="seg"><button data-t="slide"><span class="dot"></span>Cette slide</button>'
      + '<button data-t="gen"><span class="dot"></span>' + "Générale" + '</button></div>'
      + '<button class="go" id="p-add">Noter</button>'
      + '<div class="hint" id="p-hint"></div><div id="p-list"></div></div>'
      + '<div class="ft"><button id="p-dl">'
      + ICO('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>', 14)
      + '<span id="p-dl-label">' + "Télécharger les notes" + '</span></button></div>';
  }

  function notesMarkdown() {
    var a = getNotes(), nl = String.fromCharCode(10);
    var out = ['# Notes, ' + deckKey + ', ' + new Date().toISOString().slice(0, 10), ''];
    var order = [], groups = {};
    a.forEach(function (n) {
      var k = n.version || '';
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(n);
    });
    order.forEach(function (k) {
      out.push('## ' + (k || 'Sans version'), '');
      groups[k].forEach(function (n) {
        out.push(n.slide ? ('### Slide ' + shownNum(noteSlideIdx(n)) + ', ' + n.title) : '### Note générale');
        out.push(n.text, '');
      });
    });
    return out.join(nl);
  }
  // Une note vise sa slide par sa clé de chapitre (stable quand le moteur insère une slide,
  // comme Partenaires), et s'affiche sous le numéro du bandeau, qui saute les slides masquées.
  // Les notes d'avant la clé gardent leur position brute.
  function noteSlideIdx(n) { var s = n.key ? slideByKey(n.key) : null; return s ? Array.prototype.indexOf.call(slides, s) : n.slide - 1; }
  function shownNum(i) { return pmDisplayIndex(i) || (i + 1); }
  function presRender() {
    if (!pmWin || pmWin.closed) return;
    var d = pmWin.document, box = d.getElementById('p-list'), a = getNotes();
    var hint = d.getElementById('p-hint');
    hint.textContent = a.length ? (a.length + (a.length > 1 ? ' notes prises' : ' note prise')) : "Aucune note pour l'instant.";
    var dl = d.getElementById('p-dl'); if (dl) dl.disabled = !a.length;
    box.innerHTML = '';
    // Rangees par client : une note prise pour La Poste n'a rien a faire a cote
    // d'une note prise pour Bobcat. L'ordre suit celui des notes.
    var order = [], groups = {};
    a.forEach(function (n, i) {
      var k = n.version || '';
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push({ n: n, i: i });
    });
    order.forEach(function (k) {
      var h = d.createElement('div');
      h.className = 'ngroup' + (k === curVersion && k ? ' on' : '');
      h.textContent = k || 'Sans version';
      box.appendChild(h);
      groups[k].forEach(function (item) {
        var n = item.n, i = item.i;
        var r = d.createElement('div');
        r.className = 'nrow ' + (n.slide ? 'slide' : 'gen');
        r.innerHTML = '<div class="nmeta"></div><div class="ntxt"></div><button class="ndel" data-ndel="' + i + '">&#10005;</button>';
        // Le titre complet tenait sur trois lignes et mangeait le pense-bete. Le
        // numero suffit pour se reperer, le titre est deja dans l'en-tete.
        r.querySelector('.nmeta').textContent = n.slide ? ('Slide ' + shownNum(noteSlideIdx(n))) : 'Générale';
        r.querySelector('.ntxt').textContent = n.text;
        if (n.slide) {
          r.title = 'Aller à la slide ' + shownNum(noteSlideIdx(n));
          r.addEventListener('click', function (e) {
            if (e.target.closest('.ndel')) return;
            goToSlide(noteSlideIdx(n));
            presSyncHead();
          });
        }
        box.appendChild(r);
      });
    });
  }
  function presSyncHead() {
    if (!pmWin || pmWin.closed) return;
    var sl = activeSlide(), idx = Array.prototype.indexOf.call(slides, sl) + 1;
    var t = pmWin.document.getElementById('p-slide');
    if (!t) return;
    t.textContent = 'Slide ' + shownNum(idx - 1);
    pmWin.document.getElementById('p-title').textContent = slideTitle(sl);
    var v = pmWin.document.getElementById('p-version');
    if (v) v.textContent = curVersion ? ('Notes pour ' + curVersion) : 'Aucune version chargée';
  }
  function presAdd() {
    var d = pmWin.document, ta = d.getElementById('p-text'), txt = (ta.value || '').trim();
    if (!txt) { ta.focus(); return; }
    var general = noteType === 'gen';
    var sl = activeSlide(), idx = general ? 0 : Array.prototype.indexOf.call(slides, sl) + 1;
    var ti = general ? 'Note générale' : slideTitle(sl);
    var a = getNotes(); a.push({ slide: idx, key: general ? undefined : slideKey(sl), title: ti, text: txt, version: curVersion, ts: new Date().toISOString() });
    setNotes(a); ta.value = ''; ta.focus(); presRender();
    track('deck_note', { slide: idx, title: ti, version: curVersion, note: txt.slice(0, 500) });
  }
  function presPaintSeg() {
    if (!pmWin || pmWin.closed) return;
    pmWin.document.querySelectorAll('.seg button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.t === noteType);
    });
  }
  function presMount(w) {
    pmWin = w;
    var d = w.document;
    d.head.innerHTML = '<meta charset="utf-8"><title>Notes</title><style>' + PRES_CSS + '</style>';
    d.body.innerHTML = presBody();
    d.getElementById('p-add').addEventListener('click', presAdd);
    d.getElementById('p-text').addEventListener('keydown', function (e) {
      // Entree envoie la note, Maj+Entree passe a la ligne.
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); presAdd(); }
    });
    d.querySelectorAll('.seg button').forEach(function (b) {
      b.addEventListener('click', function () { noteType = b.dataset.t; presPaintSeg(); });
    });
    // Supprimer demande confirmation : un pense-bete pris en rendez-vous n'a
    // aucune autre copie tant qu'il n'est pas repris dans le journal de l'offre.
    d.getElementById('p-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ndel]'); if (!b) return;
      e.stopPropagation();
      if (b.classList.contains('arm')) {
        var a = getNotes(); a.splice(+b.dataset.ndel, 1); setNotes(a); presRender();
        return;
      }
      d.querySelectorAll('.ndel.arm').forEach(function (o) { o.classList.remove('arm'); o.innerHTML = '&#10005;'; });
      b.classList.add('arm'); b.textContent = 'Supprimer ?';
      setTimeout(function () {
        if (b.classList.contains('arm')) { b.classList.remove('arm'); b.innerHTML = '&#10005;'; }
      }, 4000);
    });
    d.getElementById('p-dl').addEventListener('click', function () {
      if (!getNotes().length) return;
      // Le telechargement part de la fenetre des notes, jamais de l'onglet
      // partage, pour qu'aucune barre de telechargement n'apparaisse chez le client.
      var blob = new w.Blob([notesMarkdown()], { type: 'text/markdown;charset=utf-8' });
      var url = w.URL.createObjectURL(blob), a = d.createElement('a');
      a.href = url; a.download = 'notes-' + deckKey + '-' + new Date().toISOString().slice(0, 10) + '.md';
      d.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { w.URL.revokeObjectURL(url); }, 2000);
    });
    w.addEventListener('pagehide', function () { pmWin = null; clearInterval(pmTick); pmTick = null; });
    presPaintSeg(); presRender(); presSyncHead();
    d.getElementById('p-text').focus();
    // La fenetre suit la slide affichee sans que le commercial ait a y penser.
    clearInterval(pmTick);
    pmTick = setInterval(function () {
      if (!pmWin || pmWin.closed) { clearInterval(pmTick); pmTick = null; return; }
      presSyncHead();
    }, 400);
    track('deck_notes_open', { deck: deckKey });
  }
  function openPresenter() {
    if (pmWin && !pmWin.closed) { pmWin.focus(); return; }
    // Document Picture-in-Picture : fenetre sans barre d'adresse, toujours
    // au-dessus du deck. Le repli window.open reste pour les navigateurs qui ne
    // l'ont pas, au prix d'une barre affichant about:blank.
    var pip = window.documentPictureInPicture;
    if (pip && pip.requestWindow) {
      pip.requestWindow({ width: 420, height: 640 }).then(presMount).catch(function () {
        var w = window.open('', 'ay-notes-' + deckKey, 'width=460,height=760');
        if (w) presMount(w); else toast('Autorisez les fenêtres pop-up pour ouvrir les notes.');
      });
      return;
    }
    var w = window.open('', 'ay-notes-' + deckKey, 'width=460,height=760');
    if (!w) { toast('Autorisez les fenêtres pop-up pour ouvrir les notes.'); return; }
    presMount(w);
  }
  // N ouvre les notes. Comme E, la touche reste discrete et ne marche pas sur un
  // lien "?pm=" partage a un client.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'n' && e.key !== 'N') return;
    if (/[?&]pm=/.test(location.search)) return;
    if (ayKeyIgnored(e)) return;
    e.stopPropagation(); openPresenter();
  }, true);

  // accordion
  panel.querySelectorAll('.pm-achead').forEach(function (h) {
    h.addEventListener('click', function () {
      var acc = h.parentElement, willOpen = !acc.classList.contains('open'), s = acc.dataset.sec;
      panel.querySelectorAll('.pm-acc').forEach(function (a) { a.classList.remove('open'); });
      if (willOpen) { acc.classList.add('open'); applyMode(s === 'text' ? 'text' : s === 'visual' ? 'style' : null); } else applyMode(null);
    });
  });

  // Mise en forme du texte, dans la section Texte pour que toute retouche de texte
  // se fasse au même endroit. execCommand agit sur la sélection et déclenche
  // l'évènement input du bloc édité, donc bindText sauvegarde sans code en plus.
  function fmtHost() {
    var sel = window.getSelection(); if (mode !== 'text' || !sel.rangeCount) return null;
    var n = sel.anchorNode; if (n && n.nodeType === 3) n = n.parentElement;
    var h = n && n.closest && n.closest('[contenteditable="true"]');
    return h && !h.closest('#pm-panel') ? h : null;
  }
  function fmtSync() {
    var host = fmtHost();
    panel.querySelectorAll('.pm-fmt button').forEach(function (b) {
      var on = false; try { on = !!host && b.dataset.cmd !== 'removeFormat' && document.queryCommandState(b.dataset.cmd); } catch (e) { }
      b.disabled = !host; b.classList.toggle('on', on);
    });
  }
  panel.querySelectorAll('.pm-fmt button').forEach(function (b) {
    // sans ce preventDefault le clic prendrait le focus et la sélection du deck serait perdue
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () { if (!fmtHost()) return; document.execCommand(b.dataset.cmd, false, null); fmtSync(); });
  });
  document.addEventListener('selectionchange', fmtSync);
  fmtSync();

  document.getElementById('pm-deselect').addEventListener('click', deselect);
  document.getElementById('pm-hide').addEventListener('click', function () {
    if (!selected) return; var el = selected;
    if (el.style.display === 'none') { unmaskKey(elPath(el)); track('deck_element_show', { target: fieldName(el), slide: slideIndex(el), title: slideTitle(el.closest('.slide')) }); }
    else { maskEl(el); track('deck_element_hide', { target: fieldName(el), slide: slideIndex(el), title: slideTitle(el.closest('.slide')) }); }
    updateHideBtn(); renderMasked(); autosave();
  });
  document.getElementById('pm-masked').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; unmaskKey(b.dataset.k); if (selected && elPath(selected) === b.dataset.k) updateHideBtn(); renderMasked(); autosave(); });
  document.getElementById('pm-opacity').addEventListener('input', function (e) {
    if (!selected) return; var el = selected, v = e.target.value, k = elPath(el);
    el.style.setProperty('animation', 'none', 'important'); el.style.setProperty('opacity', v / 100, 'important');
    document.getElementById('pm-opval').textContent = v + '%';
    if (+v === 100) delete state.opacity[k]; else state.opacity[k] = +v;
    clearTimeout(window.__pmop); window.__pmop = setTimeout(function () { autosave(); track('deck_style_change', { target: fieldName(el), opacity: +v }); }, 400);
  });

  list.addEventListener('click', function (e) {
    var chk = e.target.closest('.pm-schk');
    if (chk) {
      var ci = +chk.dataset.i;
      if (e.shiftKey && sLastChecked !== null) {
        var lo = Math.min(sLastChecked, ci), hi = Math.max(sLastChecked, ci);
        for (var k = lo; k <= hi; k++) { var box = list.querySelector('.pm-schk[data-i="' + k + '"]'); if (box) box.checked = chk.checked; }
      }
      sLastChecked = ci;
      updateBulkBar();
      return;
    }
    var eye = e.target.closest('.pm-eye');
    if (eye) {
      var i = +eye.dataset.i, hide = slides[i].dataset.pmHidden !== '1';
      // comme le masquage groupé : la dernière slide visible reste visible
      if (hide && pmVisibleTotal() <= 1) return;
      slides[i].dataset.pmHidden = hide ? '1' : '';
      state.slidesHidden = Array.prototype.filter.call(slides, function (s) { return s.dataset.pmHidden === '1'; }).map(function (s) { return Array.prototype.indexOf.call(slides, s); });
      // Masquer la slide affichee doit la quitter tout de suite, sinon le client
      // continue de voir celle que le commercial vient de retirer.
      if (hide && slides[i].classList.contains('active')) { nextSlide(); if (slides[i].classList.contains('active')) prevSlide(); }
      else { updateSlide(); }
      track(hide ? 'deck_slide_hidden' : 'deck_slide_shown', { slide: i + 1, title: slideTitle(slides[i]), chapter: slides[i].dataset.chapter || '' });
      renderSlides(); autosave();
      return;
    }
    var row = e.target.closest('.pm-srow');
    if (row) goToSlide(+row.dataset.i);
  });

  // versions
  document.getElementById('pm-vsave').addEventListener('click', function () {
    var name = (document.getElementById('pm-vname').value || '').trim(); if (!name) { toast('Donnez un nom à la version.'); return; }
    var o = getSaves(); var existed = !!o[name]; o[name] = toStored(state); setSaves(o);
    setVersion(name);
    track('deck_version_save', { name: name, overwrite: existed }); toast(existed ? 'Version « ' + name + ' » écrasée.' : 'Version « ' + name + ' » enregistrée.');
  });
  document.getElementById('pm-saves').addEventListener('click', function (e) {
    var l = e.target.closest('[data-load]'), d = e.target.closest('[data-del]');
    if (l) { var o = getSaves(); if (o[l.dataset.load]) { var stl = applyState(JSON.parse(JSON.stringify(o[l.dataset.load]))); setVersion(l.dataset.load); noticeStale(stl); track('deck_version_load', { name: l.dataset.load }); } }
    else if (d) {
      var o2 = getSaves(); delete o2[d.dataset.del]; setSaves(o2);
      // Supprimer la version ne supprime pas les notes prises pour ce client :
      // elles gardent son nom, c'est tout ce qui les rattache a lui.
      if (curVersion === d.dataset.del) setVersion(''); else renderSaves();
    }
  });
  document.getElementById('pm-vreset').addEventListener('click', function () { confirmDialog('Effacer toutes vos modifications sur ce deck ?', function () {
    try { localStorage.removeItem('pm:draft:' + deckKey); } catch (e) { }
    state = blank();
    // Sur un lien ?pm=, recharger reposerait le même état : on repart de l'adresse nue.
    if (/[?&]pm=/.test(location.search)) location.replace(location.pathname); else location.reload();
  }); });

  // Self-service personalized export, generated entirely in the browser (no
  // server, zero cost). We snapshot each live (edited) slide with html-to-image
  // (real browser renderer -> gradients, fonts, alignment, masks, opacity all
  // faithful) and assemble an image-per-slide PPTX (PptxGenJS) and PDF (jsPDF),
  // dropping hidden slides and keeping links clickable. The file is an image of
  // exactly what the rep personalized on the web (text not editable in the file;
  // editing stays on the web). State also lives in "?pm=" for a shareable link.
  var ENGINE_BASE = (function () {
    try { var s = Array.prototype.slice.call(document.scripts).filter(function (x) { return /\/engine\/slides\.js/.test(x.src); })[0]; return s ? s.src.replace(/slides\.js.*$/, '') : 'https://ayming-france.github.io/assets/engine/'; }
    catch (e) { return 'https://ayming-france.github.io/assets/engine/'; }
  })();
  // doc optionnel : charge le script dans un AUTRE document (l'iframe hors
  // ecran de pmOffscreenClone), qui a sa propre balise <head> et son propre
  // garde-fou data-pm, plutot que dans la page du commercial.
  function pmLoadScript(src, doc) { doc = doc || document; return new Promise(function (res, rej) { if (doc.querySelector('script[data-pm="' + src + '"]')) return res(); var s = doc.createElement('script'); s.src = src; s.dataset.pm = src; s.onload = res; s.onerror = rej; doc.head.appendChild(s); }); }
  // Copying can fail for reasons the rep never sees: the clipboard permission
  // refused, the document not focused, an older browser. A silent failure is the
  // worst outcome, since the success toast sends them off to paste whatever the
  // clipboard held before. So the write reports back, execCommand is the
  // fallback, and the caller says the truth either way. Always a Promise.
  // The link goes on the clipboard twice: as HTML, an <a> whose text is the deck
  // title, so Outlook, Gmail or Teams paste one short titled link instead of the
  // long ?pm= address over two lines (field feedback, November 2026); and as
  // plain text, the bare URL, for anything that does not take formatting.
  // The visible text reads "<subject> | Ayming France", the ayming.fr link format:
  // the subject is the page title up to its first " - " or " · ", which drops the
  // "- Ayming" or client suffix, and the brand follows the deck's language.
  function shareLabel() {
    var subject = (document.title || '').split(/\s+[-·–|]\s+/)[0].trim();
    var lang = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
    var brand = { fr: 'Ayming France', es: 'Ayming España' }[lang] || 'Ayming';
    return subject && !/^Ayming$/i.test(subject) ? subject + ' | ' + brand : brand;
  }
  function copyLink(link) {
    var label = shareLabel();
    var html = '<a href="' + ayEsc(link) + '">' + ayEsc(label) + '</a>';
    function legacy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = link;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var onCopy = function (e) {
          try { e.clipboardData.setData('text/html', html); e.clipboardData.setData('text/plain', link); e.preventDefault(); } catch (x) { }
        };
        document.addEventListener('copy', onCopy);
        var ok = document.execCommand('copy');
        document.removeEventListener('copy', onCopy);
        ta.remove();
        return ok;
      } catch (e) { return false; }
    }
    function plain() {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(link).then(function () { return true; }, legacy);
      return legacy();
    }
    try {
      if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
        var item = new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([link], { type: 'text/plain' })
        });
        return navigator.clipboard.write([item]).then(function () { return true; }, plain);
      }
      return Promise.resolve(plain());
    } catch (e) { }
    return Promise.resolve(legacy());
  }
  var PM_W_IN = 13.333; // page width in inches; height derived from the capture aspect
  // Exclude editor chrome + the logo popover from the captured image. They stay
  // visible on screen but aren't baked in. pm-progress-card lives in the PARENT
  // page for the whole export, so it is already part of document.documentElement
  // when pmOffscreenClone reads outerHTML : it rides along into the copy, and
  // this is what keeps it out of the actual capture rather than off the page.
  function pmFilter(node) {
    if (node && node.classList) {
      if (node.id === 'pm-panel') return false;
      var ex = ['pdf-popover', 'pm-toast', 'pm-ovl', 'chapter-nav', 'nav-toggle', 'banner-controls', 'deck-help', 'deck-ink', 'deck-tools', 'driver-overlay', 'driver-popover', 'ay-tour-invite', 'pm-progress-card', 'deck-lang', 'pm-restore'];
      for (var i = 0; i < ex.length; i++) if (node.classList.contains(ex[i])) return false;
      // Every slide but the one being captured is display:none and paints
      // nothing, yet html-to-image would still clone it and copy the computed
      // style of each of its nodes. Kept in, every capture paid for the whole
      // deck, so a 45-slide export grew with the square of its length.
      if (node.classList.contains('slide') && !node.classList.contains('active')) return false;
    }
    // The capture is exactly the viewport (vw x vh in pmCapture), so an <img>
    // whose box has no overlap with it cannot show up in the output no matter
    // what, an infinite-scroll carousel (.intro-hero-collage) keeps most of its
    // frames scrolled fully out of view at any one time. Excluding them here
    // means html-to-image never rasterizes or embeds them, instead of paying
    // to decode and base64 several full-size off-screen photos per slide. On
    // the introduction slide this is what pushed the composited capture past
    // the size WebKit accepts for an <img src> data URI (see pmCapture).
    if (node && node.tagName === 'IMG') {
      var r = node.getBoundingClientRect();
      if (r.right <= 0 || r.bottom <= 0 || r.left >= window.innerWidth || r.top >= window.innerHeight) return false;
    }
    return true;
  }
  // A map slide (spain-map.svg, eu-map*.svg...) shows city labels drawn INSIDE the
  // SVG file itself, in Lato. WebKit renders an <img src="*.svg"> in a sandboxed
  // image context that refuses any custom @font-face there, even one embedded as a
  // data URI inside that same SVG's own <style>: the label falls back to the SVG's
  // second font-family choice ('Arial-Black'), wider than Lato, so it overshoots
  // its pin. Swapping the <img> for an inline <svg> during capture puts the label
  // back in the main document, which DOES see PM_LATO_FONTFACE_CSS. Restored right
  // after the capture so the live page keeps using the lighter <img>.
  // A promise that never settles (a stalled download, html-to-image waiting on
  // a resource that never answers) would leave the export card spinning and
  // pmExportBusy stuck until a reload. Past the deadline it rejects like any
  // other failure, so only that slide or that resource is lost.
  function pmWithDeadline(p, ms, what) {
    var t;
    return Promise.race([p, new Promise(function (_, rej) { t = setTimeout(function () { rej(new Error('delai depasse : ' + what)); }, ms); })])
      .finally(function () { clearTimeout(t); });
  }
  async function pmInlineMaps(root) {
    if (!root) return function () { };
    var imgs = root.querySelectorAll('img[src*="/maps/"]'), restore = [];
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (!/\.svg(\?|$)/i.test(img.src)) continue;
      try {
        var r = img.getBoundingClientRect();
        var text = await pmWithDeadline(fetch(img.src, { mode: 'cors' }).then(function (res) { return res.text(); }), 8000, 'carte ' + img.src);
        var wrap = document.createElement('div');
        wrap.innerHTML = text;
        var svg = wrap.querySelector('svg');
        if (!svg || !r.width || !r.height) continue;
        // Illustrator exports name their classes .st0, .st1... in every file, and an
        // inline <svg> elsewhere in the deck (a country map pasted into a slide) puts
        // its own .stN rules in the page. Once inlined, this map's labels would match
        // them too: on the Europe deck a white 11px stroke erased every label. A
        // per-map prefix keeps both sets of rules to their own file.
        var pfx = 'pm-map' + i + '-';
        svg.querySelectorAll('style').forEach(function (st) { st.textContent = st.textContent.replace(/\.([A-Za-z_][\w-]*)/g, '.' + pfx + '$1'); });
        svg.querySelectorAll('[class]').forEach(function (el) { el.setAttribute('class', el.getAttribute('class').trim().split(/\s+/).map(function (c) { return pfx + c; }).join(' ')); });
        // Same for ids (SVGID_1_ gradients and clip paths): two inlined maps
        // would otherwise both point url(#SVGID_1_) at the first one's.
        svg.querySelectorAll('[id]').forEach(function (el) { el.id = pfx + el.id; });
        svg.querySelectorAll('*').forEach(function (el) {
          Array.prototype.forEach.call(el.attributes, function (a) {
            var v = /href$/.test(a.name) ? a.value.replace(/^#/, '#' + pfx) : a.value.replace(/url\(\s*(['"]?)#/g, 'url($1#' + pfx);
            if (v !== a.value) a.value = v;
          });
        });
        svg.querySelectorAll('style').forEach(function (st) { st.textContent = st.textContent.replace(/url\(\s*(['"]?)#/g, 'url($1#' + pfx).replace(/#([A-Za-z_][\w-]*)\s*\{/g, '#' + pfx + '$1{'); });
        // The svg takes the img's place IN the layout, at the img's own layout size
        // (offsetWidth/Height, before any fitSlide scale) and margins, so the slide
        // lays out exactly as on screen. An overlay over a hidden img broke both
        // ways : display:none closed the gap and pulled the title onto the map,
        // and html-to-image's copy of a visibility:hidden img either collapsed
        // (Chromium, not decoded yet) or painted it black under the map (WebKit).
        var w = img.offsetWidth, h = img.offsetHeight, cs = getComputedStyle(img);
        if (!w || !h) continue;
        svg.setAttribute('width', w);
        svg.setAttribute('height', h);
        // The class that placed the img (.implantation-eu shifts the Europe map up
        // 122px inside its cropped box) stays behind on the removed img, so its
        // transform is copied too, or the map drops and its bottom is clipped.
        svg.style.cssText = 'width:' + w + 'px;height:' + h + 'px;flex:none;margin:' + cs.margin + ';vertical-align:' + cs.verticalAlign + ';display:' + (cs.display === 'inline' ? 'inline-block' : cs.display) + ';'
          + (cs.transform && cs.transform !== 'none' ? 'transform:' + cs.transform + ';transform-origin:' + cs.transformOrigin + ';' : '');
        img.replaceWith(svg);
        restore.push({ img: img, svg: svg });
      } catch (e) { }
    }
    return function undo() { restore.forEach(function (x) { x.svg.replaceWith(x.img); }); };
  }
  // html-to-image rasterizes a slide by cloning it into an SVG
  // <foreignObject> and painting that as one big image. Measured on a
  // logo-heavy slide (a Clients slide can carry 20 to 60+ logos): under
  // WebKit the same subset of logos is missing on every single capture, a
  // fixed set, not a random one, and it is NOT a fetch failure (re-fetching
  // every logo ourselves first, so html-to-image never touches the network,
  // changes nothing). Lining up each missing file's native pixel count
  // against the ones that do render draws a clean line: every logo at or
  // above roughly 140k source pixels is dropped, every one below about 95k
  // renders, regardless of file size in bytes. WebKit is not finishing the
  // decode of the larger images before it paints the outer SVG image, and
  // unlike a plain <img>, html-to-image's foreignObject never waits on
  // them. These logos are 400 to 2300px wide source files displayed at
  // under 200px on the slide, so the fix is to stop asking WebKit to decode
  // 15x more pixels than are ever shown: draw each one to a canvas sized to
  // its actual on-slide box (at the capture's pixelRatio) before handing it
  // to html-to-image, so nothing crosses the threshold. Restored right
  // after the capture so the live page keeps using the full-resolution src.
  // WebKit (Safari, every iOS browser) silently paints an embedded image
  // blank inside html-to-image's SVG foreignObject somewhere past ~140k
  // decoded pixels (see the note above pmInlineImages). Chrome and Edge, what
  // the reps actually export from, have no such ceiling, so the size cap
  // below must apply to WebKit only : capping it everywhere would blur every
  // full-bleed photo on the desktop export the whole fleet actually uses.
  // CriOS (Chrome on iOS) still runs on WebKit under Apple's rules, so it is
  // deliberately caught here despite the name "Chrome".
  var PM_IS_WEBKIT = (function () {
    try { return /AppleWebKit/.test(navigator.userAgent) && !/Chrome\/|Chromium\/|Edg\//.test(navigator.userAgent); }
    catch (e) { return false; }
  })();
  // WebKit draws every box-shadow wrong inside html-to-image's SVG foreignObject:
  // shifted, clipped on one side, a soft glow turned into hard-edged bands. A
  // filter drop-shadow paints correctly there, but a filter also rasterizes the
  // element's own content at low resolution. So under WebKit, for the time of one
  // slide's capture, each outer box-shadow moves onto a bare shape of the same box
  // laid just behind the element (negative z-index), as the matching drop-shadow
  // (spread folded into the blur, which drop-shadow lacks), and is restored after.
  function pmSplitTop(v) { var out = [], d = 0, cur = ''; for (var i = 0; i < v.length; i++) { var c = v[i]; if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += c; } if (cur.trim()) out.push(cur.trim()); return out; }
  function pmWebkitShadows(root) {
    var touched = [], added = [];
    if (!root) return function () { };
    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));
    els.forEach(function (el) {
      var cs = getComputedStyle(el), bs = cs.boxShadow, host = el.offsetParent;
      if (!bs || bs === 'none' || !host || !el.offsetWidth || !el.offsetHeight) return;
      // offsetParent is the containing block (positioned, or made one by a transform),
      // except a table cell or table reported for want of one: skip those
      if (/^(TD|TH|TABLE)$/.test(host.tagName) && getComputedStyle(host).position === 'static') return;
      // the shape is appended to the element's own parent, so every ancestor's
      // opacity, transform and clipping applies to it; only the element's own
      // opacity and visibility have to be carried over
      var op = parseFloat(cs.opacity);
      if (cs.visibility === 'hidden' || !(op > 0.01) || !el.parentNode || el === root) return;
      var drops = [];
      pmSplitTop(bs).forEach(function (sh) {
        if (/\binset\b/.test(sh)) return;
        var col = (sh.match(/(rgba?|hsla?)\([^)]*\)|#[0-9a-f]{3,8}\b/i) || ['rgba(0,0,0,.2)'])[0];
        var n = sh.replace(col, '').match(/-?[\d.]+px/g) || [];
        var x = n[0] || '0px', y = n[1] || '0px', b = parseFloat(n[2] || 0), sp = Math.max(0, parseFloat(n[3] || 0));
        drops.push('drop-shadow(' + x + ' ' + y + ' ' + (b + sp) + 'px ' + col + ')');
      });
      if (!drops.length) return;
      // offsetLeft/Top are read against the offsetParent, which is also the
      // containing block of an absolute child of the element's parent, and before
      // any scale fitSlide puts on the slide, so the shape lands under the element.
      // Appended last, it shifts no :nth-child rule of the siblings before it.
      var sh = document.createElement('div');
      sh.setAttribute('data-pm-shadow', '');
      sh.style.cssText = 'position:absolute;pointer-events:none;z-index:-1;margin:0;padding:0;border:0;'
        + 'left:' + el.offsetLeft + 'px;top:' + el.offsetTop + 'px;width:' + el.offsetWidth + 'px;height:' + el.offsetHeight + 'px;'
        + 'border-radius:' + cs.borderRadius + ';transform:' + (cs.transform === 'none' ? 'none' : cs.transform) + ';transform-origin:' + cs.transformOrigin + ';'
        + 'opacity:' + op + ';background:' + AY_TOKENS['bg-white'] + ';filter:' + drops.join(' ') + ';';
      // an element moved by a motion path or by the individual transform properties
      // reads offsetLeft/Top 0, so the shape takes the same properties
      ['translate', 'rotate', 'scale', 'offset-path', 'offset-distance', 'offset-rotate', 'offset-anchor', 'offset-position'].forEach(function (pr) {
        var v = cs.getPropertyValue(pr);
        if (v && v !== 'none' && v !== 'auto' && v !== 'normal') sh.style.setProperty(pr, v);
      });
      el.parentNode.appendChild(sh);
      added.push(sh);
      touched.push([el, el.style.getPropertyValue('box-shadow'), el.style.getPropertyPriority('box-shadow')]);
      el.style.setProperty('box-shadow', 'none', 'important');
    });
    return function () {
      added.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      touched.forEach(function (t) { t[0].style.setProperty('box-shadow', t[1], t[2]); });
    };
  }
  async function pmInlineImages(root) {
    if (!root) return { undo: function () { }, failed: [] };
    // Filtered on the resolved img.src, so a relative src (img/photo.jpg) is
    // downscaled too ; data: and blob: sources are already inline.
    var imgs = Array.prototype.filter.call(root.querySelectorAll('img'), function (im) { return /^https?:/.test(im.src); }), restore = [], failed = [];
    var failedKeys = {};
    // The intro carousel loops the same 5 photos twice, back to back, for a
    // seamless scroll : 10 <img> elements, 5 distinct URLs, each rendered pair
    // at an identical on-screen size. Without this cache each duplicate was
    // fetched and redrawn a second time for a byte-identical result, doubling
    // both the network calls and the size of the embedded payload for this
    // slide. A slide heavy enough that way is what pushed the composited
    // capture past what WebKit accepts as an <img src> data URI (see pmCapture).
    // Keyed on the URL plus the rendered box, so two elements sharing a URL
    // at different sizes still get their own conversion.
    var cache = {};
    await Promise.all(Array.prototype.map.call(imgs, function (img) {
      var original = img.src;
      // Wrapped in Promise.resolve().then(...) so a SYNCHRONOUS throw anywhere
      // in this chain (getBoundingClientRect, AbortController, canvas draw) is
      // funnelled into the same .catch() as a network failure, instead of
      // escaping as an unhandled rejection that would abort the whole export
      // for every other logo too.
      return Promise.resolve().then(function () {
        var rect = img.getBoundingClientRect();
        var key = original + '|' + Math.round(rect.width) + 'x' + Math.round(rect.height);
        if (!cache[key]) cache[key] = (function () {
          // fetch() has no built-in deadline: one stalled request would hang
          // the whole export forever instead of just losing one logo. 8s is
          // generous for a same-origin logo file and short enough not to
          // stall the button.
          var ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
          var timer = ac ? setTimeout(function () { ac.abort(); }, 8000) : null;
          // The timer is cleared once the BODY has arrived : a server that sends
          // its headers and then stalls would otherwise hang the export for good.
          return fetch(original, { mode: 'cors', signal: ac ? ac.signal : undefined }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.blob();
          }).finally(function () { if (timer) clearTimeout(timer); }).then(function (blob) {
            var url = URL.createObjectURL(blob);
            return new Promise(function (resolve, reject) {
              var im = new Image();
              im.onload = function () { resolve(im); };
              im.onerror = reject;
              im.src = url;
            }).finally(function () { URL.revokeObjectURL(url); });
          }).then(function (bitmap) {
            // Downscale to the box it actually occupies on the slide (2x,
            // matching pmCapture's own pixelRatio), never upscale past the
            // source's own size.
            var nw = bitmap.naturalWidth || bitmap.width, nh = bitmap.naturalHeight || bitmap.height;
            var w = Math.min(nw, Math.max(1, Math.round((rect.width || nw) * 2)));
            var h = Math.min(nh, Math.max(1, Math.round((rect.height || nh) * 2)));
            // Sizing the canvas to the box only suits object-fit: fill. Under
            // cover or contain the box rarely has the source's proportions (a
            // 3:2 photo in a portrait panel), so a box-shaped canvas squashes
            // the whole photo into it and object-fit then has nothing left to
            // crop : the export showed the people stretched. Keep the source's
            // proportions instead, scaled to cover (or fit inside) the box at
            // 2x, and let object-fit and object-position crop it as on screen.
            var fit = getComputedStyle(img).objectFit;
            if (fit && fit !== 'fill' && rect.width && rect.height) {
              var s = fit === 'cover' ? Math.max(rect.width * 2 / nw, rect.height * 2 / nh)
                : fit === 'none' ? 1 : Math.min(rect.width * 2 / nw, rect.height * 2 / nh);
              s = Math.min(1, s);
              w = Math.max(1, Math.round(nw * s));
              h = Math.max(1, Math.round(nh * s));
            }
            // The on-screen box is a fine cap for a logo, never more than a
            // couple hundred px wide, but a full-bleed photo (hero, carousel)
            // asks for millions of pixels at 2x. Under WebKit only, keep the
            // area under a ceiling safely below the ~140k pixels where that
            // engine starts painting an embedded image blank (see the note
            // above). This shrinks the photo, it does not keep it sharp at
            // its displayed size : it is redrawn smaller, then stretched
            // back up by the browser, so it reads softer than the source.
            // Chrome and Edge never hit that WebKit ceiling, so they keep
            // the full on-screen-box resolution computed above.
            var PM_LARGE_IMAGE_AREA = 90000;
            if (PM_IS_WEBKIT && w * h > PM_LARGE_IMAGE_AREA) {
              var scale = Math.sqrt(PM_LARGE_IMAGE_AREA / (w * h));
              w = Math.max(1, Math.round(w * scale));
              h = Math.max(1, Math.round(h * scale));
            }
            var canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
            // A large photo in PNG (lossless) runs several MB of base64 per
            // image, five of them in the intro carousel alone. JPEG at 0.9
            // keeps the same pixels for a fraction of the payload. Only above
            // the same area line, and only for images still that large after
            // the WebKit cap above (so a capped WebKit photo stays PNG too,
            // it is small by then) : a logo never crosses this line, and JPEG
            // has no alpha channel, so one that did would lose its
            // transparency to a black background.
            return (w * h > PM_LARGE_IMAGE_AREA) ? canvas.toDataURL('image/jpeg', 0.9) : canvas.toDataURL('image/png');
          }).catch(function (e) {
            if (timer) clearTimeout(timer);
            throw e;
          });
        })();
        return cache[key];
      }).then(function (dataUrl) {
        restore.push({ img: img, src: original });
        img.src = dataUrl;
      }).catch(function (e) {
        // Catches a rejection from anywhere above, including a synchronous
        // throw before the fetch even starts (getBoundingClientRect, the
        // AbortController construction): without this outer catch, that kind
        // of failure would reject the whole Promise.all and lose every other
        // logo along with this one. A shared cache entry rejects once but is
        // awaited by every duplicate, so dedupe the report too.
        if (!failedKeys[original]) { failedKeys[original] = true; failed.push(original); }
        if (window.console) console.warn('[export] image indisponible pour la capture : ' + original, e);
      });
    }));
    return { undo: function () { restore.forEach(function (x) { x.img.src = x.src; }); }, failed: failed };
  }
  // html-to-image sometimes rejects with the raw DOM Event from an onerror
  // handler (an <img> or <script> that failed to load) instead of an Error,
  // which prints as the unreadable "[object Event]". Turn that into the type
  // plus the element and resource it names, so the console line and the
  // toast both say something a rep or a developer can act on.
  function pmDescribeError(e) {
    if (e && typeof Event !== 'undefined' && e instanceof Event) {
      var t = e.target, ref = t && (t.src || t.href);
      return 'evenement ' + e.type + (t && t.tagName ? ' sur <' + t.tagName.toLowerCase() + '>' : '') + (ref ? ' (' + String(ref).slice(0, 200) + ')' : '');
    }
    return (e && e.message) ? e.message : String(e);
  }
  // html-to-image copies each element's computed style, animation included, into
  // an SVG <foreignObject>, and the browser paints that SVG from the animation's
  // FIRST frame. Every entrance animation therefore exported as its start state
  // (cards greyed, logos and lines invisible), whatever the live slide showed.
  // Every export shows the slide fully revealed : finish each one-shot animation
  // on the slide (an infinite loop is paused where it stands), bake the animated
  // properties' final values inline, and set animation:none so the clone has
  // nothing to replay. Pseudo-elements get the same through a generated rule.
  function pmFreezeAnimations(root) {
    if (!root || typeof document.getAnimations !== 'function') return function () { };
    var targets = new Map();
    document.getAnimations().forEach(function (a) {
      var eff = a.effect, el = eff && eff.target;
      if (!el || !root.contains(el) || typeof eff.getKeyframes !== 'function') return;
      try { if (eff.getComputedTiming().iterations === Infinity) a.pause(); else a.finish(); } catch (e) { return; }
      var pseudo = eff.pseudoElement || '';
      var rec = targets.get(el) || { el: el, parts: {} };
      var props = rec.parts[pseudo] || (rec.parts[pseudo] = {});
      eff.getKeyframes().forEach(function (kf) {
        Object.keys(kf).forEach(function (p) {
          if (p === 'offset' || p === 'easing' || p === 'composite' || p === 'computedOffset') return;
          props[p === 'cssFloat' ? 'float' : p.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); })] = 1;
        });
      });
      targets.set(el, rec);
    });
    var sheet = document.createElement('style'), css = '', restore = [], n = 0;
    targets.forEach(function (rec) {
      var el = rec.el;
      Object.keys(rec.parts).forEach(function (pseudo) {
        var cs = getComputedStyle(el, pseudo || null), decl = '';
        Object.keys(rec.parts[pseudo]).forEach(function (p) { decl += p + ':' + cs.getPropertyValue(p) + '!important;'; });
        if (pseudo) {
          if (!el.hasAttribute('data-pm-frz')) { el.setAttribute('data-pm-frz', ++n); restore.push(function () { el.removeAttribute('data-pm-frz'); }); }
          css += '[data-pm-frz="' + el.getAttribute('data-pm-frz') + '"]' + pseudo + '{' + decl + 'animation:none!important}';
        } else {
          var before = el.getAttribute('style');
          el.setAttribute('style', (before ? before + ';' : '') + decl + 'animation:none!important');
          restore.push(function () { if (before === null) el.removeAttribute('style'); else el.setAttribute('style', before); });
        }
      });
    });
    sheet.textContent = css; document.head.appendChild(sheet);
    return function undo() { sheet.remove(); restore.forEach(function (f) { f(); }); };
  }
  // opts, facultatif, sert le choix des slides a l'export (pmPickSlides) :
  // only = les index a capturer, slides masquees par l'editeur comprises ;
  // signal.aborted arrete la boucle avant la slide suivante ; onSlide(i, cap)
  // recoit chaque capture des qu'elle existe, cap a null si la slide a echoue.
  async function pmCapture(progress, opts) {
    opts = opts || {};
    var st = document.createElement('style');
    // freeze animations + kill pointer-events so no element stays in :hover
    // (html-to-image bakes the current computed style, incl. a hovered card's overlay).
    // Also flatten 3D flip cards (testimonials) to their FRONT face: html-to-image
    // can't do preserve-3d/backface-visibility, so the rotateY(180) back renders
    // mirrored. Force no rotation + hide the back so only the readable cover shows.
    // The Google Fonts <link> is cross origin without a crossorigin attribute, so
    // html-to-image cannot read its cssRules to embed Lato in the captured SVG
    // (fails silently in Chromium, throws a SecurityError in WebKit). Without an
    // embedded @font-face the capture falls back to a wider system font, which is
    // what cuts the title, wraps the table headers and overlaps the client stats.
    // PM_LATO_FONTFACE_CSS (loaded on demand, see pmExportPptx/pmExportPdf) is
    // already a base64 @font-face, so html-to-image just clones it, no fetch needed.
    // Transitions are switched off, not shortened : a transition, however short,
    // only advances on a painted frame, so the scale fitSlide() just set on a
    // slide was still on its way from scale(1) when html-to-image cloned it,
    // and the slide came out a few percent smaller than on screen.
    st.textContent = '*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;transition:none!important}'
      + '*{pointer-events:none!important}'
      + '.testimonial-card-inner{transform:none!important;transform-style:flat!important}'
      + '.testimonial-front{transform:none!important;backface-visibility:visible!important;-webkit-backface-visibility:visible!important}'
      + '.testimonial-back{display:none!important}'
      // The intro carousel (.intro-hero-collage) loops forever
      // (animation-iteration-count:infinite). Forcing its duration near zero
      // like every other, one-shot animation leaves the browser to resolve an
      // unstable fraction of an infinite loop, which can land the frozen frame
      // squarely between two photos, a blank strip, and differs by engine.
      // Reverting its duration to the class's own declared 45s and pausing
      // instead keeps it exactly where it already was on screen, the same
      // "capture what's on screen" rule pmCapture already follows for vw/vh.
      + '.intro-hero-collage{animation-duration:revert!important;animation-play-state:paused!important}'
      + (window.PM_LATO_FONTFACE_CSS || '');
    document.head.appendChild(st);
    var keep = currentSlide, out = [], visible = [], failedImages = [], failedSlides = [];
    // pmCapture runs inside pmOffscreenClone's 1280x720 iframe (see
    // pmExportPptx/pmExportPdf), a REAL window of that size, not the rep's
    // own. fitSlide lays content out for it exactly like it would for any
    // other window, so reading vw/vh here still matches what was just
    // rendered, it is simply always 1280x720 now, page aspect always 16:9
    // regardless of the rep's real browser window.
    var vw = Math.round(window.innerWidth), vh = Math.round(window.innerHeight);
    if (opts.only) {
      // Une slide masquee par l'editeur peut etre recochee a l'export : on la
      // demasque dans CETTE copie seulement, sinon goToSlide la sauterait.
      for (var u = 0; u < opts.only.length; u++) if (slides[opts.only[u]]) slides[opts.only[u]].dataset.pmHidden = '';
      state.slidesHidden = state.slidesHidden.filter(function (i) { return opts.only.indexOf(i) < 0; });
      visible = Array.prototype.slice.call(opts.only);
    } else {
      // Lu dans le DOM, pas dans state : la copie hors ecran redemarre l'editeur
      // a vide, seul data-pm-hidden y porte les slides masquees. Sinon goToSlide
      // sautait la slide masquee et capturait la suivante deux fois.
      for (var k = 0; k < slides.length; k++) if (!pmSlideHidden(k)) visible.push(k);
    }
    try {
      for (var j = 0; j < visible.length; j++) {
        if (opts.signal && opts.signal.aborted) break;
        if (progress) progress(j + 1, visible.length);
        goToSlide(visible[j]);
        var active = document.querySelector('.slide.active');
        var chapter = (active && active.getAttribute('data-chapter')) || ('slide ' + (j + 1));
        // Wait for the REAL signals instead of a flat delay : fonts (a font
        // still loading paints with a wider fallback, cutting titles) and
        // every image on this slide decoded (a still-loading photo paints
        // blank). A per-slide ceiling keeps a font or image that never
        // settles from stalling the whole export.
        await Promise.race([
          (async function () {
            try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { }
            var imgs = active ? active.querySelectorAll('img') : [];
            await Promise.all(Array.prototype.map.call(imgs, function (im) {
              if (typeof im.decode === 'function') return im.decode().catch(function () { });
              if (im.complete) return Promise.resolve();
              return new Promise(function (res) { im.addEventListener('load', res, { once: true }); im.addEventListener('error', res, { once: true }); });
            }));
          })(),
          new Promise(function (r) { setTimeout(r, 1500); })
        ]);
        // A short beat for a one-shot entrance animation to finish its single
        // frame (the CSS freeze below already collapses it to near zero, this
        // just lets that frame paint), then a fresh fitSlide() : fonts and
        // images just settled, so this reflects the final geometry rather
        // than the one measured the instant the slide became active.
        await new Promise(function (r) { setTimeout(r, 60); });
        fitSlide();
        var undoFreeze = pmFreezeAnimations(active);
        var undoMaps = await pmInlineMaps(active);
        var inlined = await pmInlineImages(active);
        // Restauration garantie meme si la capture echoue : sinon la carte inline en
        // position fixe et les logos reduits restent a l'ecran pendant la presentation.
        // La capture de CETTE slide est elle-meme isolee : une ressource que WebKit
        // refuse de charger (voir pmInlineImages) ne doit plus faire echouer les
        // 21 autres slides, seulement celle-ci, qui est alors omise du fichier.
        var undoShadows = PM_IS_WEBKIT ? pmWebkitShadows(active) : function () { };
        var img = null, slideErr = null;
        // fontEmbedCSS hands html-to-image the base64 Lato directly, so it never
        // walks the stylesheets to find fonts. That walk fetched each @import of
        // slides.css (motion.css, mockups.css) relative to the PAGE instead of the
        // stylesheet, got GitHub's 404 page and inserted its CSS into the copy:
        // li{display:table-cell;width:1%} squeezed every list to one word wide
        // and its h1 text-shadow left gradient titles hollow.
        try {
          img = await pmWithDeadline(htmlToImage.toJpeg(document.body, { quality: 0.92, pixelRatio: 2, width: vw, height: vh, backgroundColor: AY_TOKENS['bg-white'], cacheBust: true, filter: pmFilter, fontEmbedCSS: window.PM_LATO_FONTFACE_CSS || '' }), 60000, 'rendu de la slide');
        } catch (e) {
          slideErr = e;
        } finally {
          undoMaps();
          inlined.undo();
          undoFreeze();
          undoShadows();
        }
        if (slideErr) {
          failedSlides.push(chapter);
          if (window.console) console.warn('[export] slide non capturee (' + chapter + ') : ' + pmDescribeError(slideErr), slideErr);
          if (opts.onSlide) opts.onSlide(visible[j], null);
          continue;
        }
        if (inlined.failed.length) failedImages = failedImages.concat(inlined.failed);
        var links = [];
        document.querySelectorAll('.slide.active a[href]').forEach(function (a) {
          var href = a.href; if (!href || href.indexOf('javascript:') === 0) return;
          var el = a.closest('.testimonial-card') || a, r = el.getBoundingClientRect();
          if ((r.width < 5 || r.height < 5) && a.parentElement) r = a.parentElement.getBoundingClientRect();
          if (r.width < 5 || r.height < 5) return;
          links.push({ x: r.x, y: r.y, w: r.width, h: r.height, url: href });
        });
        out.push({ img: img, links: links, vw: vw, vh: vh, failedImages: inlined.failed, chapter: chapter });
        if (opts.onSlide) opts.onSlide(visible[j], out[out.length - 1]);
      }
    } finally { goToSlide(keep); st.remove(); }
    return { caps: out, vw: vw, vh: vh, failedImages: failedImages, failedSlides: failedSlides };
  }
  // Un simple dimmer : le retour visuel de progression vit desormais dans la
  // carte (pm-progress-card), le libelle du lien n'a plus besoin de compter.
  function pmBtnBusy(btn, on) { if (!btn) return; btn.style.pointerEvents = on ? 'none' : ''; btn.style.opacity = on ? '.6' : ''; }
  // Les deux types de perte possibles, des images manquantes dans une slide
  // presente et des slides entieres absentes du fichier (pmCapture, resilience
  // par slide), combines sur une seule ligne plutot que l'un ecrasant l'autre.
  // Sert de sous-titre a la carte quand l'export reussit avec une reserve.
  function pmDownloadExtra(res) {
    var parts = [];
    if (res.failedSlides && res.failedSlides.length) parts.push(res.failedSlides.length + ' slide(s) non exportée(s)');
    if (res.failedImages && res.failedImages.length) parts.push(res.failedImages.length + ' image(s) manquante(s)');
    return parts.join(', ');
  }
  // ===== Carte de progression d'export =====
  // Remplace le toast "Génération du..." et le toast final, plus le libelle du
  // lien du popover qui comptait les slides. Vit entierement dans la PAGE
  // REELLE, jamais dans la copie hors ecran de pmOffscreenClone : elle doit
  // deja exister au moment du clic pour rester visible tout du long, donc au
  // moment ou pmOffscreenClone lit document.documentElement.outerHTML elle en
  // fait deja partie. C'est pmFilter, plus haut (classe 'pm-progress-card'),
  // qui l'exclut de la capture elle-meme, pas un ordre d'insertion.
  var pmExportBusy = false;
  var pmCardQuipTimer = null;
  var PM_CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.4l5 5.2L19.5 6.6"/></svg>';
  var PM_ERR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="8" x2="12" y2="13"/><circle cx="12" cy="16.3" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="9"/></svg>';
  function pmCardEl() { return document.querySelector('.pm-progress-card'); }
  function pmCardCss() {
    if (document.getElementById('pm-pc-css')) return;
    var st = document.createElement('style');
    st.id = 'pm-pc-css';
    st.textContent =
      '.pm-progress-card{position:fixed;left:50%;bottom:calc(var(--banner-h) + 18px);transform:translateX(-50%);z-index:100050;width:330px;max-width:calc(100vw - 32px);background:' + AY_TOKENS['tint-white'] + ';color:' + AY_TOKENS['ui-ink'] + ';border-radius:16px;box-shadow:0 18px 48px rgba(2,30,60,.28);padding:16px 18px 14px;font-family:Lato,system-ui,Arial,sans-serif;animation:pmPcRise .4s cubic-bezier(.22,1,.36,1) both}'
      + '@keyframes pmPcRise{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translate(-50%,0)}}'
      + '.pm-pc-row{display:flex;align-items:center;gap:18px}'
      // La colonne de l'icone est volontairement plus large que la carte visible
      // du dessus : les deux cartes decalees derriere (translate + rotate) ont
      // besoin de cette marge pour ne jamais deborder sur l'ecart avec le texte.
      + '.pm-pc-pile{position:relative;flex:0 0 auto}'
      // PDF : pages debout, coin corne en haut a droite de la feuille du dessus.
      // PowerPoint : diapositives couchees 16:9, filet degrade en haut, comme la
      // maquette de reference. Meme jeu de cartes dans les deux cas.
      + '.pm-progress-card.fmt-pdf .pm-pc-pile{width:38px;height:46px}'
      + '.pm-progress-card.fmt-pptx .pm-pc-pile{width:54px;height:36px}'
      + '.pm-pc-pile b{position:absolute;inset:3px;border-radius:5px;background:' + AY_TOKENS['tint-white'] + ';border:1.5px solid rgba(0,174,239,.45);box-shadow:0 2px 6px rgba(0,74,118,.14)}'
      + '.pm-pc-pile b:nth-child(1){transform:translate(-3px,3px) rotate(-6deg);opacity:.5}'
      + '.pm-pc-pile b:nth-child(2){transform:translate(-1.5px,1.5px) rotate(-3deg);opacity:.75}'
      + '.pm-progress-card.fmt-pptx .pm-pc-pile b:nth-child(3)::after{content:"";position:absolute;left:6px;right:9px;top:6px;height:3.5px;border-radius:3px;background:linear-gradient(90deg,' + AY_TOKENS['gradient-blue-start'] + ',' + AY_TOKENS['gradient-green-end'] + ')}'
      + '.pm-progress-card.fmt-pdf .pm-pc-pile b:nth-child(3)::before{content:"";position:absolute;top:0;right:0;width:0;height:0;border-style:solid;border-width:0 9px 9px 0;border-color:transparent ' + AY_TOKENS['ui-mist-3'] + ' transparent transparent;border-top-right-radius:5px}'
      // L'envol part vers le haut et legerement vers la gauche, a l'oppose du
      // texte qui est a droite de la pile, et s'est deja efface avant de
      // sortir de la carte (opacite a 0 bien avant le bord haut). Le texte
      // garde en plus un z-index au-dessus de la pile, au cas ou.
      + '.pm-pc-pile b.pm-pc-fly{animation:pmPcFly .85s cubic-bezier(.4,0,.2,1) forwards;z-index:0}'
      + '@keyframes pmPcFly{0%{transform:none;opacity:1}45%{transform:translate(-9px,-22px) rotate(-9deg);opacity:.7}100%{transform:translate(-15px,-38px) rotate(-15deg);opacity:0}}'
      // Etiquette PDF/PPT posee sur la pile, a cheval sur le bord bas.
      + '.pm-pc-badge{position:absolute;left:50%;bottom:-3px;transform:translateX(-50%);background:' + AY_TOKENS['tint-white'] + ';color:' + AY_TOKENS['blue-dark'] + ';font-family:Lato,system-ui,Arial,sans-serif;font-weight:900;font-size:8px;letter-spacing:.5px;padding:1px 5px;border-radius:4px;box-shadow:0 1px 3px rgba(0,74,118,.25);border:1px solid rgba(0,74,118,.15);z-index:2}'
      + '.pm-pc-text{min-width:0;flex:1 1 auto;position:relative;z-index:1}'
      + '.pm-pc-title{font-size:13.5px;font-weight:800;color:' + AY_TOKENS['blue-dark'] + ';line-height:1.25;white-space:nowrap}'
      + '.pm-pc-count{font-size:12px;color:' + AY_TOKENS['ui-slate'] + ';margin-top:2px;font-variant-numeric:tabular-nums}'
      + '.pm-pc-bar{height:6px;border-radius:6px;background:' + AY_TOKENS['ui-mist-1'] + ';overflow:hidden;margin-top:13px}'
      + '.pm-pc-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,' + AY_TOKENS['gradient-blue-start'] + ',' + AY_TOKENS['gradient-green-end'] + ');border-radius:6px;transition:width .35s ease}'
      + '.pm-pc-status{font-size:12px;color:' + AY_TOKENS['ui-slate'] + ';margin-top:9px;min-height:15px}'
      + '.pm-pc-status span{display:inline-block;opacity:0;transition:opacity .35s ease}'
      + '.pm-pc-status span.show{opacity:1}'
      + '.pm-pc-ok{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:' + AY_TOKENS['gradient-green-end'] + ';display:flex;align-items:center;justify-content:center;animation:pmPcPop .45s cubic-bezier(.3,1.6,.5,1) both}'
      + '.pm-pc-ok svg{width:18px;height:18px;color:' + AY_TOKENS['tint-white'] + '}'
      + '@keyframes pmPcPop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}'
      + '.pm-pc-err{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:' + AY_TOKENS['ui-navy'] + ';display:flex;align-items:center;justify-content:center}'
      + '.pm-pc-err svg{width:16px;height:16px;color:' + AY_TOKENS['tint-white'] + '}'
      + '@media (prefers-reduced-motion: reduce){.pm-progress-card{animation:none}.pm-pc-pile b.pm-pc-fly{display:none}.pm-pc-ok{animation:none}}';
    document.head.appendChild(st);
  }
  function pmCardRemove() {
    var el = pmCardEl(); if (el) el.remove();
    if (pmCardQuipTimer) { clearTimeout(pmCardQuipTimer); pmCardQuipTimer = null; }
  }
  function pmCardShow(kind) {
    pmCardCss();
    pmCardRemove();
    var card = document.createElement('div');
    card.className = 'pm-progress-card fmt-' + kind;
    card.setAttribute('role', 'status');
    card.setAttribute('aria-live', 'polite');
    card.innerHTML =
      '<div class="pm-pc-row">'
      + '<div class="pm-pc-pile"><b></b><b></b><b></b><span class="pm-pc-badge">' + (kind === 'pptx' ? 'PPT' : 'PDF') + '</span></div>'
      + '<div class="pm-pc-text"><div class="pm-pc-title"></div><div class="pm-pc-count"></div></div>'
      + '</div>'
      + '<div class="pm-pc-bar"><i></i></div>'
      + '<div class="pm-pc-status"><span></span></div>';
    card.querySelector('.pm-pc-title').textContent = ayT(kind === 'pptx' ? 'pmPptxTitle' : 'pmPdfTitle');
    document.body.appendChild(card);
    return card;
  }
  // Avance d'une slide : compteur, barre, une carte qui s'envole de la pile
  // (desactivee sous reduced motion, CSS ci-dessus), et la ligne de statut qui
  // tourne tous les 3 crans environ sur un fondu doux plutot qu'un changement sec.
  function pmCardTick(n, t) {
    var card = pmCardEl(); if (!card || !n) return;
    var count = card.querySelector('.pm-pc-count');
    if (count) count.textContent = ayT('pmSlideOf').replace('{n}', n).replace('{t}', t);
    var bar = card.querySelector('.pm-pc-bar i');
    if (bar) bar.style.width = Math.round(n / t * 100) + '%';
    var top = card.querySelector('.pm-pc-pile b:nth-child(3)');
    if (top) {
      var fly = top.cloneNode(); fly.className = 'pm-pc-fly'; top.parentNode.appendChild(fly);
      setTimeout(function () { fly.remove(); }, 900);
    }
    var quips = ayT('pmQuips') || [];
    if (!quips.length) return;
    var idx = Math.min(quips.length - 1, Math.floor((n - 1) / 3));
    var span = card.querySelector('.pm-pc-status span');
    if (span && span.dataset.idx !== String(idx)) {
      span.dataset.idx = String(idx);
      span.classList.remove('show');
      clearTimeout(pmCardQuipTimer);
      pmCardQuipTimer = setTimeout(function () {
        span.textContent = quips[idx] + '…';
        span.classList.add('show');
      }, 180);
    }
  }
  function pmCardFinish(kind, extraMsg) {
    var card = pmCardEl(); if (!card) return;
    clearTimeout(pmCardQuipTimer);
    var pile = card.querySelector('.pm-pc-pile');
    if (pile) pile.outerHTML = '<div class="pm-pc-ok">' + PM_CHECK_SVG + '</div>';
    var title = card.querySelector('.pm-pc-title');
    if (title) title.textContent = ayT(kind === 'pptx' ? 'pmPptxDone' : 'pmPdfDone');
    var count = card.querySelector('.pm-pc-count');
    if (count) count.textContent = extraMsg || '';
    var bar = card.querySelector('.pm-pc-bar i'); if (bar) bar.style.width = '100%';
    var status = card.querySelector('.pm-pc-status'); if (status) status.style.display = 'none';
    setTimeout(function () { card.remove(); }, 3500); // cette carte-ci, jamais celle d'un export lancé entre-temps
  }
  function pmCardError(kind) {
    var card = pmCardEl() || pmCardShow(kind);
    clearTimeout(pmCardQuipTimer);
    var pile = card.querySelector('.pm-pc-pile');
    if (pile) pile.outerHTML = '<div class="pm-pc-err">' + PM_ERR_SVG + '</div>';
    var count = card.querySelector('.pm-pc-count');
    if (count) count.textContent = ayT('pmError');
    var bar = card.querySelector('.pm-pc-bar i'); if (bar) bar.style.width = '0%';
    var status = card.querySelector('.pm-pc-status'); if (status) status.style.display = 'none';
    setTimeout(function () { card.remove(); }, 3500); // cette carte-ci, jamais celle d'un export lancé entre-temps
  }
  // Rend chaque slide comme si la fenetre du commercial faisait exactement
  // 1280x720, quelle que soit sa vraie fenetre (portable sans plein ecran,
  // barre de favoris, ecran 16:10...). window.innerWidth est en lecture
  // seule, et le redefinir ne tromperait que le calcul de fitSlide lui-meme :
  // le reste de la mise en page (media queries, unites vw, largeur du rail de
  // navigation) resterait cale sur la vraie fenetre, exactement le rognage /
  // la mauvaise echelle que pmCapture met deja en garde plus haut a propos
  // d'une taille figee en dur. Un iframe hors ecran donne une VRAIE fenetre
  // 1280x720 a tous les etages (fitSlide ET le CSS), sans jamais toucher a
  // l'ecran du commercial : rien n'y bouge, l'export entier se deroule dans
  // ce clone jetable, detruit qu'il reussisse ou non. 1280x720 est la fenetre
  // de l'export serveur (deck.pdf), donc les deux exports cadrent pareil : a
  // 1920x1080, fitSlide plafonne a son echelle de design (1,2) et une slide
  // legere ne remplissait plus la page.
  function pmOffscreenClone() {
    return new Promise(function (resolve, reject) {
      var ifr = document.createElement('iframe');
      ifr.setAttribute('data-pm-offscreen', '1');
      ifr.setAttribute('aria-hidden', 'true');
      ifr.tabIndex = -1;
      ifr.style.cssText = 'position:fixed;top:0;left:-10000px;width:1280px;height:720px;border:0;pointer-events:none;';
      var settled = false;
      var to = setTimeout(function () {
        if (settled) return; settled = true; ifr.remove();
        reject(new Error('la fenetre de capture 1280x720 ne repond pas'));
      }, 20000);
      ifr.onerror = function () {
        if (settled) return; settled = true; clearTimeout(to); ifr.remove();
        reject(new Error('copie hors ecran introuvable'));
      };
      // Sonde directement plutot que d'attendre 'load' : un srcdoc peut
      // charger sans jamais emettre ce second load une fois le document
      // initial about:blank deja pris en compte par le navigateur, or c'est
      // justement ce qui s'est produit a l'essai (readonly a about:srcdoc,
      // totalement prete, sans que 'load' se declenche).
      document.body.appendChild(ifr);
      (function poll() {
        if (settled) return;
        try {
          var w = ifr.contentWindow;
          // totalSlides is declared "const" at top level : that binding is
          // real inside the iframe's own scripts (goToSlide reads it directly),
          // but a top-level const/let never becomes a window PROPERTY, so
          // w.totalSlides would read undefined forever. Check the DOM instead,
          // it carries the same count and is a real window/document property.
          if (w && typeof w.pmCapture === 'function'
            && w.document.querySelector('.brand-banner')
            && w.document.querySelectorAll('.slide').length > 0) {
            settled = true; clearTimeout(to); resolve(ifr); return;
          }
        } catch (e) { }
        setTimeout(poll, 40);
      })();
      // Copie exacte du DOM actuel (edits de personnalisation, slides masquees
      // comprises, puisque cet etat vit deja dans le DOM) : le moteur redemarre
      // dedans, a une vraie taille 1280x720.
      // Sans loading="lazy" ni decoding="async" : la copie est hors ecran, WebKit n'y
      // charge jamais une image differee (logos partenaires a 0 px, grille vide), et
      // une image decodee a part manque a l'instantane que peint html-to-image.
      ifr.srcdoc = '<!doctype html>' + document.documentElement.outerHTML.replace(/\s(loading=(["'])lazy|decoding=(["'])async)\2?\3?/g, '');
    });
  }
  async function pmCaptureOffscreen(progress, opts) {
    var ifr = await pmOffscreenClone();
    try {
      await pmLoadScript(ENGINE_BASE + 'html-to-image.js', ifr.contentDocument);
      await pmLoadScript(ENGINE_BASE + 'vendor/lato/lato-embed.js', ifr.contentDocument);
      return await ifr.contentWindow.pmCapture(progress, opts);
    } finally {
      ifr.remove();
    }
  }
  // Assemblage du fichier a partir de captures deja faites (res.caps), sans
  // rien recapturer : sert l'export direct comme le choix des slides.
  var PM_LIBS = { pdf: 'jspdf.umd.min.js', pptx: 'pptxgen.bundle.js' };
  var pmLibLoads = {};
  function pmLoadLib(kind) { return pmLibLoads[kind] || (pmLibLoads[kind] = pmLoadScript(ENGINE_BASE + PM_LIBS[kind]).catch(function (e) { delete pmLibLoads[kind]; throw e; })); }
  async function pmSaveFile(kind, res) {
    await pmLoadLib(kind);
    var s = PM_W_IN / res.vw, PH = PM_W_IN * res.vh / res.vw;
    if (kind === 'pptx') {
      var pptx = new PptxGenJS(); pptx.defineLayout({ name: 'AY', width: PM_W_IN, height: PH }); pptx.layout = 'AY';
      res.caps.forEach(function (c) {
        var sl = pptx.addSlide(); sl.addImage({ data: c.img, x: 0, y: 0, w: PM_W_IN, h: PH });
        c.links.forEach(function (l) { sl.addText(' ', { x: l.x * s, y: l.y * s, w: l.w * s, h: l.h * s, hyperlink: { url: l.url }, fill: { color: 'FFFFFF', transparency: 100 }, line: { type: 'none' }, margin: 0 }); });
      });
      await pptx.writeFile({ fileName: deckKey + '-personnalise.pptx' });
      return;
    }
    var JsPDF = window.jspdf.jsPDF, pdf = new JsPDF({ orientation: 'landscape', unit: 'in', format: [PM_W_IN, PH] });
    res.caps.forEach(function (c, idx) {
      if (idx) pdf.addPage([PM_W_IN, PH], 'landscape');
      pdf.addImage(c.img, 'JPEG', 0, 0, PM_W_IN, PH);
      c.links.forEach(function (l) { pdf.link(l.x * s, l.y * s, l.w * s, l.h * s, { url: l.url }); });
    });
    pdf.save(deckKey + '-personnalise.pdf');
  }
  // Export direct, toutes les slides visibles, sans fenetre de choix. Reste
  // expose pour test_export_local.py et comme repli si le choix ne s'ouvre pas.
  async function pmExport(kind, btn) {
    if (pmExportBusy) return; pmExportBusy = true;
    var pop = document.querySelector('.pdf-popover'); if (pop) pop.classList.remove('visible');
    pmBtnBusy(btn, true);
    pmCardShow(kind);
    try {
      await pmLoadLib(kind);
      var res = await pmCaptureOffscreen(function (n, t) { pmCardTick(n, t); });
      if (!res.caps.length) throw new Error('aucune slide capturee');
      await pmSaveFile(kind, res);
      track('deck_download', { format: kind, hidden_count: state.slidesHidden.length });
      pmCardFinish(kind, pmDownloadExtra(res));
    } catch (err) { if (window.console) console.warn('[perso] ' + kind, err); pmCardError(kind); }
    pmBtnBusy(btn, false);
    pmExportBusy = false;
  }
  function pmExportPptx(btn) { return pmExport('pptx', btn); }
  function pmExportPdf(btn) { return pmExport('pdf', btn); }

  // ===== Choix des slides a l'export =====
  // L'editeur prepare ce qu'on PRESENTE, l'export ce qu'on ENVOIE. Le choix
  // fait ici ne vaut que pour ce fichier : il part des slides visibles a
  // l'ecran mais n'ecrit rien en retour, ni dans les slides masquees de
  // l'editeur ni dans le lien partage. Toutes les slides sont capturees des
  // l'ouverture, dans l'ordre du deck, et chaque capture devient la vignette
  // de sa carte : une fois les cases cochees, le fichier est souvent deja
  // pret a assembler. Toutes cochees sur un deck intact, c'est le fichier
  // statique a cote de index.html qui part, instantane comme avant.
  function pmPickCss() {
    if (document.getElementById('pm-pick-css')) return;
    var st = document.createElement('style');
    st.id = 'pm-pick-css';
    st.textContent =
      '.pm-ovl.pm-pick{display:block;background:' + AY_TOKENS['ui-mist-5'] + ';overflow:auto;-webkit-overflow-scrolling:touch}'
      + '.pm-pick-bar{position:sticky;top:16px;z-index:2;margin:16px auto 0;width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;padding:6px 6px 6px 16px;background:' + AY_TOKENS['tint-white'] + ';border:1px solid ' + AY_TOKENS['ui-border-soft'] + ';border-radius:12px;box-shadow:0 8px 28px rgba(8,24,44,.12)}'
      + '.pm-pick-lbl{font-size:14px;color:' + AY_TOKENS['ui-slate'] + ';padding-right:10px;margin-right:4px;border-right:1px solid ' + AY_TOKENS['ui-mist-11'] + '}'
      + '.pm-pick-bar button{font:inherit;font-size:14px;font-weight:600;border:0;border-radius:8px;padding:8px 12px;cursor:pointer;background:transparent;color:' + AY_TOKENS['ui-ink'] + '}'
      + '.pm-pick-bar button:hover{background:' + AY_TOKENS['ui-mist-1'] + '}'
      + '.pm-pick-bar .pm-pick-go{background:' + AY_TOKENS['ui-navy'] + ';color:' + AY_TOKENS['tint-white'] + '}'
      + '.pm-pick-bar .pm-pick-go:hover{background:' + AY_TOKENS['ui-blue-active'] + '}'
      + '.pm-pick-bar .pm-pick-go:disabled{background:' + AY_TOKENS['ui-mist-9'] + ';color:' + AY_TOKENS['ui-slate-disabled'] + ';cursor:default}'
      + '.pm-pick-status{text-align:center;font-size:13px;color:' + AY_TOKENS['ui-slate-hint'] + ';min-height:18px;margin:12px 16px 0}'
      + '.pm-pick-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:28px 22px;padding:20px 32px 48px;max-width:1800px;margin:0 auto;box-sizing:border-box}'
      + '@media (max-width:600px){.pm-pick-grid{padding:16px 16px 40px;grid-template-columns:1fr 1fr;gap:18px 12px}.pm-pick-lbl{display:none}}'
      + '.pm-pick-card{cursor:pointer;user-select:none;-webkit-user-select:none}'
      + '.pm-pick-name{font-size:13px;color:' + AY_TOKENS['ui-slate-dark'] + ';margin:0 0 7px 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '.pm-pick-name b{font-weight:700;color:' + AY_TOKENS['ui-ink'] + ';margin-right:6px}'
      + '.pm-pick-thumb{position:relative;aspect-ratio:16/9;background:' + AY_TOKENS['tint-white'] + ';border-radius:6px;overflow:hidden;box-shadow:0 0 0 1px ' + AY_TOKENS['ui-border-soft'] + ',0 4px 14px rgba(8,24,44,.08);transition:box-shadow .15s,opacity .15s}'
      + '.pm-pick-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
      + '.pm-pick-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12px;text-align:center;font-size:13px;color:' + AY_TOKENS['ui-slate-hint'] + ';background:linear-gradient(100deg,' + AY_TOKENS['ui-mist-6'] + ' 30%,' + AY_TOKENS['ui-mist-1'] + ' 50%,' + AY_TOKENS['ui-mist-6'] + ' 70%);background-size:300% 100%;animation:pmPickShim 1.6s linear infinite}'
      + '.pm-ready .pm-pick-ph{display:none}.pm-fail .pm-pick-ph{animation:none;background:' + AY_TOKENS['ui-mist-6'] + ';color:' + AY_TOKENS['ui-red'] + '}'
      + '@keyframes pmPickShim{from{background-position:100% 0}to{background-position:0 0}}'
      + '@media (prefers-reduced-motion:reduce){.pm-pick-ph{animation:none}}'
      + '.pm-pick-on .pm-pick-thumb{box-shadow:0 0 0 3px ' + AY_TOKENS['blue-primary'] + ',0 6px 18px rgba(8,24,44,.12)}'
      + '.pm-pick-card:not(.pm-pick-on) .pm-pick-thumb{opacity:.55}'
      + '.pm-pick-card:not(.pm-pick-on):hover .pm-pick-thumb{opacity:.8}'
      + '.pm-pick-chk{position:absolute;top:10px;left:10px;z-index:1;width:26px;height:26px;border-radius:50%;box-sizing:border-box;border:2px solid ' + AY_TOKENS['ui-border'] + ';background:' + AY_TOKENS['tint-white'] + ';display:flex;align-items:center;justify-content:center;color:transparent;box-shadow:0 1px 4px rgba(8,24,44,.18)}'
      + '.pm-pick-chk svg{width:15px;height:15px}'
      + '.pm-pick-on .pm-pick-chk{background:' + AY_TOKENS['blue-primary'] + ';border-color:' + AY_TOKENS['blue-primary'] + ';color:' + AY_TOKENS['tint-white'] + '}'
      + '.pm-pick-card:focus-visible{outline:none}.pm-pick-card:focus-visible .pm-pick-thumb{box-shadow:0 0 0 3px ' + AY_TOKENS['ui-navy'] + '}';
    document.head.appendChild(st);
  }
  // Une vignette legere : la capture fait 3840x2160, et vingt images de
  // cette taille affichees ensemble occuperaient des centaines de Mo une fois
  // decodees. On la redessine une fois a 480 px de large.
  function pmThumb(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () {
        var cv = document.createElement('canvas');
        cv.width = 480; cv.height = Math.round(480 * im.naturalHeight / im.naturalWidth);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        res(cv.toDataURL('image/jpeg', 0.82));
      };
      im.onerror = rej;
      im.src = src;
    });
  }
  function pmPickSlides(kind, staticHref, staticName) {
    if (pmExportBusy) return; pmExportBusy = true;
    var pop = document.querySelector('.pdf-popover'); if (pop) pop.classList.remove('visible');
    pmPickCss();
    // idx : les slides proposées. Le client d'un lien ?pm= ne voit pas celles que le
    // commercial a masquées ; le commercial les voit décochées et peut les reprendre.
    var idx = [];
    for (var a = 0; a < slides.length; a++) if (!ayClientLink() || !pmSlideHidden(a)) idx.push(a);
    var total = idx.length, caps = {}, settled = 0, capErr = null, signal = { aborted: false }, notify = null, closed = false;
    var picked = [];
    for (var i = 0; i < total; i++) picked[i] = !pmSlideHidden(idx[i]);
    var fmt = kind === 'pptx' ? 'PowerPoint' : 'PDF';

    var ov = document.createElement('div');
    ov.className = 'pm-ovl pm-pick';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="pm-pick-bar"><span class="pm-pick-lbl"></span>'
      + '<button type="button" class="pm-pick-all"></button>'
      + '<button type="button" class="pm-pick-cancel"></button>'
      + '<button type="button" class="pm-pick-go"></button></div>'
      + '<div class="pm-pick-status" aria-live="polite"></div>'
      + '<div class="pm-pick-grid"></div>';
    ov.querySelector('.pm-pick-lbl').textContent = ayT('pmPickTitle');
    ov.setAttribute('aria-label', ayT('pmPickTitle'));
    ov.querySelector('.pm-pick-cancel').textContent = ayT('pmPickCancel');
    var grid = ov.querySelector('.pm-pick-grid'), btnAll = ov.querySelector('.pm-pick-all'), btnGo = ov.querySelector('.pm-pick-go'), status = ov.querySelector('.pm-pick-status');
    var cards = idx.map(function (n, i) {
      var s = slides[n], c = document.createElement('div');
      c.className = 'pm-pick-card';
      c.tabIndex = 0;
      c.setAttribute('role', 'checkbox');
      c.innerHTML = '<div class="pm-pick-name"><b></b><span></span></div>'
        + '<div class="pm-pick-thumb"><span class="pm-pick-chk">' + PM_CHECK_SVG + '</span><span class="pm-pick-ph"></span></div>';
      var chapter = slideTitle(s) || s.dataset.chapter || 'slide';
      c.querySelector('b').textContent = String(i + 1);
      c.querySelector('.pm-pick-name span').textContent = chapter;
      c.querySelector('.pm-pick-ph').textContent = chapter;
      c.title = chapter;
      grid.appendChild(c);
      return c;
    });
    function selected() { var out = []; for (var k = 0; k < total; k++) if (picked[k]) out.push(k); return out; }
    function render() {
      cards.forEach(function (c, k) { c.classList.toggle('pm-pick-on', picked[k]); c.setAttribute('aria-checked', picked[k] ? 'true' : 'false'); });
      var n = selected().length;
      btnAll.textContent = ayT(n === total ? 'pmPickNone' : 'pmPickAll');
      btnGo.textContent = ayT('pmPickGo').replace('{n}', n).replace('{s}', ayT(n > 1 ? 'pmPickMany' : 'pmPickOne')).replace('{f}', fmt);
      btnGo.disabled = !n;
    }
    function renderStatus() {
      status.textContent = (settled < total && !capErr) ? ayT('pmPickPrep').replace('{n}', settled).replace('{t}', total) : '';
    }
    var lastClicked = null;
    function toggle(k, shift) {
      var on = !picked[k];
      if (shift && lastClicked !== null) { var lo = Math.min(lastClicked, k), hi = Math.max(lastClicked, k); for (var m = lo; m <= hi; m++) picked[m] = on; }
      else picked[k] = on;
      lastClicked = k;
      render();
    }
    grid.addEventListener('click', function (e) { var c = e.target.closest('.pm-pick-card'); if (c) toggle(cards.indexOf(c), e.shiftKey); });
    grid.addEventListener('keydown', function (e) {
      var c = e.target.closest('.pm-pick-card');
      if (c && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggle(cards.indexOf(c), e.shiftKey); }
    });
    btnAll.addEventListener('click', function () { var all = selected().length !== total; for (var k = 0; k < total; k++) picked[k] = all; render(); });
    btnGo.addEventListener('click', go);
    ov.querySelector('.pm-pick-cancel').addEventListener('click', cancel);
    // Les touches du deck (fleches, P, E...) ne doivent pas agir sous la
    // fenetre de choix, Echap la ferme. Une touche venue d'une carte atteint
    // d'abord la grille (espace, Entree), puis s'arrete sur la fenetre.
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancel(); return; }
      if (!ov.contains(e.target)) e.stopPropagation();
    }
    ov.addEventListener('keydown', function (e) { e.stopPropagation(); });
    window.addEventListener('keydown', onKey, true); // window passe avant les raccourcis posés sur document
    function close() {
      if (closed) return; closed = true;
      window.removeEventListener('keydown', onKey, true);
      ov.remove();
    }
    // La capture abandonnée finit seule en arrière-plan (sa copie hors écran se nettoie
    // dans pmCaptureOffscreen) : l'export suivant n'a pas à l'attendre.
    function cancel() {
      signal.aborted = true;
      close();
      release();
    }
    function release() { pmExportBusy = false; }

    render(); renderStatus();
    pmLoadLib(kind).catch(function () { });
    var capP = pmCaptureOffscreen(null, {
      only: idx, signal: signal,
      onSlide: function (n, cap) {
        var k = idx.indexOf(n); caps[k] = cap; settled++;
        if (!closed) renderStatus();
        if (cap) pmThumb(cap.img).then(function (url) {
          var img = document.createElement('img'); img.alt = ''; img.src = url;
          cards[k].querySelector('.pm-pick-thumb').appendChild(img);
          cards[k].classList.add('pm-ready');
        }).catch(function () { });
        else { cards[k].classList.add('pm-fail'); cards[k].querySelector('.pm-pick-ph').textContent = ayT('pmPickFail'); }
        if (notify) notify();
      }
    });
    capP.then(function () { if (notify) notify(); }, function (err) {
      capErr = err || new Error('capture');
      if (window.console) console.warn('[perso] choix des slides', err);
      if (!closed) { renderStatus(); status.textContent = ayT('pmError'); }
      if (notify) notify();
    });
    // Apres le lancement de la capture : la copie hors ecran lit le DOM au
    // moment de l'appel, elle ne contient donc pas cette fenetre.
    document.body.appendChild(ov);
    btnGo.focus();

    async function go() {
      var sel = selected();
      if (!sel.length) return;
      if (staticHref && sel.length === total && !(window.pmHasEdits && window.pmHasEdits())) {
        signal.aborted = true;
        close();
        // Le fichier publié part tel quel : c'est un téléchargement comme un autre, compté une
        // fois ici, et le lien de service ne passe pas aussi pour un clic sur un lien.
        track('deck_download', { format: kind, hidden_count: 0, picked: total, static: true });
        var dl = document.createElement('a'); dl.href = staticHref; dl.setAttribute('download', staticName || ''); dl.setAttribute('data-no-track', '');
        document.body.appendChild(dl); dl.click(); dl.remove();
        release();
        return;
      }
      close();
      pmCardShow(kind);
      try {
        await new Promise(function (res, rej) {
          notify = function () {
            var have = sel.filter(function (k) { return k in caps; }).length;
            pmCardTick(have, sel.length);
            if (have === sel.length) res();
            else if (capErr) rej(capErr);
          };
          notify();
        });
        var got = sel.map(function (k) { return caps[k]; }).filter(Boolean);
        if (!got.length) throw new Error('aucune slide capturee');
        var res = {
          caps: got, vw: got[0].vw, vh: got[0].vh,
          failedImages: got.reduce(function (acc, c) { return acc.concat(c.failedImages || []); }, []),
          failedSlides: sel.filter(function (k) { return !caps[k]; }).map(function (k) { return slides[idx[k]].dataset.chapter || ('slide ' + (k + 1)); })
        };
        await pmSaveFile(kind, res);
        track('deck_download', { format: kind, hidden_count: total - sel.length, picked: sel.length });
        pmCardFinish(kind, pmDownloadExtra(res));
      } catch (err) { if (window.console) console.warn('[perso] ' + kind, err); pmCardError(kind); }
      notify = null;
      signal.aborted = true;
      capP.then(release, release);
    }
  }
  // Single download/share entry = the Ayming-logo popover (engine). Expose the
  // generators + an "edited?" test so the popover serves the static deck when
  // unmodified (instant) and a browser-captured personalized file when edited.
  // Les IIFE voisines n'ont pas acces a track(), qui vit dans cette portee.
  window.pmTrack = track;
  window.pmNotesOpen = openPresenter;
  window.pmExportPptx = pmExportPptx;
  window.pmExportPdf = pmExportPdf;
  window.pmPickSlides = pmPickSlides;
  // Appele depuis le PARENT sur ifr.contentWindow.pmCapture (pmCaptureOffscreen) :
  // execute dans le contexte de l'iframe hors ecran, donc avec le document et le
  // window de CE clone, jamais celui du commercial.
  window.pmCapture = pmCapture;
  // Etat a emporter dans une autre langue : tout sauf les textes, ecrits dans la langue quittee.
  window.pmCarry = function () { var st = toStored(state); st.text = {}; delete st.pub; return isBlankState(st) ? '' : JSON.stringify(st); };
  window.pmHasEdits = function () { return !!(Object.keys(state.text).length || state.masked.length || Object.keys(state.opacity).length || state.slidesHidden.length); };
  window.pmCopyLink = function () { openShareDialog(); };
  function openShareDialog() {
    var ov = document.createElement('div'); ov.className = 'pm-ovl';
    ov.innerHTML = '<div class="pm-dlg pm-share">'
      + '<div class="pm-share-icon">' + ICO('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>', 20) + '</div>'
      + '<div class="pm-dlg-title">' + ayT('shareTitle') + '</div>'
      + '<div class="pm-dlg-sub">' + ayT('shareSub') + '</div>'
      + '<div class="pm-ac-wrap"><input class="pm-dlg-input" type="text" placeholder="' + ayT('shareCompany') + '" autocomplete="off" spellcheck="false"><div class="pm-ac"></div></div>'
      + '<div class="pm-dlg-btns"><button class="pm-dlg-cancel">' + ayT('pmPickCancel') + '</button><button class="pm-dlg-go">' + ayT('shareGo') + '</button></div>'
      + '</div>';
    var input = ov.querySelector('.pm-dlg-input');
    var acBox = ov.querySelector('.pm-ac');
    document.body.appendChild(ov);
    // Company autocomplete on the public SIRENE search (recherche-entreprises, no
    // key and no auth). Picking an entreprise spells the company the same way on
    // every share and attaches its SIREN, so one company stops reaching the
    // analytics under three spellings. A name the API does not know still works:
    // the field stays free text and the SIREN is simply absent.
    var acList = [], acHi = -1, acTimer = null, acPicked = null, acSeq = 0;
    function acOpen() { return acBox.className.indexOf('on') >= 0; }
    function acClose() { acBox.className = 'pm-ac'; acBox.innerHTML = ''; acList = []; acHi = -1; }
    function acRender() {
      if (!acList.length) { acClose(); return; }
      acBox.innerHTML = acList.map(function (r, i) {
        var city = (r.siege && r.siege.libelle_commune) || '';
        var sub = city && r.siren ? city + ' · ' + r.siren : (city || r.siren || '');
        return '<div class="pm-ac-item' + (i === acHi ? ' hi' : '') + '" data-i="' + i + '">'
          + ayEsc(r.nom_complet || r.nom_raison_sociale || '')
          + '<span class="pm-ac-sub">' + ayEsc(sub) + '</span></div>';
      }).join('');
      acBox.className = 'pm-ac on';
    }
    function acPick(i) {
      var r = acList[i]; if (!r) return;
      acPicked = { name: (r.nom_complet || r.nom_raison_sociale || '').trim(), siren: r.siren || '' };
      input.value = acPicked.name;
      acClose();
    }
    function acSearch(q) {
      var seq = ++acSeq;
      fetch('https://recherche-entreprises.api.gouv.fr/search?per_page=6&etat_administratif=A&q=' + encodeURIComponent(q))
        .then(function (r) { return r.json(); })
        // Only the latest keystroke wins, a slow earlier response must never
        // repaint the list under a rep who has kept typing.
        .then(function (d) { if (seq !== acSeq) return; acList = (d && d.results) || []; acHi = -1; acRender(); })
        .catch(function () { if (seq === acSeq) acClose(); });
    }
    input.addEventListener('input', function () {
      acPicked = null;
      var q = input.value.trim();
      clearTimeout(acTimer);
      if (q.length < 3) { acClose(); return; }
      acTimer = setTimeout(function () { acSearch(q); }, 250);
    });
    // mousedown rather than click, so the input never loses focus before the pick lands.
    acBox.addEventListener('mousedown', function (e) {
      var it = e.target.closest && e.target.closest('.pm-ac-item');
      if (it) { e.preventDefault(); acPick(+it.getAttribute('data-i')); }
    });
    function close() { ov.remove(); }
    function go() {
      var name = acPicked ? acPicked.name : input.value.trim();
      var siren = acPicked ? acPicked.siren : '';
      var link = pmLink();
      if (name) link += (link.indexOf('?') >= 0 ? '&' : '?') + 'to=' + encodeURIComponent(name);
      if (siren) link += '&siren=' + encodeURIComponent(siren);
      track('deck_link_share', Object.assign({ hidden_count: state.slidesHidden.length, recipient: name || '' }, siren ? { siren: siren } : {}));
      copyLink(link).then(function (ok) {
        if (ok) toast(name ? ayT('shareDoneFor').replace('{n}', function () { return name; }) : ayT('shareDone'));
        else toast(ayT('shareFail'));
      });
      close();
    }
    ov.querySelector('.pm-dlg-cancel').addEventListener('click', close);
    ov.querySelector('.pm-dlg-go').addEventListener('click', go);
    input.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (acOpen() && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        acHi += (e.key === 'ArrowDown' ? 1 : -1);
        if (acHi < 0) acHi = acList.length - 1;
        if (acHi >= acList.length) acHi = 0;
        acRender();
        return;
      }
      // Escape closes the suggestion list first, the dialog only on a second press.
      if (e.key === 'Enter') { if (acOpen() && acHi >= 0) { acPick(acHi); return; } go(); }
      else if (e.key === 'Escape') { if (acOpen()) { acClose(); return; } close(); }
    });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    setTimeout(function () { input.focus(); }, 50);
  }

  (function () { var h = document.getElementById('pm-drag'), down = false, ox = 0, oy = 0; h.addEventListener('mousedown', function (e) { down = true; var r = panel.getBoundingClientRect(); panel.style.right = 'auto'; panel.style.left = r.left + 'px'; panel.style.top = r.top + 'px'; ox = e.clientX - r.left; oy = e.clientY - r.top; e.preventDefault(); }); document.addEventListener('mousemove', function (e) { if (!down) return; panel.style.left = (e.clientX - ox) + 'px'; panel.style.top = (e.clientY - oy) + 'px'; }); document.addEventListener('mouseup', function () { down = false; }); })();

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'e' && e.key !== 'E') return;
    // A "?pm=" link is what a rep shares with a client: editing is disabled on it,
    // so the client can never alter the deck and every edit event is guaranteed to
    // originate from a rep editing their own working copy (the bare deck URL).
    if (/[?&]pm=/.test(location.search)) return;
    if (ayKeyIgnored(e)) return;
    e.stopPropagation();
    var opening = panel.style.display === 'none';
    panel.style.display = opening ? 'flex' : 'none';
    // Opening the editor is a definitive Sales signal: lock this browser to "rep"
    // (corrects any earlier client tag from previewing a ?pm= link).
    if (opening) {
      try { localStorage.setItem('ay-role', 'rep'); AY_ROLE = 'rep'; } catch (ex) {}
      // Le guide contextuel de l'editeur ecoute cette annonce.
      document.dispatchEvent(new CustomEvent('ay-editor-open'));
    } else {
      // Closing the editor must fully return to view mode. Collapse the
      // accordions and clear the active mode so no element stays editable or
      // selectable: otherwise clicks keep getting highlighted and links stop
      // opening while the panel is hidden.
      panel.querySelectorAll('.pm-acc').forEach(function (a) { a.classList.remove('open'); });
      applyMode(null);
    }
  }, true);

  // restore auto-draft from a previous session, then render lists
  renderSlides(); renderSaves();
  // A "?pm=" link (shared by a rep, or fed to the export pipeline) wins over the
  // local auto-draft, so the deck shows exactly the personalized state encoded.
  var pmParam = null;
  try { pmParam = new URLSearchParams(location.search).get('pm'); } catch (e) { }
  try {
    if (pmParam) {
      var pmSt = null;
      try { pmSt = pmDecode(pmParam); } catch (e) { pmNotice(ayT('pmLinkBroken')); }
      if (pmSt) applyState(pmSt, { noSave: true });
    }
    else {
      // Le deck s'ouvre tel que publié. Un brouillon qui diffère de sa version enregistrée
      // est proposé dans un bandeau, jamais réappliqué sans le demander.
      var dr = localStorage.getItem('pm:draft:' + deckKey), ds = dr ? JSON.parse(dr) : null, prevV = curVersion;
      setVersion('');
      // Arrivee d'un changement de langue : les masquages de la langue quittee sont
      // reposes tels quels et deviennent le brouillon de celle-ci, sans bandeau. Les textes
      // retouches du brouillon de cette langue restent : seuls les masquages arrivent.
      var carried = null;
      try { carried = sessionStorage.getItem('ay-lang-state'); sessionStorage.removeItem('ay-lang-state'); carried = carried ? JSON.parse(carried) : null; } catch (x) { carried = null; }
      if (carried && !isBlankState(carried)) {
        if (ds) { carried.text = ds.text || {}; carried.pub = ds.pub || {}; }
        noticeStale(applyState(carried)); ds = null;
      }
      var sv = getSaves()[prevV];
      // un texte identique à la page publiée ne compte pas comme retouche
      if (ds && ds.text) Object.keys(ds.text).forEach(function (k) { var el = resolve(k); if (el && pmSameHtml(el.innerHTML, ds.text[k])) delete ds.text[k]; });
      if (!isBlankState(ds) && !(sv && sameState(sv, ds))) offerRestore(ds, prevV);
      else if (ds && isBlankState(ds)) { try { localStorage.removeItem('pm:draft:' + deckKey); } catch (x) { } }
      window.addEventListener('beforeunload', function (e) { if (window.__ayLangCarry && !Object.keys(state.text).length) return; if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });
    }
  } catch (e) { if (window.console) console.warn('[perso] restauration', e); }
  function offerRestore(ds, v) {
    var ts = 0; try { ts = +localStorage.getItem('pm:draftts:' + deckKey) || 0; } catch (e) { }
    var b = document.createElement('div'); b.id = 'pm-restore'; b.className = 'pm-restore';
    b.innerHTML = '<span></span><button data-r="1">Restaurer</button><button data-r="0">Ignorer</button>';
    b.querySelector('span').textContent = 'Retouches non enregistrées' + (ts ? ' du ' + new Date(ts).toLocaleDateString('fr-FR') : '') + (v ? ' sur la version « ' + v + ' »' : '') + '.';
    b.addEventListener('click', function (e) {
      var r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === '1') { var stl = applyState(ds); if (v && getSaves()[v]) setVersion(v); b.remove(); noticeStale(stl); return; }
      else { try { localStorage.removeItem('pm:draft:' + deckKey); } catch (x) { } }
      b.remove();
    });
    document.body.appendChild(b);
  }
  // No deck_open event: Umami's gated pageview already marks "opened this deck"
  // (one URL per deck), so deck_open was a duplicate at the same timestamp.
  } catch (e) { if (window.console) console.warn('[perso] editor disabled:', e); }
});

// ===== Outils de présentation : laser, surligneur, projecteur =====
// Trois gestes tenus, jamais des modes : la touche agit tant qu'elle est
// enfoncée et tout disparaît ensuite, donc un commercial ne peut pas rester
// coincé dans un outil ni laisser une trace sur une slide de marque.
//   L  laser        un point qui suit le curseur, traînée de 0,3 s, rien ne reste
//   H  surligneur   un trait translucide qui vit 5 s puis s'efface tout seul
//   S  projecteur   tout s'assombrit sauf le bloc survolé
// La couche est un canvas plein écran en coordonnées viewport : fitSlide met à
// l'échelle l'intérieur de la slide, pas la fenêtre, donc rien à recalculer.
(function () {
  try {
    var TRAIL_MS = 320;        // traînée vive sous le point du laser
    var INK_HOLD_MS = 3200;    // le surligneur tient le temps qu'on en parle
    var INK_FADE_MS = 1000;
    var LASER_HOLD_MS = 2000;  // un cercle au laser reste le temps d'être vu
    var LASER_FADE_MS = 800;
    var LASER = AY_TOKENS['ui-red-accent'], INK = 'rgba(255,149,0,.40)', DIM = 'rgba(4,20,38,.55)';
    // Le curseur du surligneur montre l'epaisseur reelle du trait.
    var INK_CURSOR = "url(\"data:image/svg+xml;utf8,"
      + "<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26'>"
      + "<circle cx='13' cy='13' r='8.5' fill='rgba(255,149,0,0.30)' stroke='%23ff9500' stroke-width='1.6'/>"
      + "<circle cx='13' cy='13' r='1.4' fill='%23ff9500'/></svg>\") 13 13, crosshair";
    var BLOCKS = '.column-card,.value-detail,.feature-item,.option-card,.testimonial-card,.stat-card,.intro-stat-card,td,li';

    var cv = document.createElement('canvas');
    cv.className = 'deck-ink';
    cv.style.cssText = 'position:fixed;inset:0;z-index:99000;pointer-events:none;display:none';
    var ctx = null, active = null, raf = null;
    var pos = { x: -1, y: -1 }, trail = [], strokes = [], cur = null, spot = null;
    var sticky = null, drawing = false;

    function ready() {
      if (!cv.parentNode) document.body.appendChild(cv);
      var r = window.devicePixelRatio || 1;
      cv.width = Math.floor(window.innerWidth * r);
      cv.height = Math.floor(window.innerHeight * r);
      cv.style.width = window.innerWidth + 'px';
      cv.style.height = window.innerHeight + 'px';
      ctx = cv.getContext('2d');
      ctx.setTransform(r, 0, 0, r, 0, 0);
    }
    function slideNow() {
      var s = document.querySelector('.slide.active');
      var all = document.querySelectorAll('.slide');
      return { i: Array.prototype.indexOf.call(all, s) + 1, el: s };
    }
    // Le bloc sous le curseur, pour que le projecteur éclaire une carte entière
    // plutôt qu'un disque qui coupe le texte en deux.
    function blockAt(x, y) {
      var el = document.elementFromPoint(x, y);
      if (!el || !el.closest) return null;
      if (el.closest('#pm-panel')) return null;
      var b = el.closest(BLOCKS);
      if (!b) return null;
      var r = b.getBoundingClientRect();
      return (r.width > 40 && r.height > 24) ? r : null;
    }
    function draw() {
      raf = null;
      if (!ctx) return;
      var now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (active === 'spot' && pos.x >= 0) {
        ctx.fillStyle = DIM;
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        // destination-out efface proportionnellement a l'alpha de la couleur de
        // remplissage. Sans cette ligne le trou herite du .55 de DIM et la zone
        // eclairee reste voilee au lieu de redevenir nette.
        ctx.fillStyle = AY_TOKENS['ui-black'];
        ctx.beginPath();
        if (spot) {
          var pad = 10, rad = 16;
          var x = spot.left - pad, y = spot.top - pad;
          var w = spot.width + pad * 2, h = spot.height + pad * 2;
          if (ctx.roundRect) ctx.roundRect(x, y, w, h, rad); else ctx.rect(x, y, w, h);
        } else {
          ctx.arc(pos.x, pos.y, 120, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }

      // Chaque trait vit sa vie, opaque puis efface. Le laser tient moins
      // longtemps que le surligneur : on entoure, on montre, ca part.
      strokes = strokes.filter(function (st) {
        if (!st.end) return true;
        var life = (st.kind === 'laser' ? LASER_HOLD_MS + LASER_FADE_MS : INK_HOLD_MS + INK_FADE_MS);
        return now - st.end < life;
      });
      strokes.concat(cur ? [cur] : []).forEach(function (st) {
        if (st.pts.length < 2) return;
        var laser = st.kind === 'laser';
        var hold = laser ? LASER_HOLD_MS : INK_HOLD_MS;
        var fade = laser ? LASER_FADE_MS : INK_FADE_MS;
        var a = 1;
        if (st.end) {
          var age = now - st.end;
          if (age > hold) a = 1 - (age - hold) / fade;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, a);
        ctx.strokeStyle = laser ? LASER : INK;
        ctx.lineWidth = laser ? 6 : 16;
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        if (laser) { ctx.shadowColor = LASER; ctx.shadowBlur = 10; }
        smoothPath(ctx, st.pts);
        ctx.stroke(); ctx.restore();
      });

      if (active === 'laser' && pos.x >= 0) {
        trail = trail.filter(function (p) { return now - p.t < TRAIL_MS; });
        for (var j = 1; j < trail.length; j++) {
          var al = 1 - (now - trail[j].t) / TRAIL_MS;
          ctx.save(); ctx.globalAlpha = al * 0.5;
          ctx.strokeStyle = LASER; ctx.lineWidth = 5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(trail[j - 1].x, trail[j - 1].y); ctx.lineTo(trail[j].x, trail[j].y);
          ctx.stroke(); ctx.restore();
        }
        ctx.save();
        ctx.shadowColor = LASER; ctx.shadowBlur = 18;
        ctx.fillStyle = LASER; ctx.beginPath(); ctx.arc(pos.x, pos.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.85; ctx.fillStyle = AY_TOKENS['tint-white'];
        ctx.beginPath(); ctx.arc(pos.x, pos.y, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      if (active || sticky || cur || strokes.length) tick();
      else { cv.style.display = 'none'; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
    }
    function tick() { if (!raf) raf = requestAnimationFrame(draw); }
    // Un trait tire a la souris est une suite de segments, et ca se voit. En
    // passant par les milieux avec des quadratiques, la main redevient fluide.
    function smoothPath(c, pts) {
      c.beginPath();
      c.moveTo(pts[0].x, pts[0].y);
      if (pts.length === 2) { c.lineTo(pts[1].x, pts[1].y); return; }
      for (var i = 1; i < pts.length - 1; i++) {
        var mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        c.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      c.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    }
    // Les points trop rapproches ne portent que du tremblement.
    function addPoint(st, x, y) {
      var p = st.pts[st.pts.length - 1];
      if (p && Math.abs(p.x - x) + Math.abs(p.y - y) < 3) return;
      st.pts.push({ x: x, y: y });
    }

    document.addEventListener('mousemove', function (e) {
      pos.x = e.clientX; pos.y = e.clientY;
      if (!active) return;
      var now = performance.now();
      if (active === 'laser') {
        trail.push({ x: pos.x, y: pos.y, t: now });
        if (drawing && cur) addPoint(cur, pos.x, pos.y);
      }
      else if (active === 'ink' && cur && (!sticky || drawing)) addPoint(cur, pos.x, pos.y);
      else if (active === 'spot') spot = blockAt(pos.x, pos.y);
      tick();
    }, true);

    function start(tool) {
      if (active === tool) return;
      active = tool;
      ready();
      cv.style.display = 'block';
      if (tool === 'laser') trail = [];
      if (tool === 'ink') cur = { pts: pos.x >= 0 ? [{ x: pos.x, y: pos.y }] : [] };
      if (tool === 'spot') spot = blockAt(pos.x, pos.y);
      tick();
    }
    // silent : désarmer un outil (touche, bouton, fenêtre quittée) n'est pas une annotation.
    function stop(silent) {
      if (!active) return;
      var tool = active;
      if (sticky === tool) { cv.style.display = 'block'; }
      if (tool === 'ink' && cur) {
        // Le trait ne disparaît pas au relâchement : il tient le temps qu'on en
        // parle, puis s'efface seul.
        cur.end = performance.now();
        if (cur.pts.length > 1) strokes.push(cur);
        cur = null;
      }
      if (tool === 'laser') trail = [];
      if (tool === 'spot') spot = null;
      active = null;
      if (!silent) { var sl = slideNow(); try { if (window.pmTrack) window.pmTrack('deck_annotate', { tool: tool, slide: sl.i }); } catch (e) { } }
      tick();
    }

    // L et H arment et desarment. Tenir une touche pendant qu'on parle et qu'on
    // deplace la souris ne tient pas la route en rendez-vous : on choisit un
    // outil, on s'en sert, on rappuie pour retrouver le curseur.
    var KEYS = { l: 'laser', h: 'ink', s: 'spot' };
    document.addEventListener('keydown', function (e) {
      var t = KEYS[(e.key || '').toLowerCase()];
      if (!t || e.repeat || ayKeyIgnored(e)) return;
      if (e.target && e.target.closest && e.target.closest('#pm-panel')) return;
      e.preventDefault(); e.stopPropagation();
      if (!bar) mountButtons();
      toggleSticky(t);
      if (sticky) showTools();
    }, true);

    // Palette flottante en bas a droite, au-dessus du bandeau. Repliee c'est un
    // seul bouton, pour qu'un deck simplement lu ne porte pas de mobilier en
    // plus ; ouverte c'est la rangee d'outils, l'outil arme reste rempli. Une
    // touche tenue ne se decouvre pas, un bouton visible si.
    var st = document.createElement('style');
    st.textContent = '.deck-tools{position:fixed;right:24px;bottom:calc(var(--banner-h) + 12px);z-index:99100;display:flex;align-items:flex-end;gap:2px;background:' + AY_TOKENS['tint-white'] + ';border-radius:18px;padding:0 8px;height:74px;overflow:hidden;box-shadow:0 12px 34px rgba(2,30,60,.24);font-family:system-ui,Arial,sans-serif}'
      + '.deck-tools .dt-tool{width:44px;height:74px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;align-items:flex-end;justify-content:center}'
      // Les outils sont dessines comme des objets poses dans un plateau : ils
      // depassent par le bas, et celui qui est arme se souleve.
      // Le plateau fait 74px et rogne ce qui depasse : l'instrument mesure 76px
      // pour que la pointe reste entiere une fois souleve, et que seul le bas
      // du corps soit coupe.
      + '.deck-tools .dt-tool svg{width:30px;height:76px;display:block;transform:translateY(20px);transition:transform .22s cubic-bezier(.34,1.4,.5,1)}'
      + '.deck-tools .dt-tool:hover svg{transform:translateY(11px)}'
      + '.deck-tools .dt-tool.on svg{transform:translateY(2px)}'
      + '.deck-tools .dt-sep{width:1px;height:34px;background:' + AY_TOKENS['ui-mist-11'] + ';margin:0 5px 20px}'
      + '.deck-tools .dt-round{width:32px;height:32px;border:0;border-radius:50%;background:' + AY_TOKENS['ui-mist-5'] + ';color:' + AY_TOKENS['ui-slate'] + ';display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;margin-bottom:21px;transition:background .18s,color .18s}'
      + '.deck-tools .dt-round:hover{background:' + AY_TOKENS['ui-mist-12'] + ';color:' + AY_TOKENS['gradient-blue-start'] + '}'
      + '.deck-tools .dt-round svg{width:16px;height:16px}'
      // Rien ne stationne sur la slide : le plateau se montre quand la souris
      // vient le chercher dans son coin, quand un outil est arme, ou quand on
      // l'appelle avec T. Sinon il n'existe pas.
      + '.deck-tools{opacity:0;pointer-events:none;transition:opacity .18s ease}'
      + '.deck-tools.dt-show{opacity:1;pointer-events:auto}'
      + '.deck-tools{transform:translateY(8px);transition:opacity .18s ease,transform .18s ease}'
      + '.deck-tools.dt-show{transform:translateY(0)}'
      + 'canvas.deck-ink.ink-draw{pointer-events:auto;cursor:crosshair}';
    document.head.appendChild(st);

    function svgIco(inner) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"'
        + ' stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
    }
    // Deux instruments dessines de profil, corps blanc ombre a droite, pointe
    // coloree. Un pointeur laser et un surligneur biseaute au bleu de la marque.
    var TOOL_LASER =
      '<svg viewBox="0 0 38 96" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M19 4 27 28H11z" fill="' + AY_TOKENS['ui-slate'] + '"/>'
      + '<circle cx="19" cy="10" r="4.4" fill="' + AY_TOKENS['ui-red-accent'] + '"/>'
      + '<rect x="11" y="26" width="16" height="6" rx="1.5" fill="' + AY_TOKENS['ui-border'] + '"/>'
      + '<rect x="10" y="31" width="18" height="65" rx="4" fill="' + AY_TOKENS['ui-navy-tool'] + '"/>'
      + '<rect x="10" y="52" width="18" height="7" fill="' + AY_TOKENS['ui-red-accent'] + '"/>'
      + '</svg>';
    var TOOL_INK =
      '<svg viewBox="0 0 38 96" xmlns="http://www.w3.org/2000/svg">'
      // Pointe biseautee, epaulement, corps : un vrai feutre, pas un tube.
      + '<path d="M13 7 25 3v14H13z" fill="' + AY_TOKENS['ui-highlighter'] + '"/>'
      + '<path d="M11 17h16l2 9H9z" fill="' + AY_TOKENS['ui-mist-9'] + '"/>'
      + '<rect x="9" y="25" width="20" height="71" rx="5" fill="' + AY_TOKENS['ui-mist-15'] + '" stroke="' + AY_TOKENS['ui-border-soft-2'] + '" stroke-width="1.3"/>'
      + '<rect x="9.6" y="40" width="18.8" height="10" fill="' + AY_TOKENS['ui-highlighter'] + '"/>'
      + '</svg>';
    // Un bloc de pense-betes, corner plie, pose a cote des feutres.
    var TOOL_NOTE =
      '<svg viewBox="0 0 38 96" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="5" y="50" width="28" height="46" fill="' + AY_TOKENS['ui-note-yellow-body'] + '"/>'
      + '<rect x="5" y="46" width="28" height="8" fill="' + AY_TOKENS['ui-note-yellow-cap'] + '"/>'
      + '<rect x="5" y="24" width="28" height="28" rx="2" fill="' + AY_TOKENS['ui-note-yellow'] + '"/>'
      + '<rect x="10" y="32" width="18" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/>'
      + '<rect x="10" y="39" width="18" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/>'
      + '<rect x="10" y="46" width="11" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/>'
      + '</svg>';
    var bar = null;
    function mountButtons() {
      if (bar) return;
      bar = document.createElement('div');
      bar.className = 'deck-tools';
      bar.innerHTML =
        '<button class="dt-tool" data-act="laser" aria-label="Laser">' + TOOL_LASER + '</button>'
        + '<button class="dt-tool" data-act="ink" aria-label="Surligneur">' + TOOL_INK + '</button>'
        + '<button class="dt-tool" data-act="notes" aria-label="Notes">' + TOOL_NOTE + '</button>'
        + '<div class="dt-sep"></div>'
        + '<button class="dt-round" data-act="close" aria-label="Fermer les outils">' + svgIco('<path d="M18 6 6 18M6 6l12 12"/>') + '</button>';
      document.body.appendChild(bar);
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var act = b.dataset.act;
        if (act === 'close') { exitTools(); return; }
        if (act === 'notes') {
          // Le clic est un vrai geste utilisateur, donc la fenetre s'ouvre.
          if (window.pmNotesOpen) window.pmNotesOpen();
          return;
        }
        toggleSticky(act);
      });
    }
    var shown = false;
    function paintButtons() {
      if (!bar) return;
      ['laser', 'ink'].forEach(function (t) {
        var b = bar.querySelector('[data-act="' + t + '"]');
        if (b) b.classList.toggle('on', sticky === t);
      });
      bar.classList.toggle('dt-show', !!(shown || sticky));
      cv.classList.toggle('ink-draw', sticky === 'ink');
      // Le style inline du canvas bat la feuille de style, donc le curseur se
      // pose sur le body. Laser : on cache la fleche, sinon on voit deux
      // pointeurs pour une seule main. Surligneur : un rond de la largeur du
      // trait, plutot que la mire d'un logiciel de retouche.
      document.body.style.cursor = sticky === 'laser' ? 'none'
        : sticky === 'ink' ? INK_CURSOR : '';
    }
    function toggleSticky(tool) {
      if (sticky === tool) { sticky = null; stop(true); }
      else { sticky = tool; start(tool); }
      paintButtons();
    }
    function clearSticky() { if (sticky) { sticky = null; stop(true); paintButtons(); } }

    // En mode colle, le surligneur ecrit au glisser seulement, comme un vrai
    // feutre : deplacer la souris sans appuyer ne doit rien tracer.
    // Appuyer trace, dans les deux outils : au laser on entoure ce dont on parle
    // et le cercle tient deux secondes, au surligneur on souligne une ligne.
    // Sans appuyer, le laser se contente de pointer.
    document.addEventListener('mousedown', function (e) {
      if (!sticky || e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('.deck-tools, #pm-panel')) return;
      e.preventDefault();
      drawing = true;
      cur = { kind: sticky === 'laser' ? 'laser' : 'ink', pts: [{ x: e.clientX, y: e.clientY }] };
      tick();
    }, true);
    document.addEventListener('mouseup', function () {
      if (!drawing) return;
      drawing = false;
      var drawn = !!(cur && cur.pts.length > 1);
      if (cur) { cur.end = performance.now(); if (drawn) strokes.push(cur); cur = null; }
      // Un clic sans tracé (la flèche du bandeau, un bouton) n'est pas une annotation.
      if (drawn) { try { if (window.pmTrack) window.pmTrack('deck_annotate', { tool: sticky || 'ink', slide: slideNow().i }); } catch (e) { } }
      tick();
    }, true);
    // T arme et desarme le mode annotation. Une fois un outil choisi il reste en
    // main d'une slide a l'autre, et c'est T qui rend le curseur et nettoie.
    function exitTools() {
      shown = false;
      clearSticky();
      strokes = []; cur = null; drawing = false;
      paintButtons();
      tick();
    }
    function showTools() { if (!bar) mountButtons(); shown = true; paintButtons(); }
    // Le bandeau demande, la couche repond.
    document.addEventListener('ay-tools-toggle', function () {
      if (shown) exitTools(); else showTools();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { exitTools(); return; }
      if ((e.key === 't' || e.key === 'T') && !ayKeyIgnored(e)) {
        if (e.target && e.target.closest && e.target.closest('#pm-panel')) return;
        e.preventDefault(); e.stopPropagation();
        if (shown) exitTools(); else showTools();
      }
    }, true);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountButtons(); paintButtons(); });
    else { mountButtons(); paintButtons(); }
    // Quitter la fenêtre en gardant la touche enfoncée ne doit pas figer l'outil.
    // Un outil armé se désarme aussi (curseur rendu), sinon on revient sans pointeur visible.
    window.addEventListener('blur', function () { if (sticky) clearSticky(); else stop(); });
    window.addEventListener('resize', function () { if (cv.parentNode) ready(); });
    // Changer de slide efface l'encre de la précédente.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === ' ') { strokes = []; cur = null; drawing = false; tick(); }
    }, true);
  } catch (e) { if (window.console) console.warn('[ink] outils de présentation désactivés:', e); }
})();

// ===== Guide de prise en main (driver.js, héberge chez nous) =====
// Un commercial qui ouvre un deck pour la premiere fois ne devine ni la touche
// E, ni T, ni P. Le guide se lance une fois, puis plus jamais, et reste
// rappelable par le point d'interrogation du bandeau.
// Il ne s'adresse qu'au commercial : un client qui recoit un lien « ?pm= » lit
// une presentation, il n'a rien a apprendre et rien a nous renvoyer.
(function () {
  var BASE = 'https://ayming-france.github.io/assets/engine/vendor/driverjs-1.8.0/';
  var KEY_REP = 'ay-tour-v2', KEY_EDIT = 'ay-tour-editor-v1';

  function isClient() { return /[?&]pm=/.test(location.search); }
  function seen(k) { try { return localStorage.getItem(k) === '1'; } catch (e) { return true; } }
  function markSeen(k) { try { localStorage.setItem(k, '1'); } catch (e) { } }

  // La capture des exports ouvre le deck live dans un navigateur neuf, donc sans
  // rien en memoire : sans ce garde-fou, le guide se lancerait et finirait
  // imprime dans chaque PDF.
  function automated() {
    return !!(PM_OFFSCREEN || navigator.webdriver || /[?&]notour=1/.test(location.search) || window.__ayNoTour);
  }
  function tourRunning() { return !!document.querySelector('.driver-popover'); }

  // Les fenetres de driver.js sortent blanches et sans hierarchie. On leur pose
  // la typographie et les couleurs du deck, sinon le guide a l'air d'un plugin
  // colle sur la marque.
  // driver.css arrive apres nous : on double la classe et on prefixe, pour
  // gagner par specificite plutot que par ordre de chargement.
  var SKIN = ''
    + '.driver-popover.driver-popover{border-radius:16px;box-shadow:0 24px 60px rgba(2,30,60,.30);padding:0;max-width:400px;min-width:290px;font-family:Lato,system-ui,Arial,sans-serif;border-top:4px solid ' + AY_TOKENS['gradient-blue-start'] + '}'
    + '.driver-popover .driver-popover-title{font-family:inherit;font-size:19px;line-height:1.25;font-weight:800;color:' + AY_TOKENS['blue-dark'] + ';letter-spacing:-.2px;padding:20px 22px 0;margin:0;display:block}'
    + '.driver-popover .driver-popover-description{font-family:inherit;font-size:14px;line-height:1.55;color:' + AY_TOKENS['ui-slate-body'] + ';padding:9px 22px 2px;margin:0}'
    + '.driver-popover .driver-popover-description strong{color:' + AY_TOKENS['blue-dark'] + ';font-weight:700}'
    + '.driver-popover .driver-popover-description .hl{background:linear-gradient(180deg,transparent 62%,' + AY_TOKENS['ui-highlight-mark'] + ' 62%);font-weight:600;color:' + AY_TOKENS['ui-navy-mark'] + '}'
    + '.driver-popover .driver-popover-description .ls{color:' + AY_TOKENS['ui-red'] + ';font-weight:700;box-shadow:inset 0 -2px 0 ' + AY_TOKENS['ui-red-accent'] + '}'
    + '.driver-popover .driver-popover-description .art{display:block;margin:4px 0 12px;border-radius:12px;overflow:hidden}'
    + '.driver-popover .driver-popover-description .kbd{display:inline-block;min-width:20px;text-align:center;border:1px solid ' + AY_TOKENS['ui-border'] + ';border-bottom-width:2px;border-radius:5px;padding:0 5px;font-size:12px;font-weight:700;color:' + AY_TOKENS['blue-dark'] + ';background:' + AY_TOKENS['ui-mist-6'] + '}'
    + '.driver-popover .driver-popover-footer{padding:14px 22px 18px;margin:0;gap:8px}'
    + '.driver-popover .driver-popover-progress-text{font-size:12px;color:' + AY_TOKENS['ui-slate-disabled'] + ';font-weight:700}'
    + '.driver-popover .driver-popover-navigation-btns{gap:8px}'
    + '.driver-popover .driver-popover-footer button{font-family:inherit;font-size:13px;font-weight:700;border-radius:9px;padding:9px 16px;text-shadow:none;border:0;box-shadow:none;cursor:pointer}'
    + '.driver-popover .driver-popover-prev-btn{background:' + AY_TOKENS['ui-mist-1'] + ';color:' + AY_TOKENS['ui-slate-hover'] + '}'
    + '.driver-popover .driver-popover-prev-btn:hover{background:' + AY_TOKENS['ui-mist-17'] + '}'
    + '.driver-popover .driver-popover-next-btn{background:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['tint-white'] + '}'
    + '.driver-popover .driver-popover-next-btn:hover{background:' + AY_TOKENS['ui-blue-hover'] + '}'
    + '.driver-popover .driver-popover-close-btn{color:' + AY_TOKENS['ui-slate-muted'] + ';font-size:22px}'
    // L'invite dit ou regarder, elle ne bouge pas : le seul element qui clignote
    // est la cible elle-meme (classe ay-poke). Deux pouls sur un ecran font
    // regarder le mauvais, et la phrase dit « le bouton qui clignote ».
    + '.driver-popover .doit{display:flex;align-items:center;gap:8px;margin:11px 0 0;color:' + AY_TOKENS['ui-blue-active'] + ';font-size:13px;font-weight:600}'
    // Le remerciement de la derniere etape, en retrait sous un filet : il parle
    // de nous et non du deck, il ne doit pas se lire comme une consigne de plus.
    + '.driver-popover .thx{margin:14px 0 0;padding-top:12px;border-top:1px solid ' + AY_TOKENS['ui-mist-10'] + ';font-size:13px;line-height:1.5;color:' + AY_TOKENS['ui-slate'] + '}'
    + '.driver-popover .thx a{color:' + AY_TOKENS['gradient-blue-start'] + ';font-weight:700;text-decoration:none}'
    + '.driver-popover .thx a:hover{text-decoration:underline}'
    // Le voile de driver.js est pose a z-index 10000, la barre d'outils a 99100.
    // Elle passait donc par-dessus l'assombrissement et restait allumee a chaque
    // etape, ce qui donne trois zones claires quand une seule est designee. On la
    // redescend le temps du guide : dans le trou du voile elle ressort en clair
    // comme n'importe quelle cible, ailleurs elle s'assombrit avec le reste.
    + 'html.driver-active .deck-tools{z-index:9990}'
    // Quand une etape attend un geste, le seul bleu de l'ecran est la cible.
    + '.driver-popover.ay-await .driver-popover-next-btn{background:' + AY_TOKENS['ui-mist-1'] + ';color:' + AY_TOKENS['ui-slate-await'] + ';font-weight:600}'
    + '.driver-popover.ay-await .driver-popover-next-btn:hover{background:' + AY_TOKENS['ui-mist-17'] + ';color:' + AY_TOKENS['ui-slate-hover'] + '}'
    + '.ay-poke{animation:ayPoke 1.3s ease-in-out infinite}'
    + '@keyframes ayPoke{0%,100%{box-shadow:0 0 0 0 rgba(15,167,226,.6)}50%{box-shadow:0 0 0 11px rgba(15,167,226,0)}}'
    // La carte d'invitation du premier chargement, a droite et en bas, la ou rien
    // du deck ne vit, sans rien assombrir : le commercial peut l'ignorer et
    // presenter. Le 106 px degage le bandeau de certifications de la couverture,
    // qui monte a 90 px du bas, et le bandeau de marque des autres slides.
    
    + '.ay-tour-invite{position:fixed;right:22px;bottom:106px;z-index:99000;width:300px;background:' + AY_TOKENS['tint-white'] + ';border-radius:14px;border-top:4px solid ' + AY_TOKENS['gradient-blue-start'] + ';box-shadow:0 18px 44px rgba(2,30,60,.22);padding:16px 18px 14px;font-family:Lato,system-ui,Arial,sans-serif;opacity:0;transform:translateY(10px);transition:opacity .25s,transform .25s}'
    + '.ay-tour-invite.show{opacity:1;transform:translateY(0)}'
    + '.ay-tour-invite .ay-inv-t{font-size:15px;font-weight:800;color:' + AY_TOKENS['blue-dark'] + ';padding-right:18px;line-height:1.3}'
    + '.ay-tour-invite .ay-inv-d{font-size:13px;line-height:1.5;color:' + AY_TOKENS['ui-slate-body'] + ';margin:7px 0 12px}'
    + '.ay-tour-invite .ay-inv-go{font-family:inherit;font-size:13px;font-weight:700;border:0;border-radius:9px;padding:9px 16px;cursor:pointer;background:' + AY_TOKENS['gradient-blue-start'] + ';color:' + AY_TOKENS['tint-white'] + '}'
    + '.ay-tour-invite .ay-inv-x{position:absolute;top:8px;right:10px;border:0;background:none;cursor:pointer;font-size:20px;line-height:1;color:' + AY_TOKENS['ui-slate-muted'] + '}';

  var loading = false, skinned = false, waiting = [];
  function skin() {
    if (skinned) return;
    skinned = true;
    var st = document.createElement('style');
    st.textContent = SKIN;
    document.head.appendChild(st);
  }
  function load(cb) {
    skin();
    if (window.driver && window.driver.js) { cb(); return; }
    waiting.push(cb);
    if (loading) return;
    loading = true;
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = BASE + 'driver.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = BASE + 'driver.js.iife.js';
    js.onload = function () { loading = false; var w = waiting; waiting = []; w.forEach(function (f) { f(); }); };
    js.onerror = function () { loading = false; waiting = []; if (window.console) console.warn('[tour] driver.js indisponible'); };
    document.head.appendChild(js);
  }

  // ---- ouvrir pour de vrai ce dont on parle ----
  function pop() { return document.querySelector('.pdf-popover'); }
  function openPop() { var p = pop(); if (p) p.classList.add('visible'); }
  function closePop() { var p = pop(); if (p) p.classList.remove('visible'); }
  function toolsShown() { return !!document.querySelector('.deck-tools.dt-show'); }
  function openTools() { if (!toolsShown()) document.dispatchEvent(new CustomEvent('ay-tools-toggle')); }
  function closeTools() { if (toolsShown()) document.dispatchEvent(new CustomEvent('ay-tools-toggle')); }
  function editorOpen() { var p = document.getElementById('pm-panel'); return !!(p && p.style.display !== 'none'); }
  function toggleEditor() { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'e', bubbles: true })); }
  function openEditor() { if (!editorOpen()) toggleEditor(); }
  function closeEditor() { if (editorOpen()) toggleEditor(); }
  function closeAll() { closePop(); closeTools(); closeEditor(); }

  // Deux guides ouverts en meme temps est le bug qu'on a vu : le bouton « ? »
  // lancait un second parcours par dessus celui qui tournait. Un seul vit.
  var drv = null, edrv = null, quiet = false;
  function killTours() {
    quiet = true;
    try { if (drv) drv.destroy(); } catch (e) { }
    try { if (edrv) edrv.destroy(); } catch (e) { }
    quiet = false; drv = null; edrv = null;
  }
  function doit(txt) { return '<div class="doit">' + txt + '</div>'; }
  // Une etape qui attend un vrai geste. Le pouls se pose sur l'element vise, pas
  // dans la fenetre : une invite encadree se fait cliquer a la place de la cible.
  // Le bouton reste, libelle « Passer » et sans couleur, pour que personne ne
  // soit coince s'il ne trouve pas l'element.
  function poke(sel, on) {
    var el = document.querySelector(sel);
    if (el) el.classList.toggle('ay-poke', !!on);
  }
  // Un seul écouteur par cible : quitter l'étape (Passer, Retour) le retire, sinon un
  // retour sur l'étape en pose un second et un clic sauterait l'étape suivante.
  var awaiting = {};
  function awaits(sel) {
    return function () {
      var el = document.querySelector(sel);
      if (!el) return;
      poke(sel, true);
      if (awaiting[sel]) awaiting[sel].el.removeEventListener('click', awaiting[sel].fn);
      var fn = function () {
        delete awaiting[sel];
        poke(sel, false);
        setTimeout(function () { if (drv) drv.moveNext(); }, 460);
      };
      awaiting[sel] = { el: el, fn: fn };
      el.addEventListener('click', fn, { once: true });
    };
  }
  function unpoke(sel) { return function () { poke(sel, false); if (awaiting[sel]) { awaiting[sel].el.removeEventListener('click', awaiting[sel].fn); delete awaiting[sel]; } }; }
  var ART_WELCOME =
    '<span class="art" style="display:flex;gap:16px;justify-content:center;align-items:flex-end;background:linear-gradient(135deg,' + AY_TOKENS['ui-mist-13'] + ',' + AY_TOKENS['ui-mist-14'] + ');padding:16px 10px 0">'
    + '<svg viewBox="0 0 38 70" width="30" height="56"><path d="M19 4 27 28H11z" fill="' + AY_TOKENS['ui-slate'] + '"/><circle cx="19" cy="10" r="4.4" fill="' + AY_TOKENS['ui-red-accent'] + '"/><rect x="11" y="26" width="16" height="6" rx="1.5" fill="' + AY_TOKENS['ui-border'] + '"/><rect x="10" y="31" width="18" height="39" rx="4" fill="' + AY_TOKENS['ui-navy-tool'] + '"/><rect x="10" y="46" width="18" height="7" fill="' + AY_TOKENS['ui-red-accent'] + '"/></svg>'
    + '<svg viewBox="0 0 38 70" width="30" height="56"><path d="M13 7 25 3v14H13z" fill="' + AY_TOKENS['ui-highlighter'] + '"/><path d="M11 17h16l2 9H9z" fill="' + AY_TOKENS['ui-mist-9'] + '"/><rect x="9" y="25" width="20" height="45" rx="5" fill="' + AY_TOKENS['tint-white'] + '" stroke="' + AY_TOKENS['ui-border-soft-2'] + '" stroke-width="1.3"/><rect x="9.6" y="40" width="18.8" height="10" fill="' + AY_TOKENS['ui-highlighter'] + '"/></svg>'
    + '<svg viewBox="0 0 38 70" width="30" height="56"><rect x="5" y="40" width="28" height="30" fill="' + AY_TOKENS['ui-note-yellow-body'] + '"/><rect x="5" y="36" width="28" height="8" fill="' + AY_TOKENS['ui-note-yellow-cap'] + '"/><rect x="5" y="14" width="28" height="28" rx="2" fill="' + AY_TOKENS['ui-note-yellow'] + '"/><rect x="10" y="22" width="18" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/><rect x="10" y="29" width="18" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/><rect x="10" y="36" width="11" height="2.8" rx="1.4" fill="' + AY_TOKENS['ui-note-yellow-line'] + '"/></svg>'
    + '</span>';
  var ART_DONE =
    '<span class="art" style="display:block;background:linear-gradient(135deg,' + AY_TOKENS['ui-navy'] + ',' + AY_TOKENS['gradient-green-end'] + ');padding:18px 0;text-align:center">'
    + '<svg viewBox="0 0 120 74" width="150" height="92">'
    + '<circle cx="60" cy="37" r="21" fill="' + AY_TOKENS['tint-white'] + '"/>'
    + '<path d="M51 37.5 57.5 44 70 31" fill="none" stroke="' + AY_TOKENS['gradient-green-end'] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="18" y="10" width="6" height="9" rx="1.5" fill="' + AY_TOKENS['ui-note-yellow'] + '" transform="rotate(-20 21 14)"/>'
    + '<rect x="96" y="14" width="6" height="9" rx="1.5" fill="' + AY_TOKENS['ui-highlighter'] + '" transform="rotate(25 99 18)"/>'
    + '<rect x="30" y="52" width="6" height="9" rx="1.5" fill="' + AY_TOKENS['deco-teal'] + '" transform="rotate(35 33 56)"/>'
    + '<rect x="88" y="50" width="6" height="9" rx="1.5" fill="' + AY_TOKENS['ui-note-yellow'] + '" transform="rotate(-30 91 54)"/>'
    + '<circle cx="14" cy="40" r="3" fill="' + AY_TOKENS['ui-highlighter'] + '"/><circle cx="106" cy="38" r="3" fill="' + AY_TOKENS['ui-note-yellow'] + '"/>'
    + '<circle cx="44" cy="8" r="2.6" fill="' + AY_TOKENS['deco-teal'] + '"/><circle cx="76" cy="7" r="2.6" fill="' + AY_TOKENS['ui-note-yellow'] + '"/>'
    + '</svg></span>';

  // Chaque etape dit ce que fait l'element, en une ou deux phrases. Le guide
  // n'a pas a etre drole, il a a etre clair.
  var TOOLS_BTN = '.banner-controls [data-act="tools"]';
  function repSteps() {
    return [
      { popover: { title: 'Bienvenue', description: ART_WELCOME
        + "En deux minutes, comment utiliser cet outil d'aide à la vente : naviguer, annoter pendant que vous parlez, partager, et adapter le deck à chaque client." } },

      { element: '.chapter-nav', popover: { title: 'Les chapitres', description:
        "Le volet s'ouvre quand la souris longe le bord gauche. Un clic va directement à la slide.", side: 'right', align: 'start' } },

      { element: '.banner-controls [data-act="next"]', popover: { title: 'Avancer', description:
        "Ces flèches, les <span class='kbd'>&#8592;</span> <span class='kbd'>&#8594;</span> du clavier et la <span class='kbd'>barre d'espace</span> changent de slide.", side: 'top', align: 'end' } },

      { element: TOOLS_BTN, popover: { title: 'Les outils', description:
        "Laser, surligneur et bloc-notes, à utiliser pendant que vous présentez."
        + doit('Cliquez le bouton qui clignote'), side: 'top', align: 'end', nextBtnText: 'Passer', popoverClass: 'ay-await' },
        onHighlightStarted: awaits(TOOLS_BTN), onDeselected: unpoke(TOOLS_BTN) },

      { element: '.deck-tools [data-act="laser"]', popover: { title: 'Le laser', description:
        "Un point rouge suit votre curseur. Appuyez et glissez pour entourer un chiffre : le trait <span class='ls'>s'efface après deux secondes</span>.", side: 'top', align: 'end' },
        onHighlightStarted: openTools },

      { element: '.deck-tools [data-act="ink"]', popover: { title: 'Le surligneur', description:
        "Glissez en maintenant le bouton pour souligner une ligne. Le trait <span class='hl'>s'efface après trois secondes</span>.", side: 'top', align: 'end' },
        onHighlightStarted: openTools },

      { element: '.deck-tools [data-act="notes"]', popover: { title: 'Le bloc-notes', description:
        "Note ce que dit le client sur la slide affichée, en rendez-vous comme en préparation. Il s'ouvre dans une fenêtre séparée : partagez l'onglet du deck et vos notes restent invisibles.", side: 'top', align: 'end' },
        onHighlightStarted: openTools, onDeselected: closeTools },

      { element: '.banner-logo', popover: { title: 'Partager le deck', description:
        "Trois façons de le remettre au client, dont une seule vous dit ce qu'il en a fait."
        + doit('Cliquez le logo qui clignote'), side: 'top', align: 'start', nextBtnText: 'Passer', popoverClass: 'ay-await' },
        onHighlightStarted: awaits('.banner-logo'), onDeselected: unpoke('.banner-logo') },

      { element: '.pdf-popover a:nth-child(1)', popover: { title: 'Le lien, à privilégier', description:
        "Envoie votre version personnalisée sans pièce jointe. Vous saurez ensuite s'il l'a ouverte, quand, jusqu'où il est allé et sur quelles slides il s'est arrêté. Indiquez l'entreprise quand elle vous est demandée, la liste vous la propose.", side: 'top', align: 'start' },
        onHighlightStarted: openPop },

      { element: '.pdf-popover a:nth-child(2)', popover: { title: 'En PDF', description:
        "Le deck tel qu'il est à l'écran, vos personnalisations comprises. Une pièce jointe se lit hors ligne, donc rien ne vous revient.", side: 'top', align: 'start' },
        onHighlightStarted: openPop },

      { element: '.pdf-popover a:nth-child(3)', popover: { title: 'En PowerPoint', description:
        "Une image par slide, à fusionner dans une présentation existante ou à envoyer au client qui exige du .pptx.", side: 'top', align: 'start' },
        onHighlightStarted: openPop, onDeselected: closePop },

      { element: '.banner-controls [data-act="fs"]', popover: { title: 'Plein écran', description:
        "Touche <span class='kbd'>F</span>. Le deck occupe l'écran, sans navigateur autour.", side: 'top', align: 'end' } },

      // Absent des decks monolingues : le filtre de build() retire l'etape.
      { element: '.deck-lang', popover: { title: 'La langue', description:
        "Ce deck existe en plusieurs langues. Le menu en change sans quitter la slide affichée. Un lien personnalisé garde ses slides masquées, mais pas les textes retouchés, écrits dans l'autre langue.", side: 'bottom', align: 'end' } },

      { element: '#pm-panel', popover: { title: "L'éditeur", description:
        "Touche <span class='kbd'>E</span>. Quatre réglages pour adapter le deck à un client. Le deck d'origine ne change pas.",
        side: 'left', align: 'start' }, onHighlightStarted: openEditor },

      { element: '#pm-panel .pm-acc[data-sec="text"]', popover: { title: 'Texte', description:
        "Cliquez un mot directement sur la slide et tapez.", side: 'left', align: 'start' },
        onHighlightStarted: openEditor },

      { element: '#pm-panel .pm-acc[data-sec="visual"]', popover: { title: 'Visuel', description:
        "Masque une carte ou une colonne. Les autres se recentrent automatiquement.", side: 'left', align: 'start' },
        onHighlightStarted: openEditor },

      { element: '#pm-panel .pm-acc[data-sec="slides"]', popover: { title: 'Slides', description:
        "L'oeil retire une slide de la présentation <strong>et</strong> de l'export.", side: 'left', align: 'start' },
        onHighlightStarted: openEditor },

      { element: '#pm-panel .pm-acc[data-sec="versions"]', popover: { title: 'Versions', description:
        "Enregistrez une version par client et rechargez-la d'un clic avant le rendez-vous.", side: 'left', align: 'start' },
        onHighlightStarted: openEditor, onDeselected: closeEditor },

      { popover: { title: "C'est prêt", description: ART_DONE
        + "L'éditeur avec <span class='kbd'>E</span>, les outils avec <span class='kbd'>T</span>, le partage avec <span class='kbd'>P</span>. Le <strong>?</strong> du bandeau rejoue ce guide."
        + "<p class='thx'>Merci d'avoir pris ces deux minutes. Vos retours sur les supports sont les bienvenus, ce qui manque comme ce qui gêne. Écrivez-moi à <a href='mailto:jencarnacion@ayming.com?subject=Retour%20sur%20les%20supports'>jencarnacion@ayming.com</a>.</p>" } }
    ];
  }

  // Quarante lignes plutot qu'une bibliotheque de plus. Se tait si la personne a
  // demande moins d'animations.
  function confetti() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var cv = document.createElement('canvas');
      cv.className = 'deck-confetti';
      cv.style.cssText = 'position:fixed;inset:0;z-index:100001;pointer-events:none';
      var r = window.devicePixelRatio || 1, W = window.innerWidth, H = window.innerHeight;
      cv.width = W * r; cv.height = H * r; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      document.body.appendChild(cv);
      var c = cv.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0);
      var COLORS = [AY_TOKENS['blue-primary'], AY_TOKENS['gradient-green-end'], AY_TOKENS['ui-note-yellow'], AY_TOKENS['ui-highlighter'], AY_TOKENS['ui-navy']];
      var bits = [];
      for (var i = 0; i < 150; i++) {
        bits.push({
          x: W / 2 + (Math.random() - 0.5) * W * 0.55,
          y: H * 0.45 + (Math.random() - 0.5) * 70,
          vx: (Math.random() - 0.5) * 10,
          vy: -7 - Math.random() * 9,
          w: 5 + Math.random() * 6, h: 8 + Math.random() * 7,
          rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.35,
          col: COLORS[(Math.random() * COLORS.length) | 0]
        });
      }
      var t0 = performance.now();
      (function frame(now) {
        var age = now - t0;
        c.clearRect(0, 0, W, H);
        bits.forEach(function (b) {
          b.vy += 0.34; b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.vx *= 0.995;
          c.save();
          c.globalAlpha = Math.max(0, 1 - age / 2600);
          c.translate(b.x, b.y); c.rotate(b.rot);
          c.fillStyle = b.col; c.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
          c.restore();
        });
        if (age < 2600) requestAnimationFrame(frame);
        else cv.remove();
      })(t0);
    } catch (e) { /* jamais bloquant */ }
  }

  function start(force) {
    // Le garde-fou ne vise que le lancement automatique. Un clic sur le point
    // d'interrogation est un geste explicite, et aucune capture n'en fait.
    if (!force && (automated() || seen(KEY_REP))) return;
    if (isClient()) return;
    killTours();
    load(function () {
      whenReady(function () { build(); });
    });
    function build() {
      var steps = repSteps().filter(function (st) {
        return !st.element || document.querySelector(st.element);
      });
      if (!steps.length) return;
      var celebrated = false;
      drv = window.driver.js.driver({
        showProgress: true,
        allowClose: true,
        overlayColor: 'rgba(2,30,60,.62)',
        nextBtnText: 'Suivant',
        prevBtnText: 'Retour',
        doneBtnText: 'Terminer',
        progressText: '{{current}} sur {{total}}',
        steps: steps,
        onHighlighted: function (el, step, opts) {
          try {
            // Les confettis tombent sur la derniere carte, pas apres sa
            // disparition : la felicitation doit se voir.
            if (opts.state.activeIndex === steps.length - 1 && !celebrated) {
              celebrated = true;
              setTimeout(confetti, 220);
            }
          } catch (e) { }
        },
        onDestroyed: function () {
          drv = null;
          if (quiet) return;
          markSeen(KEY_REP);
          // Le tour complet montre deja les quatre sections de l'editeur : pas
          // la peine de les rejouer a la premiere ouverture du panneau.
          if (celebrated) markSeen(KEY_EDIT);
          closeAll();
          try { if (window.pmTrack) window.pmTrack('deck_tour_done', { completed: celebrated }); } catch (e) { }
          goToSlide(from);
        }
      });
      // Le bandeau se masque sur la couverture, et il porte la moitie des
      // etapes : on se place sur une slide ordinaire pour le guide.
      var from = currentSlide;
      goToSlide(1);
      setTimeout(function () { drv.drive(); }, 400);
    }
  }
  // Le panneau d'edition et la fenetre des exports arrivent apres le reste, l'un
  // au DOMContentLoaded, l'autre au retour de ses requetes. Partir trop tot fait
  // disparaitre leurs etapes sans le dire.
  function whenReady(cb) {
    var tries = 0;
    (function poll() {
      var ok = document.getElementById('pm-panel') && document.querySelector('.pdf-popover');
      if (ok || tries++ > 30) { cb(); return; }
      setTimeout(poll, 120);
    })();
  }
  window.ayTour = function () { start(true); };

  // ---- guide contextuel de l'editeur ----
  // Le panneau a cinq sections dont aucune ne dit ce qu'elle fait tant qu'on ne
  // l'a pas ouverte. Ce guide se declenche la premiere fois qu'on ouvre
  // l'editeur, et jamais pendant le guide general, qui l'ouvre lui aussi.
  function editorSteps() {
    return [
      { element: '#pm-panel .pm-acc[data-sec="text"]', popover: { title: 'Changer un texte', description:
        "Ouvrez <strong>Texte</strong>, puis cliquez directement le mot sur la slide et tapez. Titre, chiffre, nom du client : tout se modifie sur place.", side: 'left', align: 'start' } },
      { element: '#pm-panel .pm-acc[data-sec="visual"]', popover: { title: 'Retirer ce qui ne le concerne pas', description:
        "Ouvrez <strong>Visuel</strong> et cliquez une carte ou une colonne pour la masquer. Les cartes restantes se recentrent toutes seules.", side: 'left', align: 'start' } },
      { element: '#pm-panel .pm-acc[data-sec="slides"]', popover: { title: 'Masquer une slide entière', description:
        "L'oeil retire la slide de la présentation <strong>et</strong> de l'export. Vous ne passerez pas devant par accident.", side: 'left', align: 'start' } },
      { element: '#pm-panel .pm-acc[data-sec="versions"]', popover: { title: 'Une version par client', description:
        "Donnez un nom à votre version et enregistrez-la. Avant le rendez-vous suivant, <strong>rechargez celle du bon client d'un seul clic</strong>. Le deck d'origine ne bouge jamais.", side: 'left', align: 'start' } }
    ];
  }
  function startEditorTour(force) {
    if (!force && (automated() || seen(KEY_EDIT))) return;
    if (isClient() || tourRunning()) return;
    load(function () {
      var steps = editorSteps().filter(function (st) { return document.querySelector(st.element); });
      if (!steps.length) return;
      var d2 = window.driver.js.driver({
        showProgress: true, allowClose: true,
        overlayColor: 'rgba(2,30,60,.55)',
        nextBtnText: 'Suivant', prevBtnText: 'Retour', doneBtnText: 'Compris',
        progressText: '{{current}} sur {{total}}',
        steps: steps,
        onDestroyed: function () { edrv = null; if (!quiet) markSeen(KEY_EDIT); }
      });
      edrv = d2;
      setTimeout(function () { d2.drive(); }, 420);
    });
  }
  window.ayEditorTour = function () { startEditorTour(true); };
  document.addEventListener('ay-editor-open', function () {
    setTimeout(function () { startEditorTour(false); }, 380);
  });

  // ---- invitation du premier chargement ----
  // Le guide ne part plus tout seul. Un commercial qui ouvre un deck veut le
  // presenter, pas suivre une visite guidee qu'il n'a pas demandee, et le tour
  // le deplacait de slide pour se derouler. Une carte discrete propose le guide
  // une fois, puis s'efface, et le point d'interrogation du bandeau le rejoue.
  function invite() {
    if (automated() || isClient() || seen(KEY_REP)) return;
    skin();
    var box = document.createElement('div');
    box.className = 'ay-tour-invite';
    box.innerHTML =
      '<button class="ay-inv-x" aria-label="Fermer">&times;</button>'
      + '<div class="ay-inv-t">Première fois sur un deck Ayming ?</div>'
      + "<div class=\"ay-inv-d\">Le guide montre l'éditeur, les outils de présentation et le partage. Deux minutes.</div>"
      + '<button class="ay-inv-go">Voir le guide</button>';
    document.body.appendChild(box);
    var timer = setTimeout(close, 22000);
    function close() {
      clearTimeout(timer);
      markSeen(KEY_REP);
      box.classList.remove('show');
      setTimeout(function () { if (box.parentNode) box.remove(); }, 260);
    }
    box.querySelector('.ay-inv-x').addEventListener('click', close);
    box.querySelector('.ay-inv-go').addEventListener('click', function () {
      close();
      start(true);
    });
    setTimeout(function () { box.classList.add('show'); }, 60);
  }

  window.addEventListener('load', function () {
    setTimeout(invite, 1400);
  });
})();

/* ===== MOTION KIT, moitie script (classes dans components.css) =====
   Toute slide portant data-ay-motion="<nom>" recoit, a chaque fois qu'elle devient active :
   - [data-ay-to="78000" data-ay-fmt="eur0" data-ay-delay="1" data-ay-dur=".8"] compte de 0,
   - [data-ay-at="1.2,1.5" data-ay-start="0"] avance d'un a chaque seconde listee (une liste qui se remplit),
   - chaque fonction qu'un deck a enregistree par ayMotion.on("<nom>", fn(slide, api)).
   Les minuteries partent a l'activation et s'annulent a la sortie, donc la slide rejoue.
   Formats : int, pct, pct1, eur (millions), eur0 (euros entiers) ; francais ou anglais selon <html lang>.
   Sous reduced-motion ou pendant un export (window.__ayCapture), tout s'affiche a l'etat final. */
(function () {
  var reduceMq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduce() { return !!(window.__ayCapture || (reduceMq && reduceMq.matches)); }
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var NB = String.fromCharCode(160);
  var timers = new WeakMap(), handlers = {};
  function group(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'fr' ? NB : ','); }
  function fmt(v, kind) {
    if (kind === 'pct') return Math.round(v) + (lang === 'fr' ? NB + '%' : '%');
    if (kind === 'pct1') { var p = v.toFixed(1); return (lang === 'fr' ? p.replace('.', ',') + NB : p) + '%'; }
    if (kind === 'eur0') return lang === 'fr' ? group(v) + NB + '€' : '€' + group(v);
    if (kind === 'eur') { var m = (v / 1e6).toFixed(1); return lang === 'fr' ? m.replace('.', ',') + NB + 'M€' : '€' + m + 'M'; }
    return group(v);
  }
  function later(slide, ms, fn) {
    var list = timers.get(slide) || [];
    list.push(setTimeout(fn, reduce() ? 0 : ms));
    timers.set(slide, list);
  }
  function stop(slide) {
    (timers.get(slide) || []).forEach(clearTimeout);
    timers.set(slide, []);
    slide.querySelectorAll('.ay-ghost').forEach(function (g) { g.remove(); });
  }
  // Every value the counter writes is remembered in data-ay-shown. A text that
  // no longer matches it was typed by the rep in the editor : that number is
  // kept, on screen and in the export copy (which inherits the attribute).
  function show(el, txt) { el.textContent = txt; el.dataset.ayShown = txt; }
  function countUp(el, from, to, delayS, durS, kind, slide) {
    el.dataset.cur = to;
    if (el.dataset.ayShown !== undefined && el.textContent !== el.dataset.ayShown) return;
    if (reduce()) { show(el, fmt(to, kind)); return; }
    show(el, fmt(from, kind));
    later(slide, delayS * 1000, function () {
      var t0 = performance.now(), dur = durS * 1000;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        show(el, fmt(from + (to - from) * e, kind));
        if (p < 1 && slide.classList.contains('active')) requestAnimationFrame(step);
        else show(el, fmt(to, kind));
      })(t0);
    });
  }
  var api = { fmt: fmt, later: later, countUp: countUp, reduce: reduce, lang: lang };
  function enter(slide) {
    slide.querySelectorAll('[data-ay-to]').forEach(function (el) {
      countUp(el, 0, parseFloat(el.dataset.ayTo), parseFloat(el.dataset.ayDelay || 0),
        parseFloat(el.dataset.ayDur || 1), el.dataset.ayFmt || 'int', slide);
    });
    slide.querySelectorAll('[data-ay-at]').forEach(function (el) {
      var start = parseInt(el.dataset.ayStart || '0', 10), at = el.dataset.ayAt.split(',');
      if (reduce()) { el.textContent = start + at.length; return; }
      el.textContent = start;
      at.forEach(function (s, i) { later(slide, parseFloat(s) * 1000, function () { el.textContent = start + i + 1; }); });
    });
    (handlers[slide.dataset.ayMotion] || []).forEach(function (fn) { try { fn(slide, api); } catch (e) { if (window.console) console.warn('[ayMotion] ' + slide.dataset.ayMotion, e); } });
  }
  function watch() {
    document.querySelectorAll('.slide[data-ay-motion]').forEach(function (slide) {
      var was = slide.classList.contains('active');
      if (was) enter(slide);
      new MutationObserver(function () {
        var now = slide.classList.contains('active');
        if (now && !was) enter(slide);
        if (!now && was) stop(slide);
        was = now;
      }).observe(slide, { attributes: true, attributeFilter: ['class'] });
    });
  }
  window.ayMotion = {
    on: function (name, fn) { (handlers[name] = handlers[name] || []).push(fn); },
    fmt: fmt, later: later, countUp: countUp
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
