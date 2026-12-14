// Real project narratives. All imagery and films are self-hosted under assets/work.
const projects = {
  shafaq: {
    title: 'Shafaq', accent: 'The hour between.',
    category: 'Identity · Film · Launch campaign', label: 'Featured',
    role: 'Identity, art direction, campaign',
    deliverables: 'Brand film, brochure, invitation, outdoor, social',
    focus: 'Twilight, tide, waterfront living',
    summary: 'A waterfront identity built around the eighteen minutes after sunset.',
    challenge: 'Turn a residential launch into a feeling, not a list of features.',
    idea: 'Twilight, tide and a fine wave connect the bilingual mark, film and printed story.',
    outcome: 'A calm launch world across film, brochure, invitation, billboard and stage.'
  },
  sayda: {
    title: 'Sayda', accent: 'Freshness, timestamped.',
    category: 'Bilingual identity · Service · Campaign', label: '5:40 AM',
    role: 'Identity, service language, campaign',
    deliverables: 'Bilingual identity, app interface, fleet, launch campaign',
    focus: 'Boat, catch, time of origin',
    summary: 'A fresh-fish brand where every catch carries its boat and time of origin.',
    challenge: 'Make freshness visible, useful and easy to prove.',
    idea: 'Fish + clock. 5:40 AM marks the boats’ return and leads every order.',
    outcome: 'One timestamp connects the identity, app, fleet, uniform and campaign.'
  },
  hayy: {
    title: 'HAYY', accent: 'Everything’s close by.',
    category: 'Bilingual identity · Motion · Wayfinding', label: 'Motion',
    role: 'Identity, motion, environmental graphics',
    deliverables: 'Bilingual mark, logo animation, icons, wayfinding',
    focus: 'One connected line',
    summary: 'A bilingual shopping-centre identity built from one connected line.',
    challenge: 'Make two languages and a large destination feel simple to navigate.',
    idea: 'The kashida stretches into an arrow, moving from the mark to motion and signs.',
    outcome: 'One gesture guides visitors from screen to corridor.'
  },
  'power-zoon': {
    title: 'Power Zoon', accent: 'Forged in strength.',
    category: 'Brand identity · Environmental · Packaging', label: 'Identity',
    role: 'Identity, art direction, applications',
    deliverables: 'Emblem, wordmark, signage, apparel, packaging',
    focus: 'Strength, permanence, control',
    summary: 'A heavyweight gym identity in bronze, black and compressed type.',
    challenge: 'Keep a detailed muscular emblem strong at every size.',
    idea: 'A compact badge, heavy typography and bronze light create physical presence.',
    outcome: 'One forceful mark across signage, apparel and supplements.'
  },
  sweete: {
    title: 'Sweete', accent: 'A little luxury.',
    category: 'Brand identity · Packaging · Retail', label: 'Packaging',
    role: 'Identity, packaging, retail art direction',
    deliverables: 'Wordmark, symbol, packaging, bags, storefront',
    focus: 'Warmth, craft, restrained indulgence',
    summary: 'An artisan chocolate identity wrapped in cream, cocoa and muted gold.',
    challenge: 'Feel indulgent and warm without becoming ornate.',
    idea: 'A flowing script, a wrapped-sweet symbol and generous cream space.',
    outcome: 'A quiet ritual from box to bag to storefront.'
  },
  basement: {
    title: 'Basement', accent: 'Fresh & bold.',
    category: 'Brand identity · Packaging · Environment', label: 'Identity',
    role: 'Identity, character, packaging',
    deliverables: 'Character mark, logo suite, cups, bottles, signage',
    focus: 'Freshness with personality',
    summary: 'A juice brand with a playful character, electric lime and a dark backdrop.',
    challenge: 'Make freshness instantly recognisable, from a bottle to a storefront.',
    idea: 'A glass, leaf and straw become one expressive character.',
    outcome: 'Bold labels, cups, bags and signs with the same energy.'
  }
};

const projectOrder = Object.keys(projects);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)');
const asset = (path) => `./assets/work/${path}`;

function projectImage(path, alt, className = '', caption = '', eager = false) {
  return `<figure class="case-figure ${className}">
    <img src="${asset(path)}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
    ${caption ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`;
}

