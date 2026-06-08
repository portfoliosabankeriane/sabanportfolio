/* =====================================================
   PORTFOLIO – Accueil.js
   ===================================================== */

/* ── 1. NAVBAR ────────────────────────────────────── */
const navbar = document.getElementById('navbar');
function updateNavbar() { navbar.classList.toggle('scrolled', window.scrollY > 10); }
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();


/* ── 2. THEME ─────────────────────────────────────── */
const html              = document.documentElement;
const themeToggle       = document.getElementById('themeToggle');
const themeLabel        = document.getElementById('themeLabel');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const themeLabelMobile  = document.getElementById('themeLabelMobile');
const labels = { dark: 'NUIT', light: 'JOUR' };

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeLabel.textContent       = labels[theme];
  themeLabelMobile.textContent = labels[theme];
  const heroBg = document.getElementById('heroBg');
  if (heroBg) heroBg.style.backgroundImage = theme === 'light' ? "url('IMAGE/ACCUEILBLANC.webp')" : "url('IMAGE/ACCUEIL.webp')";
}
function toggleTheme() { applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }
themeToggle.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);
applyTheme(localStorage.getItem('theme') || 'dark');


/* ── 3. BURGER ────────────────────────────────────── */
const burger   = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
  const isOpen = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!isOpen));
  burger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
    burger.setAttribute('aria-expanded', 'false');
    burger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});


/* ── 4. DROPDOWN ──────────────────────────────────── */
const trigger = document.querySelector('.dropdown-trigger');
const ddMenu  = document.querySelector('.dropdown-menu');
trigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = trigger.getAttribute('aria-expanded') === 'true';
  trigger.setAttribute('aria-expanded', String(!isOpen));
  ddMenu.classList.toggle('open');
});
document.addEventListener('click', () => { trigger.setAttribute('aria-expanded', 'false'); ddMenu.classList.remove('open'); });
ddMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    ddMenu.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  });
});


/* ── 5. MACHINE A ECRIRE ──────────────────────────── */
const wordsTyper = ['Créative', 'Organisée', 'Curieuse', 'Ambitieuse'];

const wordsTranslations = {
  fr: ['Créative', 'Organisée', 'Curieuse', 'Ambitieuse'],
  en: ['Creative', 'Organised', 'Curious', 'Ambitious'],
  es: ['Creativa', 'Organizada', 'Curiosa', 'Ambiciosa']
};

const targetTyper = document.getElementById('typewriter');
let wi = 0, ci = 0, deleting = false;
function type() {
  const word = wordsTyper[wi];
  if (!deleting) {
    targetTyper.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 1400); return; }
    setTimeout(type, 90);
  } else {
    targetTyper.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; wi = (wi + 1) % wordsTyper.length; setTimeout(type, 400); return; }
    setTimeout(type, 50);
  }
}
type();


/* ── 6. MODALES ───────────────────────────────────── */
function openModal(overlay) {
  overlay.removeAttribute('hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('open')));
  document.body.style.overflow = 'hidden';
}
function closeModal(overlay) {
  overlay.classList.remove('open');
  overlay.addEventListener('transitionend', () => { overlay.setAttribute('hidden', ''); document.body.style.overflow = ''; }, { once: true });
}
const modalParcours    = document.getElementById('modalParcours');
const openParcoursBtn  = document.getElementById('openParcours');
const closeParcoursBtn = document.getElementById('closeParcours');
openParcoursBtn.addEventListener('click', () => openModal(modalParcours));
closeParcoursBtn.addEventListener('click', () => closeModal(modalParcours));
modalParcours.addEventListener('click', (e) => { if (e.target === modalParcours) closeModal(modalParcours); });

const modalCV    = document.getElementById('modalCV');
const openCVBtn  = document.getElementById('openCV');
const closeCVBtn = document.getElementById('closeCV');
openCVBtn.addEventListener('click', () => openModal(modalCV));
closeCVBtn.addEventListener('click', () => closeModal(modalCV));
modalCV.addEventListener('click', (e) => { if (e.target === modalCV) closeModal(modalCV); });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!modalParcours.hidden) closeModal(modalParcours);
    if (!modalCV.hidden)       closeModal(modalCV);
  }
});


