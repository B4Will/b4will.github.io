// Menu mobile
const bouton = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
if (bouton && nav) {
  bouton.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('ouvert');
    bouton.setAttribute('aria-expanded', ouvert);
  });
}

// Sous-menu « Travaux » (clic sur écran tactile)
document.querySelectorAll('.sous-menu-bouton').forEach((b) => {
  b.addEventListener('click', () => {
    const ouvert = b.parentElement.classList.toggle('ouvert');
    b.setAttribute('aria-expanded', ouvert);
  });
});

// Visionneuse des galeries
document.querySelectorAll('[data-lightbox]').forEach((galerie) => {
  const liens = [...galerie.querySelectorAll('a')];
  if (!liens.length) return;
  const v = document.createElement('div');
  v.className = 'visionneuse';
  v.hidden = true;
  v.setAttribute('role', 'dialog');
  v.setAttribute('aria-modal', 'true');
  v.innerHTML = '<figure><img alt=""><p></p></figure>' +
    '<button class="fermer" aria-label="Fermer">×</button>' +
    '<button class="prec" aria-label="Photo précédente">‹</button>' +
    '<button class="suiv" aria-label="Photo suivante">›</button>';
  document.body.appendChild(v);
  const img = v.querySelector('img'), legende = v.querySelector('p');
  let i = 0;
  const montrer = (n) => {
    i = (n + liens.length) % liens.length;
    const lien = liens[i], vignette = lien.querySelector('img');
    img.src = lien.href;
    img.alt = vignette.alt;
    const cap = lien.parentElement.querySelector('figcaption');
    legende.textContent = cap ? cap.textContent : '';
  };
  const fermer = () => { v.hidden = true; document.body.style.overflow = ''; liens[i].focus(); };
  liens.forEach((lien, n) => lien.addEventListener('click', (e) => {
    e.preventDefault(); montrer(n); v.hidden = false; document.body.style.overflow = 'hidden'; v.querySelector('.fermer').focus();
  }));
  v.querySelector('.fermer').onclick = fermer;
  v.querySelector('.prec').onclick = () => montrer(i - 1);
  v.querySelector('.suiv').onclick = () => montrer(i + 1);
  v.addEventListener('click', (e) => { if (e.target === v) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (v.hidden) return;
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowLeft') montrer(i - 1);
    if (e.key === 'ArrowRight') montrer(i + 1);
  });
  let x0 = null;
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) montrer(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
});

// ——— Animations douces ———
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Apparition du contenu à l'entrée dans l'écran
if (!mouvementReduit && 'IntersectionObserver' in window) {
  const cibles = document.querySelectorAll(
    '.page-head, .section-head, .prose > *, .series > *, .cartes > *, .mosaique > figure, .bandeau > img, .suite, .galerie > .centre'
  );
  const vues = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); vues.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  cibles.forEach((el) => {
    // léger décalage entre les éléments voisins d'une même grille
    const rang = [...el.parentElement.children].indexOf(el) % 4;
    el.style.setProperty('--delai', (rang * 0.08) + 's');
    el.classList.add('apparait');
    vues.observe(el);
  });
}

// Fondu des photos une fois chargées
if (!mouvementReduit) {
  document.querySelectorAll('.mosaique img, .serie img, .carte img, .bandeau img, .prose img').forEach((img) => {
    img.classList.add('fondu');
    const ok = () => img.classList.add('charge');
    if (img.complete && img.naturalWidth) ok();
    else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', ok, { once: true }); }
  });
}

// Image d'accueil qui coulisse au défilement (parallaxe)
const imageAccueil = document.querySelector('.hero-img');
if (imageAccueil && !mouvementReduit) {
  const bandeau = imageAccueil.parentElement;
  let enAttente = false;
  const deplacer = () => {
    const h = bandeau.offsetHeight;
    const y = Math.min(window.scrollY, h);
    imageAccueil.style.transform = `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0)`;
    enAttente = false;
  };
  window.addEventListener('scroll', () => { if (!enAttente) { enAttente = true; requestAnimationFrame(deplacer); } }, { passive: true });
  deplacer();
}