function caseHeader(project, index, className = '') {
  return `<header class="case-head ${className}">
    <p class="case-kicker">${project.category} / Case ${String(index + 1).padStart(2, '0')}</p>
    <h2 id="dialog-title">${project.title}<br><em>${project.accent}</em></h2>
    <p class="case-summary">${project.summary}</p>
  </header>`;
}

function caseMeta(project) {
  return `<dl class="case-meta">
    <div><dt>Role</dt><dd>${project.role}</dd></div>
    <div><dt>Deliverables</dt><dd>${project.deliverables}</dd></div>
    <div><dt>Design focus</dt><dd>${project.focus}</dd></div>
  </dl>`;
}

function caseStory(project, className = '') {
  return `<div class="case-body ${className}">
    <section><h3>The challenge</h3><p>${project.challenge}</p></section>
    <section><h3>The idea</h3><p>${project.idea}</p></section>
    <section><h3>The system</h3><p>${project.outcome}</p></section>
  </div>`;
}

function chapter(kicker, title, copy = '') {
  return `<header class="case-chapter"><p>${kicker}</p><h3>${title}</h3>${copy ? `<span>${copy}</span>` : ''}</header>`;
}

function nextProject(id) {
  const nextId = projectOrder[(projectOrder.indexOf(id) + 1) % projectOrder.length];
  const next = projects[nextId];
  return `<button class="next-project" type="button" data-next="${nextId}" aria-label="Open next project: ${next.title} ${next.accent}">
    <span>Next project / ${String(projectOrder.indexOf(nextId) + 1).padStart(2, '0')}</span>
    <strong>${next.title} ${next.accent} ↗</strong>
  </button>`;
}

function shafaqCase(project, index) {
  return `<article class="case case-shafaq">
    ${caseHeader(project, index, 'shafaq-head')}
    <div class="shafaq-time" aria-label="The hour between day and night">
      <span>6:24 PM<small>Sunset</small></span><i aria-hidden="true"></i><span>6:42 PM<small>The hour between</small></span><strong>18<small>minutes of colour</small></strong>
    </div>
    <section class="shafaq-film" aria-label="Shafaq brand film">
      <div class="film-heading"><span>01 / The film</span><span>A silent viewing experience · 35 seconds</span></div>
      <div class="film-frame media-player" data-media>
        <video data-video data-autoplay muted defaultMuted playsinline loop preload="auto" poster="${asset('shafaq/poster.webp')}" aria-label="Shafaq silent brand film">
          <source src="${asset('shafaq/film.webm')}" type="video/webm">
          <source src="${asset('shafaq/film.mp4')}" type="video/mp4">
        </video>
        <div class="film-vignette" aria-hidden="true"></div>
        <div class="film-wordmark" aria-hidden="true">S H A F A Q<span>The hour between day and night.</span></div>
        <div class="film-controls">
          <button type="button" data-video-toggle aria-label="Pause Shafaq film"><span data-video-label>Pause film</span></button>
          <label class="film-timeline"><span class="sr-only">Seek through Shafaq film</span><input data-video-seek type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek through Shafaq film"></label>
          <span data-video-time>0:00 / 0:35</span><span class="silent-label">Silent cut</span>
        </div>
      </div>
    </section>
    ${caseMeta(project)}
    ${caseStory(project, 'shafaq-story')}
    <section class="shafaq-editorial">
      ${chapter('02 / The brochure', 'Twilight,<br><em>page by page.</em>')}
      <div class="brochure-grid">
        ${projectImage('shafaq/brochure-idea.webp', 'Shafaq brochure opening idea spread with architectural imagery and bilingual typography', 'brochure-wide', 'The idea / Fourteen sculpted terraces drawn from the movement of water.')}
        ${projectImage('shafaq/brochure-hour.webp', 'Shafaq brochure spread comparing sunset and the eighteen minutes after sunset', '', '6:24 PM — sunset. 6:42 PM — the hour between.')}
        ${projectImage('shafaq/brochure-architecture.webp', 'Shafaq architecture brochure spread with tower and terrace details', '', 'Architecture / Every terrace follows its own line.')}
        ${projectImage('shafaq/brochure-residence.webp', 'Shafaq residences brochure spread with interior and floor plan', 'brochure-wide', 'Residences / Private terraces facing the water.')}
      </div>
    </section>
    <section class="shafaq-campaign">
      ${chapter('03 / The launch', 'One evening.<br><em>Every touchpoint.</em>', 'The same horizon moves from a personal invitation to the scale of the city and the launch stage.')}
      <div class="invitation-layout">
        ${projectImage('shafaq/invitation.webp', 'Bilingual invitation to the unveiling of Shafaq Residences at Al Mouj', '', 'A5 invitation / Arrive at 5:40 PM, before the sun sets.')}
        <blockquote>Eighteen minutes of colour.<br><em>Seen from here.</em></blockquote>
      </div>
      ${projectImage('shafaq/stage.webp', 'Twelve by four metre Shafaq launch stage backdrop with tower and bilingual wordmark', 'campaign-wide', 'Launch stage / 12 × 4 m')}
      ${projectImage('shafaq/billboard.webp', 'Shafaq six by three metre billboard with tower and Every room faces the sunset message', 'campaign-wide', 'Outdoor / 6 × 3 m')}
      <div class="social-triptych">
        ${projectImage('shafaq/social-living.webp', 'Shafaq social post showing a living room at twilight', '', '01 / Living room')}
        ${projectImage('shafaq/social-terrace.webp', 'Shafaq social post showing sculpted terraces at sunset', '', '02 / Terrace')}
        ${projectImage('shafaq/social-tower.webp', 'Shafaq social post showing the waterfront tower', '', '03 / Tower')}
      </div>
    </section>
    ${nextProject('shafaq')}
  </article>`;
}