/* ── 7. CAROUSEL PROJETS ──────────────────────────── */
(function () {
  const cards   = Array.from(document.querySelectorAll('.acard'));
  const dots    = Array.from(document.querySelectorAll('.fan-dot'));
  const btnPrev = document.getElementById('fanPrev');
  const btnNext = document.getElementById('fanNext');
  if (!cards.length) return;
  let current = 0;
  const total = cards.length;
  function goTo(idx) {
    current = (idx + total) % total;
    cards.forEach((c, i) => c.classList.toggle('hidden-card', i !== current));
    dots.forEach((d, i)  => d.classList.toggle('active', i === current));
  }
  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  goTo(0);
})();


/* ── 8. INTRO GRAFFITI ────────────────────────────── */
(function () {
  const overlay = document.getElementById('introOverlay');
  const skipBtn = document.getElementById('introSkip');
  if (!overlay) return;
  const autoClose = setTimeout(closeIntro, 3500);
  function closeIntro() { clearTimeout(autoClose); overlay.classList.add('hidden'); }
  skipBtn.addEventListener('click', closeIntro);
})();


/* ── 9. FORMULAIRE CONTACT ────────────────────────── */
(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  const error   = document.getElementById('contactError');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.contact-btn');
    btn.textContent = 'Envoi...';
    btn.disabled = true;
    try {
      const res = await fetch('https://formspree.io/f/mbdplevw', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (res.ok) { form.reset(); form.hidden = true; success.removeAttribute('hidden'); }
      else throw new Error();
    } catch {
      error.removeAttribute('hidden');
      btn.textContent = 'ENVOYER';
      btn.disabled = false;
    }
  });
})();


/* ── 10. TRADUCTION + VOICE OVER ──────────────────── */
(function () {
  const mainBtn    = document.getElementById('floatMainBtn');
  const panel      = document.getElementById('floatPanel');
  const langBtns   = document.querySelectorAll('.float-lang-btn');
  const voiceBtn   = document.getElementById('floatVoiceBtn');
  const voiceIcon  = document.getElementById('voiceIcon');
  const voiceLabel = document.getElementById('voiceLabel');
  if (!mainBtn) return;

  mainBtn.addEventListener('click', () => {
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    mainBtn.classList.toggle('open', !isOpen);
  });
  document.addEventListener('click', (e) => {
    if (!mainBtn.contains(e.target) && !panel.contains(e.target)) {
      panel.hidden = true;
      mainBtn.classList.remove('open');
    }
  });

  const T = {
    fr: {
      'nav-accueil':'Accueil','nav-projets':'Projets','nav-contact':'Contact','nav-brand':'PORTFOLIO',
      'btn-nuit':'NUIT','btn-jour':'JOUR',
      'about-title':'À PROPOS',
      'about-text':"Étudiante à l'université des Antilles, je prépare un Bachelor Universitaire de Technologie en Métiers du Multimédia et de l'Internet à l'IUT de Saint-Claude. J'ai l'ambition de devenir Chef de Projet.",
      'cert-btn':'CERTIFICATIONS & PARCOURS','cv-btn':'MON CV','about-name':'SABAN KERIANE',
      'skills-title':'OUTILS','cat-ia':'Intelligence Artificielle','cat-video':'Montage Vidéo','cat-graph':'Conception Graphique',
      'proj-line1':'PROJ','proj-line2':'ETS.',
      'citation':'La confiance en soi est le premier secret du succès.','citation-auth':'Ralph Waldo Emerson',
      'proj-surtitre':'DÉCOUVRIR',
      'contact-title':'CONTACT','contact-em':'ensemble !',
      'contact-intro-fr':'Travaillons ',
      'ph-nom':'Nom *','ph-prenom':'Prénom *','ph-mail':'Mail *','ph-msg':'Message *','send-btn':'ENVOYER',
      'modal-parcours':'PARCOURS SCOLAIRE','modal-cv':'Curriculum Vitae',
      'cert-link':'Accéder à mes certifications','download':'Télécharger',
      'langue-label':'LANGUE','voice-label':'LECTURE VOCALE','voice-read':'Lire la page','voice-stop':'Arrêter',
      'skip-btn':'PASSER','scroll-hint':'DÉFILER','footer-copy':'© 2025 Saban Kériane. Tous droits réservés.',
      'dd-univ':'Mes projets','dd-perso':'Alternance','dd-alt':'Alternance',
      'hero-bien':'BIEN','hero-venue':'VENUE','intro-title':'PORTFOLIO','intro-sub':'MMI 2026',
      'acard-cat-0':'EXPÉRIENCE PROFESSIONNELLE','acard-name-0':'Alternance',
      'acard-desc-0':'Mes expériences en entreprise — INSEE, G&L Classroom, Campus Luminans.','acard-btn-0':'EXPLORER',
      'acard-cat-1':'CRÉATIONS PERSONNELLES','acard-name-1':'Projets personnels',
      'acard-desc-1':'Explorations créatives en dehors du cadre scolaire et professionnel.','acard-btn-1':'EXPLORER',
      'acard-cat-2':'FORMATION UNIVERSITAIRE','acard-name-2':'BUT MMI',
      'acard-desc-2':'Projets réalisés dans le cadre de mon BUT Métiers du Multimédia et de l\'Internet.','acard-btn-2':'EXPLORER',
      'parcours-school-0':'IUT de Saint-Claude – Université des Antilles',
      'parcours-desc-0':'Bachelor Universitaire de Technologie – Métiers du Multimédia et de l\'Internet (BUT MMI)',
      'parcours-school-1':'Lycee Hyacinthe Bastaraud - Grand-Bourg, Marie-Galante',
      'parcours-desc-1':'Baccalauréat Général – Spécialités HGGSP & HLP',
      'parcours-school-2':'College Nelson Mandela - Capesterre, Marie-Galante',
      'parcours-desc-2':'Brevet des collèges – Mention Bien',
    },
    en: {
      'nav-accueil':'Home','nav-projets':'Projects','nav-contact':'Contact','nav-brand':'PORTFOLIO',
      'btn-nuit':'NIGHT','btn-jour':'DAY',
      'about-title':'ABOUT',
      'about-text':"Student at the University of the Antilles, I am pursuing a Bachelor in Multimedia and Internet Professions at IUT de Saint-Claude. My ambition is to become a Project Manager.",
      'cert-btn':'CERTIFICATIONS & BACKGROUND','cv-btn':'MY CV','about-name':'SABAN KERIANE',
      'skills-title':'TOOLS','cat-ia':'Artificial Intelligence','cat-video':'Video Editing','cat-graph':'Graphic Design',
      'proj-line1':'PRO','proj-line2':'JECTS.',
      'citation':'Self-confidence is the first secret of success.','citation-auth':'Ralph Waldo Emerson',
      'proj-surtitre':'DISCOVER',
      'contact-title':'CONTACT','contact-em':'together!',
      'contact-intro-fr':'Let\'s work ',
      'ph-nom':'Last name *','ph-prenom':'First name *','ph-mail':'Email *','ph-msg':'Message *','send-btn':'SEND',
      'modal-parcours':'ACADEMIC BACKGROUND','modal-cv':'Curriculum Vitae',
      'cert-link':'View my certifications','download':'Download',
      'langue-label':'LANGUAGE','voice-label':'VOICE READING','voice-read':'Read page','voice-stop':'Stop',
      'skip-btn':'SKIP','scroll-hint':'SCROLL','footer-copy':'© 2025 Saban Kériane. All rights reserved.',
      'dd-univ':'My projects','dd-perso':'Internship','dd-alt':'Internship',
      'hero-bien':'WEL','hero-venue':'COME','intro-title':'PORTFOLIO','intro-sub':'MMI 2026',
      'acard-cat-0':'PROFESSIONAL EXPERIENCE','acard-name-0':'Internship',
      'acard-desc-0':'My work experience - INSEE, G&L Classroom, Campus Luminans.','acard-btn-0':'EXPLORE',
      'acard-cat-1':'PERSONAL CREATIONS','acard-name-1':'Personal Projects',
      'acard-desc-1':'Creative explorations outside school and professional settings.','acard-btn-1':'EXPLORE',
      'acard-cat-2':'UNIVERSITY TRAINING','acard-name-2':'BUT MMI',
      'acard-desc-2':'Projects completed as part of my Bachelor in Multimedia & Internet.','acard-btn-2':'EXPLORE',
      'parcours-school-0':'IUT de Saint-Claude - University of the Antilles',
      'parcours-desc-0':'Bachelor of Technology - Multimedia & Internet Professions (BUT MMI)',
      'parcours-school-1':'Lycee Hyacinthe Bastaraud - Grand-Bourg, Marie-Galante',
      'parcours-desc-1':'General Baccalaureate - HGGSP & HLP specializations',
      'parcours-school-2':'College Nelson Mandela - Capesterre, Marie-Galante',
      'parcours-desc-2':'Middle School Diploma - With Distinction',
    },
    es: {
      'nav-accueil':'Inicio','nav-projets':'Proyectos','nav-contact':'Contacto','nav-brand':'PORTFOLIO',
      'btn-nuit':'NOCHE','btn-jour':'DIA',
      'about-title':'SOBRE MI',
      'about-text':'Estudiante en la Universidad de las Antillas, curso un Bachelor en Multimedia e Internet en el IUT de Saint-Claude. Mi ambicion es convertirme en Jefa de Proyecto.',
      'cert-btn':'CERTIFICACIONES Y TRAYECTORIA','cv-btn':'MI CV','about-name':'SABAN KERIANE',
      'skills-title':'HERRAMIENTAS','cat-ia':'Inteligencia Artificial','cat-video':'Edicion de Video','cat-graph':'Diseno Grafico',
      'proj-line1':'PRO','proj-line2':'YECTOS.',
      'citation':'La confianza en uno mismo es el primer secreto del exito.','citation-auth':'Ralph Waldo Emerson',
      'proj-surtitre':'DESCUBRIR',
      'contact-title':'CONTACTO','contact-em':'juntos!',
      'contact-intro-fr':'Trabajemos ',
      'ph-nom':'Apellido *','ph-prenom':'Nombre *','ph-mail':'Correo *','ph-msg':'Mensaje *','send-btn':'ENVIAR',
      'modal-parcours':'TRAYECTORIA ACADEMICA','modal-cv':'Curriculum Vitae',
      'cert-link':'Ver mis certificaciones','download':'Descargar',
      'langue-label':'IDIOMA','voice-label':'LECTURA DE VOZ','voice-read':'Leer pagina','voice-stop':'Detener',
      'skip-btn':'SALTAR','scroll-hint':'DESPLAZAR','footer-copy':'© 2025 Saban Kériane. Todos los derechos reservados.',
      'dd-univ':'Mis proyectos','dd-perso':'Practicas','dd-alt':'Practicas',
      'hero-bien':'BIEN','hero-venue':'VENIDA','intro-title':'PORTFOLIO','intro-sub':'MMI 2026',
      'acard-cat-0':'EXPERIENCIA PROFESIONAL','acard-name-0':'Practicas',
      'acard-desc-0':'Mis experiencias en empresa - INSEE, G&L Classroom, Campus Luminans.','acard-btn-0':'EXPLORAR',
      'acard-cat-1':'CREACIONES PERSONALES','acard-name-1':'Proyectos personales',
      'acard-desc-1':'Explorations creativas fuera del ambito escolar.','acard-btn-1':'EXPLORAR',
      'acard-cat-2':'FORMACION UNIVERSITARIA','acard-name-2':'BUT MMI',
      'acard-desc-2':'Proyectos realizados en el marco de mi Bachelor en Multimedia e Internet.','acard-btn-2':'EXPLORAR',
      'parcours-school-0':'IUT de Saint-Claude - Universidad de las Antillas',
      'parcours-desc-0':'Bachelor de Tecnologia - Oficios del Multimedia e Internet (BUT MMI)',
      'parcours-school-1':'Lycee Hyacinthe Bastaraud - Grand-Bourg, Marie-Galante',
      'parcours-desc-1':'Bachillerato General - Especializaciones HGGSP y HLP',
      'parcours-school-2':'College Nelson Mandela - Capesterre, Marie-Galante',
      'parcours-desc-2':'Diploma de Educacion Secundaria - Mencion Bien',
    }
  };

  const voiceLangs = { fr: 'fr-FR', en: 'en-US', es: 'es-ES' };
  let currentLang = localStorage.getItem('lang') || 'fr';
  let ttsActive = false;

  function applyTranslation(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    const t = T[lang];

    // Navbar
    document.querySelectorAll('.nav-item').forEach(el => {
      if (el.getAttribute('href') === '#accueil') el.textContent = t['nav-accueil'];
      if (el.getAttribute('href') === '#contact')  el.textContent = t['nav-contact'];
    });
    const trig = document.querySelector('.dropdown-trigger');
    if (trig) trig.childNodes[0].textContent = t['nav-projets'] + ' ';
    const brand = document.querySelector('.nav-brand');
    if (brand) brand.textContent = t['nav-brand'];

    // Theme
    const tl = document.getElementById('themeLabel');
    const tlm = document.getElementById('themeLabelMobile');
    const themeKey = document.documentElement.getAttribute('data-theme') === 'dark' ? 'btn-nuit' : 'btn-jour';
    if (tl) tl.textContent = t[themeKey];
    if (tlm) tlm.textContent = t[themeKey];

    // Scroll hint
    const shEl = document.querySelector('.scroll-hint-text');
    if (shEl) shEl.textContent = t['scroll-hint'];

    // Footer copyright
    const fcEl = document.querySelector('.footer-copy');
    if (fcEl) { fcEl.textContent = t['footer-copy']; fcEl.setAttribute('aria-label', t['footer-copy']); }

    // A propos
    const at = document.querySelector('.about-title'); if (at) at.textContent = t['about-title'];
    const atx = document.querySelector('.about-text'); if (atx) atx.textContent = t['about-text'];
    const cb = document.querySelector('.about-cert-btn');
    if (cb) cb.innerHTML = '<span class="cert-star">&#10022;</span> ' + t['cert-btn'];
    const cvb = document.querySelector('.about-cv-btn'); if (cvb) cvb.textContent = t['cv-btn'];
    const an = document.querySelector('.about-name'); if (an) an.textContent = t['about-name'];

    // Outils
    const stEl = document.querySelector('.skills-title');
    if (stEl && stEl.firstChild) stEl.firstChild.textContent = t['skills-title'];
    document.querySelectorAll('.skills-big-card-title').forEach((el, i) => {
      const k = ['cat-ia','cat-video','cat-graph'][i]; if (k) el.textContent = t[k];
    });

    // Projets
    const pl1 = document.querySelector('.proj-line1'); if (pl1) pl1.textContent = t['proj-line1'];
    const pl2 = document.querySelector('.proj-line2'); if (pl2) pl2.textContent = t['proj-line2'];
    const cit = document.querySelector('.citation-text'); if (cit) cit.textContent = t['citation'];
    const cau = document.querySelector('.citation-author'); if (cau) cau.textContent = t['citation-auth'];
    const sur = document.querySelector('.projets-surtitre'); if (sur) sur.textContent = t['proj-surtitre'];

    // Contact
    const ctEl = document.querySelector('.contact-title'); if (ctEl) ctEl.textContent = t['contact-title'];
    const csEl = document.querySelector('.contact-card-sub');
    if (csEl) csEl.innerHTML = t['contact-intro-fr'] + '<em>' + t['contact-em'] + '</em>';
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    ['ph-nom','ph-prenom','ph-mail','ph-msg'].forEach((k,i) => { if (inputs[i]) inputs[i].placeholder = t[k]; });
    const sbEl = document.querySelector('.contact-btn'); if (sbEl && !sbEl.disabled) sbEl.textContent = t['send-btn'];

    // Modales
    document.querySelectorAll('.modal-title').forEach(el => {
      if (/PARCOURS|ACADEMIC|TRAYECTORIA|SCOLAIRE/i.test(el.textContent)) el.textContent = t['modal-parcours'];
    });
    const clEl = document.querySelector('.modal-cert-link'); if (clEl) clEl.textContent = t['cert-link'];
    const dlEl = document.querySelector('.modal-download-btn'); if (dlEl) dlEl.textContent = t['download'];

    // Float
    document.querySelectorAll('.float-section-label').forEach((el, i) => {
      if (i === 0) el.textContent = t['langue-label'];
      if (i === 1) el.textContent = t['voice-label'];
    });
    if (!ttsActive) voiceLabel.textContent = t['voice-read'];

    // Skip + Dropdown — BUT MMI toujours fixe, seuls perso et alt changent
    const sk = document.getElementById('introSkip'); if (sk) sk.textContent = t['skip-btn'];
    document.querySelectorAll('.dropdown-menu li a').forEach((el, i) => {
      const k = ['dd-univ','dd-perso','dd-alt'][i]; if (k) el.textContent = t[k];
    });

    // SVG BIENVENUE
    document.querySelectorAll('.svg-bien text textPath').forEach(el => el.textContent = t['hero-bien']);
    document.querySelectorAll('.svg-venue text textPath').forEach(el => el.textContent = t['hero-venue']);

    // Intro
    const itEl = document.querySelector('.intro-title'); if (itEl) itEl.textContent = t['intro-title'];
    const isEl = document.querySelector('.intro-subtitle'); if (isEl) isEl.textContent = t['intro-sub'];

    // Carousel
    document.querySelectorAll('.acard').forEach((card, i) => {
      const c = card.querySelector('.acard-cat');  if (c) c.textContent = t['acard-cat-'+i]  || c.textContent;
      const n = card.querySelector('.acard-name'); if (n) n.textContent = t['acard-name-'+i] || n.textContent;
      const d = card.querySelector('.acard-desc'); if (d) d.textContent = t['acard-desc-'+i] || d.textContent;
      const b = card.querySelector('.acard-btn');  if (b) b.textContent = t['acard-btn-'+i]  || b.textContent;
    });

    // Parcours
    document.querySelectorAll('.parcours-item').forEach((item, i) => {
      const sc = item.querySelector('.parcours-school'); if (sc) sc.textContent = t['parcours-school-'+i] || sc.textContent;
      const dc = item.querySelector('.parcours-desc');   if (dc) dc.textContent = t['parcours-desc-'+i]   || dc.textContent;
    });

    langBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === lang));

    // Mettre à jour les mots du typewriter
    if (wordsTranslations[lang]) {
      wordsTyper.length = 0;
      wordsTranslations[lang].forEach(w => wordsTyper.push(w));
    }
  }

  langBtns.forEach(btn => btn.addEventListener('click', () => applyTranslation(btn.getAttribute('data-lang'))));
  window._applyT = applyTranslation;
  applyTranslation(currentLang);

  /* Voice Over */
  voiceBtn.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      alert('La lecture vocale necessite HTTPS. Hebergez votre site en ligne.');
      return;
    }
    if (ttsActive) {
      window.speechSynthesis.cancel();
      ttsActive = false;
      voiceIcon.textContent = '🔊';
      voiceLabel.textContent = T[currentLang]['voice-read'];
      voiceBtn.classList.remove('active');
      return;
    }
    let text = '';
    document.querySelectorAll('section').forEach(s => text += s.innerText + ' ');
    const utt = new SpeechSynthesisUtterance(text.trim());
    utt.lang = voiceLangs[currentLang] || 'fr-FR';
    utt.rate = 0.92;
    utt.onend = () => {
      ttsActive = false;
      voiceIcon.textContent = '🔊';
      voiceLabel.textContent = T[currentLang]['voice-read'];
      voiceBtn.classList.remove('active');
    };
    window.speechSynthesis.speak(utt);
    ttsActive = true;
    voiceIcon.textContent = '⏹';
    voiceLabel.textContent = T[currentLang]['voice-stop'];
    voiceBtn.classList.add('active');
  });

})();


/* ── Retour en haut ──────────────────────────────── */
document.getElementById('scrollTopBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});