function saydaCase(project, index) {
  return `<article class="case case-sayda">
    ${caseHeader(project, index, 'sayda-head')}
    ${projectImage('sayda/cover.webp', 'Sayda fish and clock identity concept showing the 5:40 AM idea in Arabic', 'case-cover', 'The fish and the clock become one symbol.')}
    ${caseMeta(project)}
    <section class="sayda-clock"><span>طلع من البحر</span><strong>5:40<small>AM</small></strong><p>The time the boats return becomes the reason to believe — and the first piece of information in the service.</p></section>
    ${caseStory(project)}
    <section class="sayda-system">
      ${chapter('01 / The identity', 'The fish. The clock.<br><em>The proof.</em>')}
      ${projectImage('sayda/palette.webp', 'Sayda colour typography and fish-scale pattern system in Arabic and English', 'sayda-wide')}
      ${projectImage('sayda/logos.webp', 'Sayda bilingual logo variations including icon horizontal and one-colour marks', 'sayda-wide')}
      <div class="sayda-app-grid">
        ${projectImage('sayda/app.webp', 'Sayda app interface listing the daily catch with boat names and catch times', '', 'The catch time leads the mobile ordering experience.')}
        ${projectImage('sayda/icon.webp', 'Sayda app icon tested at large medium and small sizes', '', 'Clock hands stay legible down to the smallest icon.')}
      </div>
    </section>
    <section class="sayda-world">
      ${chapter('02 / The service', 'From the port<br><em>to your door.</em>')}
      ${projectImage('sayda/van.webp', 'Sayda branded delivery van in deep teal and yellow', 'sayda-wide')}
      <div class="sayda-pair">
        ${projectImage('sayda/uniform.webp', 'Sayda waterproof work aprons with reflective yellow strips and clock badges')}
        ${projectImage('sayda/stationery.webp', 'Sayda bilingual stationery and business card system')}
      </div>
    </section>
    <section class="sayda-campaign">
      ${chapter('03 / The launch', 'Kingfish for dinner tonight.<br><em>Out of the sea at 5:40.</em>')}
      <div class="sayda-campaign-grid">
        ${projectImage('sayda/campaign-poster.webp', 'Sayda campaign poster with fish photograph and 5:40 AM catch time')}
        ${projectImage('sayda/campaign-social.webp', 'Tall Sayda campaign composition with catch time boat name and app call to action')}
      </div>
    </section>
    ${nextProject('sayda')}
  </article>`;
}

function hayyCase(project, index) {
  return `<article class="case case-hayy">
    ${caseHeader(project, index, 'hayy-head')}
    <section class="hayy-motion media-player" data-media aria-label="HAYY logo animation">
      <video data-video data-autoplay muted defaultMuted playsinline loop preload="auto" poster="${asset('hayy/poster.webp')}" aria-label="HAYY silent bilingual logo animation">
        <source src="${asset('hayy/logo-motion.webm')}" type="video/webm">
        <source src="${asset('hayy/logo-motion.mp4')}" type="video/mp4">
      </video>
      <button type="button" data-video-toggle aria-label="Pause HAYY logo animation"><span data-video-label>Pause motion</span></button>
      <span class="hayy-motion-note">Connected bilingual motion</span>
    </section>
    ${caseMeta(project)}
    ${caseStory(project)}
    <section class="hayy-board">
      ${chapter('01 / The behaviour', 'The kashida<br><em>becomes the arrow.</em>')}
      ${projectImage('hayy/cover.webp', 'HAYY bilingual brand board with colour typography icons and directional arrows', 'hayy-wide')}
    </section>
    <section class="hayy-environment">
      ${chapter('02 / In place', 'Identity becomes<br><em>the way forward.</em>')}
      ${projectImage('hayy/totem.webp', 'HAYY bilingual directory totem in a shopping centre', 'hayy-wide', 'Directory totem / Connected bilingual directions.')}
      <div class="hayy-pair">
        ${projectImage('hayy/corridor.webp', 'HAYY mall corridor environmental signage')}
        ${projectImage('hayy/end-cap.webp', 'HAYY souq end-cap environmental graphics')}
      </div>
      ${projectImage('hayy/aisle.webp', 'HAYY souq aisle signage using the connected arrow language', 'hayy-wide')}
    </section>
    ${nextProject('hayy')}
  </article>`;
}

function powerZoonCase(project, index) {
  return `<article class="case case-power-zoon">
    ${caseHeader(project, index, 'power-head')}
    ${projectImage('power-zoon/cover.webp', 'Power Zoon muscular circular emblem and condensed wordmark in bronze on black', 'case-cover')}
    <p class="power-declaration">FORGED IN STRENGTH,<br><em>BUILT TO LAST.</em></p>
    ${caseMeta(project)}
    ${caseStory(project)}
    <section class="power-system">
      ${chapter('01 / The mark', 'Built heavy.<br><em>Made to last.</em>')}
      <div class="power-pair">
        ${projectImage('power-zoon/emblem.webp', 'Close-up Power Zoon bronze muscular emblem on a dark wall')}
        ${projectImage('power-zoon/system.webp', 'Power Zoon emblem and wordmark variations')}
      </div>
      ${projectImage('power-zoon/signage.webp', 'Power Zoon illuminated exterior gym signage at night', 'power-wide')}
      <div class="power-pair">
        ${projectImage('power-zoon/apparel.webp', 'Power Zoon black apparel with bronze identity applications')}
        ${projectImage('power-zoon/packaging.webp', 'Power Zoon supplement packaging with the badge and wordmark')}
      </div>
    </section>
    ${nextProject('power-zoon')}
  </article>`;
}

function sweeteCase(project, index) {
  return `<article class="case case-sweete">
    ${caseHeader(project, index, 'sweete-head')}
    ${projectImage('sweete/cover.webp', 'Sweete script wordmark and wrapped sweet symbol in a warm cream identity', 'case-cover')}
    ${caseMeta(project)}
    <blockquote class="sweete-quote">A little luxury,<br><em>wrapped in gold.</em></blockquote>
    ${caseStory(project)}
    <section class="sweete-system">
      ${chapter('01 / The ritual', 'Unwrap the identity.<br><em>From box to storefront.</em>')}
      ${projectImage('sweete/packaging.webp', 'Sweete artisan chocolate packaging in cream cocoa and muted gold', 'sweete-wide')}
      <div class="sweete-pair">
        ${projectImage('sweete/storefront.webp', 'Sweete chocolate storefront with warm script signage')}
        ${projectImage('sweete/bags.webp', 'Sweete retail bags labels and wrapping system')}
      </div>
      ${projectImage('sweete/details.webp', 'Sweete artisan chocolates and close-up brand details', 'sweete-wide')}
      ${projectImage('sweete/box.webp', 'Sweete chocolate box and packaging in warm cream and cocoa', 'sweete-wide sweete-last')}
    </section>
    ${nextProject('sweete')}
  </article>`;
}

function basementCase(project, index) {
  return `<article class="case case-basement">
    ${caseHeader(project, index, 'basement-head')}
    ${projectImage('basement/cover.webp', 'Basement playful glass leaf and straw character logo in lime on black', 'case-cover')}
    <p class="basement-declaration"><span>FRESHNESS</span><em>in every sip.</em></p>
    ${caseMeta(project)}
    ${caseStory(project)}
    <section class="basement-system">
      ${chapter('01 / The character', 'One character.<br><em>Every surface.</em>')}
      ${projectImage('basement/signage.webp', 'Basement juice storefront signage with illuminated character logo', 'basement-wide')}
      <div class="basement-pair">
        ${projectImage('basement/cups.webp', 'Basement branded juice cups and bottles in lime and black')}
        ${projectImage('basement/bags.webp', 'Basement takeaway bags and cup identity applications')}
      </div>
      ${projectImage('basement/bottles.webp', 'Basement juice bottles with bold fresh labels and brand character', 'basement-wide')}
    </section>
    ${nextProject('basement')}
  </article>`;
}

const caseRenderers = {
  shafaq: shafaqCase,
  sayda: saydaCase,
  hayy: hayyCase,
  'power-zoon': powerZoonCase,
  sweete: sweeteCase,
  basement: basementCase
};

// Theme
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const themeLabel = document.querySelector('#theme-label');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeLabel.textContent = dark ? 'Light' : 'Dark';
  themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeMeta.content = dark ? '#171a21' : '#f7f8fa';
}
syncTheme();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (_) { /* Storage is optional. */ }
  syncTheme();
});

// Navigation and mobile menu
const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
let menuOpen = false;

function setMenu(open) {
  menuOpen = open;
  menuToggle.textContent = open ? 'Close' : 'Menu';
  menuToggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('menu-active', open);
  document.body.classList.toggle('menu-open', open);
  if (open) {
    mobileMenu.hidden = false;
    if (!reduceMotion.matches) mobileMenu.animate([
      { opacity: 0, transform: 'translateY(-12px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 220, easing: 'cubic-bezier(0.16,1,0.3,1)' });
  } else if (!mobileMenu.hidden) {
    if (reduceMotion.matches) mobileMenu.hidden = true;
    else {
      const animation = mobileMenu.animate([
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-8px)' }
      ], { duration: 160, easing: 'cubic-bezier(0.7,0,0.84,1)' });
      animation.onfinish = () => { if (!menuOpen) mobileMenu.hidden = true; };
    }
  }
}
menuToggle.addEventListener('click', () => setMenu(!menuOpen));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) { setMenu(false); menuToggle.focus(); }
});

// Full-screen project previews and individually art-directed case studies.
const projectList = document.querySelector('#project-list');
const projectRows = [...document.querySelectorAll('.project-row')];
const preview = document.querySelector('#project-preview');
const previewArt = document.querySelector('#preview-art');
const previewCaption = document.querySelector('#preview-caption');
const caseDialog = document.querySelector('#case-dialog');
const dialogContent = document.querySelector('#dialog-content');
const dialogClose = document.querySelector('#dialog-close');
let currentProject = null;
let caseMotionObserver;
let closeTimer;

function clearPreview() {
  preview.classList.remove('is-visible');
  projectList.classList.remove('is-previewing');
  document.body.classList.remove('preview-active');
  projectRows.forEach((row) => row.classList.remove('is-active'));
}

function showPreview(row) {
  if (!finePointer.matches || caseDialog.open) return;
  const id = row.dataset.project;
  const project = projects[id];
  if (!project) return;
  projectRows.forEach((item) => item.classList.toggle('is-active', item === row));
  const source = row.querySelector('.project-thumb img').src;
  previewArt.innerHTML = `<img src="${source}" alt="">`;
  previewCaption.textContent = `${project.title} — ${project.category}`;
  preview.classList.add('is-visible');
  projectList.classList.add('is-previewing');
  document.body.classList.add('preview-active');
}

projectRows.forEach((row) => {
  row.addEventListener('mouseenter', () => showPreview(row));
  row.addEventListener('focus', () => showPreview(row));
  row.addEventListener('click', () => openCase(row.dataset.project));
  row.addEventListener('blur', () => requestAnimationFrame(() => {
    if (!projectList.contains(document.activeElement)) clearPreview();
  }));
});
projectList.addEventListener('mouseleave', clearPreview);
finePointer.addEventListener('change', clearPreview);

function stopMedia() {
  dialogContent.querySelectorAll('video').forEach((video) => {
    video.pause();
    video.removeAttribute('data-autoplay');
  });
}

function formatTime(value) {
  if (!Number.isFinite(value)) return '0:00';
  const seconds = Math.max(0, Math.floor(value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function initialiseMedia() {
  dialogContent.querySelectorAll('video[data-video]').forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    const player = video.closest('[data-media]');
    const button = player?.querySelector('[data-video-toggle]');
    const label = player?.querySelector('[data-video-label]');
    const seek = player?.querySelector('[data-video-seek]');
    const time = player?.querySelector('[data-video-time]');
    const isFilm = Boolean(seek);
    const sync = () => {
      if (!button || !label) return;
      const action = video.paused ? 'Play' : 'Pause';
      label.textContent = `${action} ${isFilm ? 'film' : 'motion'}`;
      button.setAttribute('aria-label', `${action} ${isFilm ? 'Shafaq film' : 'HAYY logo animation'}`);
      player.classList.toggle('is-playing', !video.paused);
    };
    const update = () => {
      if (seek && Number.isFinite(video.duration)) {
        seek.max = String(video.duration);
        if (document.activeElement !== seek) seek.value = String(video.currentTime);
        seek.style.setProperty('--played', `${video.duration ? (video.currentTime / video.duration) * 100 : 0}%`);
      }
      if (time) time.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    };
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('timeupdate', update);
    video.addEventListener('loadedmetadata', update);
    sync();
    update();
    if (video.hasAttribute('data-autoplay') && !reduceMotion.matches) {
      video.play().catch(sync);
    }
  });
}

function initialiseCaseMotion() {
  caseMotionObserver?.disconnect();
  const article = dialogContent.querySelector('.case');
  if (!article || reduceMotion.matches || !('IntersectionObserver' in window)) return;
  const items = [...article.querySelectorAll('.case-meta, .case-body, .case-chapter, .case-figure, .sayda-clock, .power-declaration, .sweete-quote, .basement-declaration')];
  article.classList.add('case-motion-ready');
  items.forEach((item) => item.classList.add('case-reveal'));
  caseMotionObserver = new IntersectionObserver((entries, observer) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
      entry.target.style.transitionDelay = `${Math.min(index * 55, 165)}ms`;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
      setTimeout(() => { entry.target.style.transitionDelay = ''; }, 950);
    });
  }, { root: caseDialog, threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
  items.forEach((item) => caseMotionObserver.observe(item));
}

function renderCase(id) {
  const project = projects[id];
  const renderer = caseRenderers[id];
  if (!project || !renderer) return;
  stopMedia();
  caseMotionObserver?.disconnect();
  currentProject = id;
  caseDialog.dataset.case = id;
  dialogContent.innerHTML = renderer(project, projectOrder.indexOf(id));
  requestAnimationFrame(() => {
    initialiseMedia();
    initialiseCaseMotion();
  });
}

function openCase(id) {
  if (!projects[id]) return;
  clearTimeout(closeTimer);
  clearPreview();
  renderCase(id);
  if (!caseDialog.open) caseDialog.showModal();
  document.body.classList.add('dialog-open');
  caseDialog.scrollTop = 0;
  dialogClose.focus({ preventScroll: true });
}

function closeCase() {
  if (!caseDialog.open || caseDialog.classList.contains('is-closing')) return;
  clearPreview();
  stopMedia();
  if (reduceMotion.matches) { caseDialog.close(); return; }
  caseDialog.classList.add('is-closing');
  closeTimer = setTimeout(() => caseDialog.close(), 180);
}

dialogClose.addEventListener('click', closeCase);
caseDialog.addEventListener('cancel', (event) => { event.preventDefault(); closeCase(); });
caseDialog.addEventListener('close', () => {
  clearTimeout(closeTimer);
  stopMedia();
  caseMotionObserver?.disconnect();
  caseDialog.classList.remove('is-closing');
  document.body.classList.remove('dialog-open');
  currentProject = null;
  delete caseDialog.dataset.case;
  dialogContent.replaceChildren();
});
caseDialog.addEventListener('click', (event) => {
  if (event.target !== caseDialog) return;
  const rect = caseDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) closeCase();
});
dialogContent.addEventListener('click', (event) => {
  const nextButton = event.target.closest('[data-next]');
  if (nextButton) {
    renderCase(nextButton.dataset.next);
    caseDialog.scrollTo({ top: 0, behavior: 'auto' });
    dialogClose.focus({ preventScroll: true });
    return;
  }
  const toggle = event.target.closest('[data-video-toggle]');
  if (toggle) {
    const video = toggle.closest('[data-media]')?.querySelector('video');
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }
});
dialogContent.addEventListener('input', (event) => {
  const seek = event.target.closest('[data-video-seek]');
  if (!seek) return;
  const video = seek.closest('[data-media]')?.querySelector('video');
  if (video && Number.isFinite(video.duration)) video.currentTime = Number(seek.value);
});

// Contact utility with a fallback for non-secure/local previews.
const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

document.querySelector('#copy-email').addEventListener('click', async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
    else {
      const input = document.createElement('textarea');
      input.value = email;
      input.setAttribute('readonly', '');
      input.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(input);
      input.select();
      const copied = document.execCommand('copy');
      input.remove();
      if (!copied) throw new Error('Copy unavailable');
    }
    showToast('Email copied to clipboard');
    event.currentTarget.textContent = 'Copied';
    setTimeout(() => { event.currentTarget.textContent = 'Copy email'; }, 1800);
  } catch (_) {
    showToast(`Email: ${email}`);
  }
});

// Scroll reveals use the Web Animations API, leaving content visible by default.
const revealGroups = document.querySelectorAll('.reveal-group');
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      [...entry.target.children].forEach((child, index) => {
        child.animate([
          { opacity: 0, transform: 'translateY(22px) scale(.985)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ], {
          duration: 540,
          delay: Math.min(index * 70, 280),
          easing: 'cubic-bezier(0.16,1,0.3,1)',
          fill: 'both'
        });
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
  revealGroups.forEach((group) => revealObserver.observe(group));
}

// Fast hand-drawn scenes; scroll only drives the large desktop composition.
const heroHeading = document.querySelector('.hero-heading');
const heroArt = document.querySelector('#hero-art');
const replaySketch = document.querySelector('#replay-sketch');
const processSection = document.querySelector('#process');
const processStepsElement = document.querySelector('#process-steps');
const processSteps = [...document.querySelectorAll('.process-step')];
const processCanvas = document.querySelector('.process-canvas');
const processPath = document.querySelector('#process-path');
const processPaths = [processPath, document.querySelector('#process-path-echo')];
const processDot = document.querySelector('#process-dot');
const processReadout = document.querySelector('#process-readout');
const processLabels = ['01 — Find the idea', '02 — Build the system', '03 — Make it live'];
const processLength = processPath.getTotalLength();
processPaths.forEach((path) => {
  const length = path.getTotalLength();
  path.style.strokeDasharray = String(length);
  path.style.setProperty('--path-length', String(length));
});
processSection.classList.add('sketch-ready');
let scrollQueued = false;

function updateProcess() {
  const compact = matchMedia('(max-width: 900px)').matches;
  let progress = 1;
  if (!compact && !reduceMotion.matches) {
    const rect = processStepsElement.getBoundingClientRect();
    const start = window.scrollY + rect.top - window.innerHeight * 0.62;
    const end = window.scrollY + rect.bottom - window.innerHeight * 0.48;
    progress = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start)));
  }

  processPaths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDashoffset = String(length * (1 - progress));
  });
  const distance = processLength * progress;
  const point = processPath.getPointAtLength(distance);
  const ahead = processPath.getPointAtLength(Math.min(processLength, distance + 1.5));
  const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI + 90;
  processDot.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
  const activeIndex = Math.min(2, Math.floor(progress * 3));
  processSteps.forEach((step, index) => step.classList.toggle('is-active', reduceMotion.matches || compact || index === activeIndex));
  processReadout.textContent = compact ? 'A COMPLETE THOUGHT, QUICKLY SKETCHED' : processLabels[activeIndex];
}

// Each thumbnail draws itself once when it enters, including on small screens.
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const sketchObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-sketching');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.28, rootMargin: '0px 0px -7% 0px' });
  processSteps.forEach((step) => sketchObserver.observe(step));
  sketchObserver.observe(processCanvas);
  processCanvas.addEventListener('animationend', (event) => {
    if (event.target === processPath) processCanvas.classList.remove('is-sketching');
  });
} else {
  processSteps.forEach((step) => step.classList.add('is-sketching'));
}

// The portrait develops like a monochrome print, then its hand-drawn frame follows.
const portraitCard = document.querySelector('#portrait-card');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  portraitCard.classList.add('portrait-motion-ready');
  const portraitObserver = new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    portraitCard.classList.add('is-developing');
    observer.disconnect();
  }, { threshold: 0.35, rootMargin: '0px 0px -6% 0px' });
  portraitObserver.observe(portraitCard);
}

replaySketch.addEventListener('click', () => {
  heroArt.classList.add('sketch-replay');
  void heroArt.offsetWidth;
  requestAnimationFrame(() => heroArt.classList.remove('sketch-replay'));
});

function updateScrollEffects() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 24);
  if (!reduceMotion.matches && y < window.innerHeight * 1.2) {
    heroHeading.style.transform = `translateY(${Math.min(y * 0.16, 110)}px)`;
  }
  updateProcess();
  scrollQueued = false;
}
function queueScrollEffects() {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateScrollEffects);
  }
}
window.addEventListener('scroll', queueScrollEffects, { passive: true });
window.addEventListener('resize', queueScrollEffects, { passive: true });
updateScrollEffects();

// Pointer parallax preserves each sketch layer's authored rotation through CSS translate.
const hero = document.querySelector('.hero');
const parallaxLayers = [...document.querySelectorAll('#hero-art [data-depth]')];
let targetX = 0, targetY = 0, currentX = 0, currentY = 0, parallaxFrame = null;
function renderParallax() {
  currentX += (targetX - currentX) * 0.12;
  currentY += (targetY - currentY) * 0.12;
  parallaxLayers.forEach((layer) => {
    const depth = Number(layer.dataset.depth);
    layer.style.translate = `${currentX * depth * 18}px ${currentY * depth * 14}px`;
  });
  if (Math.abs(targetX - currentX) > 0.005 || Math.abs(targetY - currentY) > 0.005) {
    parallaxFrame = requestAnimationFrame(renderParallax);
  } else parallaxFrame = null;
}
function queueParallax() { if (!parallaxFrame) parallaxFrame = requestAnimationFrame(renderParallax); }
hero.addEventListener('pointermove', (event) => {
  if (reduceMotion.matches || !finePointer.matches) return;
  targetX = (event.clientX / window.innerWidth - 0.5) * 2;
  targetY = (event.clientY / window.innerHeight - 0.5) * 2;
  queueParallax();
}, { passive: true });
hero.addEventListener('pointerleave', () => { targetX = 0; targetY = 0; queueParallax(); });
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) {
    heroHeading.style.transform = '';
    parallaxLayers.forEach((layer) => { layer.style.translate = ''; });
    dialogContent.querySelectorAll('video').forEach((video) => video.pause());
    clearPreview();
    processSteps.forEach((step) => step.classList.add('is-sketching'));
    processCanvas.classList.remove('is-sketching');
    caseMotionObserver?.disconnect();
    dialogContent.querySelector('.case')?.classList.remove('case-motion-ready');
  }
  updateProcess();
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
