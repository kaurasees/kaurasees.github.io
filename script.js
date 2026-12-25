// Builds the pages from content.js. You should not need to edit this to change words.

const desk = document.getElementById('desk');
const { about, skills } = CONTENT;

// Makes sure characters such as & and < in content.js show as plain text
const safe = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const lines = (list) => list.map(safe).join('<br>');
const link = (url, text) => `<a href="${safe(url)}" target="_blank" rel="noopener">${safe(text)}</a>`;

// Each folder: its address (index.html#about), its name, a short name, and where its
// tab starts and ends on a computer (out of 1280) and on a phone (out of 390)
const SECTIONS = [
  { id: 'about', name: 'About me', tab: [565, 1280], phoneTab: [170, 390] },
  { id: 'education', name: 'Education', tab: [640, 1185], phoneTab: [190, 372] },
  { id: 'projects', name: 'Projects', tab: [72, 480], phoneTab: [18, 172] },
  { id: 'experience', name: 'Experience', tab: [565, 1280], phoneTab: [165, 390] },
  { id: 'volunteering', name: 'Volunteering', tab: [250, 720], phoneTab: [60, 260] },
  { id: 'skills', name: 'Skills and certifications', short: 'Skills', tab: [600, 1185], phoneTab: [100, 372] }
];
const short = (s) => s.short || s.name;

// The small typed detail beside each name on the front page
const count = (list, word) => `${list.length} ${word}${list.length === 1 ? '' : 's'}`;
const DETAIL = {
  about: 'start here',
  education: CONTENT.education[0].when,
  projects: CONTENT.projects.length ? count(CONTENT.projects, 'project') : 'in progress',
  experience: count(CONTENT.experience, 'role'),
  volunteering: count(CONTENT.volunteering, 'role'),
  skills: ''
};

// Position of an object: left, top, width and tilt on a computer, then left, top, width on a phone
const at = (x, y, w, tilt, phone) => `--x:${x};--y:${y};--w:${w};--r:${tilt}deg;` + (phone ? `--mx:${phone[0]};--my:${phone[1]};--mw:${phone[2]}` : '--md:none');
const tape = (cls, style = '') => `<div class="tape ${cls}" aria-hidden="true" style="${style}"><span>${'UNDER CONSTRUCTION &nbsp; &nbsp; '.repeat(18)}</span></div>`;
const quokka = '<div class="quokka" role="img" aria-label="Pixel art of a quokka in a hard hat, hammering a nail"><img src="images/quokka.png" alt=""></div>';
// The small quokkas inside the folders
const buddy = (file, what) => `<div class="buddy"><div class="quokka" role="img" aria-label="Pixel art of a quokka ${what}"><img src="images/quokka-${file}.png" alt=""></div></div>`;

// ---------- the front page ----------

const TUCKED_IN = {
  about: () => `<div class="o pola" style="${at(84, 112, 196, -4, [18, 104, 112])};transform-origin:24% -6%"><div class="ph"><img src="images/mountain.jpg" alt="${safe(CONTENT.name)} in front of a mountain lake"></div><img src="images/paperclip.webp" alt="" style="position:absolute;left:18%;top:-13%;width:12%"></div>`,
  projects: () => (CONTENT.projects.length ? '' : tape('o', at(-60, 170, 1420, -0.5, [-40, 176, 480])) + `<div class="o" style="${at(326, 134, 184, 0, [232, 118, 104])}">${quokka}</div>`),
  skills: () => `<div class="end"><p>${safe(CONTENT.lookingFor)}</p></div>`
};

// The clickable outline of a folder, tab included
const outline = ([start, end], width) => {
  const a = (100 * start) / width + '%', b = (100 * end) / width + '%';
  return `polygon(0 28.3%,${a} 28.3%,${a} 9.6%,${b} 9.6%,${b} 28.3%,100% 28.3%,100% 100%,0 100%)`;
};

const folder = (s, i) => `<div class="fold" style="--i:${i}"><div class="lay" style="--t:${s.tab[0] + 38};--tm:${s.phoneTab[0] + 17};--hd:${outline(s.tab, 1280)};--hm:${outline(s.phoneTab, 390)}">
  <picture><source media="(max-width: 759px)" srcset="images/folder-${i + 1}-phone.webp"><img class="fi" src="images/folder-${i + 1}-computer.webp" alt=""></picture>
  <span class="tl" aria-hidden="true">${s.name}<small>${safe(DETAIL[s.id])}</small></span><a class="hit" href="#${s.id}" aria-label="Open ${s.name}"></a>${TUCKED_IN[s.id] ? TUCKED_IN[s.id]() : ''}</div></div>`;

const topLinks = () => `${link(CONTENT.linkedin, 'LinkedIn')}<a href="Asees-Kaur-Resume.pdf" target="_blank" rel="noopener">Resume PDF</a>`;

// One piece per letter, so each can move. Screen readers get the whole word instead
const spell = (text) => `<span class="sr">${safe(text)}</span><span class="letters" aria-hidden="true">${[...text].map((ch) => (ch === ' ' ? ' ' : `<span>${safe(ch)}</span>`)).join('')}</span>`;

const frontPage = () => `<main class="cover"><h1 class="word">${spell('My Portfolio')}</h1><p class="who"><b>${spell(CONTENT.name)}</b><span>${safe(CONTENT.degree).replace(', ', ',<br> ')}</span></p>
  <nav class="top" aria-label="LinkedIn and resume">${topLinks()}</nav>${SECTIONS.map(folder).join('')}</main>`;

// ---------- inside the folders ----------

const list = (heading, items) => `<div><h2 class="big">${heading}</h2><ul class="pl">${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
const entries = (items) => `<div class="rows">${items.map((x) => `<div class="row"><span class="when">${safe(x.when)}</span><div><h3>${x.link ? link(x.link, x.title) : safe(x.title)}</h3><p class="org">${safe(x.place)}</p><ul>${x.points.map((p) => `<li>${safe(p)}</li>`).join('')}</ul></div></div>`).join('')}</div>`;

// Experience and volunteering read like LinkedIn: role, organisation, dates, location, then the points
const roles = (items) => `<div class="roles">${items.map((x) => `<article class="role"><h2>${safe(x.title)}</h2><p class="firm">${safe(x.place)}</p><p class="meta">${safe(x.when)}</p><p class="meta">${safe(x.where)}</p><ul>${x.points.map((p) => `<li>${safe(p)}</li>`).join('')}</ul></article>`).join('')}</div>`;

const PAGES = {
  about: () => `<div class="hi"><div class="frame"><img src="images/portrait.jpg" alt="${safe(CONTENT.name)}, smiling, in glasses"><img class="bd" src="images/pink-clip.webp" alt=""></div>
      <div class="say"><h2>${safe(about.greeting)} <span>${safe(CONTENT.name)}</span></h2>${about.paragraphs.map((p) => `<p>${safe(p)}</p>`).join('')}<p class="con"><span>linkedin</span>${link(CONTENT.linkedin, CONTENT.linkedin.replace(/\/$/, '').split('/').pop())}</p></div></div>
    <section class="off"><p class="label">${safe(about.movies.label)}</p><h2>${safe(about.movies.heading)}</h2><p class="lead">${safe(about.movies.text)}</p>
      <div class="tvrow">${buddy('tv', 'with a box of popcorn, watching the television')}<button type="button" class="tv" aria-label="Change the film"><span class="scr"><img class="still" alt="" hidden><span class="cap" aria-live="polite"></span></span><img src="images/television.webp" alt=""></button></div>
      <div class="picks">${about.films.map((f) => `<button type="button">${safe(f.title)}</button>`).join('')}</div></section>`,
  education: () => entries(CONTENT.education) + buddy('graduate', 'in a graduation cap, holding a rolled certificate'),
  projects: () => (CONTENT.projects.length ? entries(CONTENT.projects) : `<div class="uc"><div class="big1">${quokka}</div><div><h2 class="rose">Under<br>construction</h2><p>My first projects are being built. They will be filed here as they are finished.</p></div></div>${tape('wide')}`),
  experience: () => buddy('briefcase', 'in a small tie, carrying a briefcase') + roles(CONTENT.experience),
  volunteering: () => buddy('painting', 'in a sun hat, holding a paintbrush') + roles(CONTENT.volunteering),
  skills: () => `<div class="grid"><div><h2 class="gh">Skills</h2>${buddy('laptop', 'in round glasses, typing on a tiny laptop')}</div><div class="two">${list('Technical', skills.technical.map(safe))}${list('People', skills.people.map(safe))}</div>
    <h2 class="gh sp">Languages</h2><div class="two sp"><ul class="pl">${skills.languages.map((x) => `<li>${safe(x)}</li>`).join('')}</ul></div>
    ${skills.certifications.length ? `<h2 class="gh sp">Certifications</h2><div class="two sp"><ul class="pl">${skills.certifications.map((x) => `<li>${safe(x)}</li>`).join('')}</ul></div>` : ''}</div>`
};

// The open folder sits in front. The other five wait behind it, three on the back folder and two on the middle one.
// Each pair is where a tab starts and ends: on a computer (out of 1280), then on a phone (out of 390).
const SPOTS = [[36, 420, 8, 125], [456, 840, 137, 253], [876, 1244, 265, 382], [220, 610, 40, 185], [670, 1060, 205, 350]];
const place = ([a, b, c, d]) => (matchMedia('(max-width: 759px)').matches ? `left:${c / 3.9}%;width:${(d - c) / 3.9}%` : `left:${a / 12.8}%;width:${(b - a) / 12.8}%`);
const paper = (name, cls, inside) => `<div class="paper ${cls}"><picture><source media="(max-width: 759px)" srcset="images/page-${name}-phone.webp"><img src="images/page-${name}-computer.webp" alt=""></picture>${inside}</div>`;

const insidePage = (s) => {
  const others = SECTIONS.filter((x) => x !== s);
  const tab = (x, i) => `<a href="#${x.id}" style="${place(SPOTS[i])}">${short(x)}</a>`;
  return `<div class="dark"></div><div class="scroller"><div class="group">
    <div class="bar"><a class="home" href="#">My Portfolio</a><span class="links">${topLinks()}</span></div>
    <nav aria-label="Other folders">${paper('back', 'p1', others.slice(0, 3).map(tab).join(''))}${paper('middle', 'p2', others.slice(3).map((x, i) => tab(x, i + 3)).join(''))}</nav>
    ${paper('front', 'p3', `<h1${s.name.length > 12 ? ' class="long"' : ''} tabindex="-1" style="${place([420, 860, 95, 295])}">${s.name}</h1>`)}
    <main class="in ${s.id}">${PAGES[s.id]()}</main></div></div>`;
};

// ---------- opening, switching and closing ----------

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const GLIDE = 'cubic-bezier(.22,1,.36,1)'; // quick to start, soft to land
let openLayer = null;
const ready = []; // pictures fetched early

const current = () => SECTIONS.find((s) => '#' + s.id === location.hash);
const move = (el, frames, options) => el.animate(frames, { fill: 'both', easing: GLIDE, ...options, duration: calm.matches ? 1 : options.duration, delay: calm.matches ? 0 : options.delay || 0 });

function open(section, animate = true) {
  const old = openLayer, layer = document.createElement('div');
  layer.className = 'layer';
  layer.innerHTML = insidePage(section);
  document.body.append(layer);
  openLayer = layer;
  desk.inert = true;
  layer.querySelector('h1').focus({ preventScroll: true });
  setUpTv(layer);
  const settle = () => {
    if (old) old.remove();
    if (openLayer === layer) { document.documentElement.classList.add('is-open'); for (const el of layer.querySelectorAll('.group,.paper,.in')) el.style.willChange = ''; }
  };
  if (!animate) return settle();

  // The folder starts where its tab was, slides up, and the other tabs pop up from behind it
  const unit = innerWidth / (innerWidth < 760 ? 390 : 1280);
  const box = desk.querySelectorAll('.hit')[SECTIONS.indexOf(section)].getBoundingClientRect(), tab = box.top + box.height * 0.096;
  const start = old ? innerHeight : Math.min(innerHeight, Math.max(innerHeight * 0.35, tab));
  const group = layer.querySelector('.group'), time = 760;
  // The tab dips and clicks back as the folder starts to slide
  const clicked = old ? null : desk.querySelectorAll('.fold')[SECTIONS.indexOf(section)], beat = clicked ? 90 : 0;
  if (clicked) move(clicked, [{ transform: `translateY(${-3 * unit}px)` }, { transform: `translateY(${3 * unit}px)`, offset: 0.4 }, { transform: 'none' }], { duration: 200, easing: 'ease-out' }).finished.then((a) => a.cancel(), () => {});
  group.style.willChange = 'transform';
  move(layer.querySelector('.dark'), [{ opacity: 0 }, { opacity: 1 }], { duration: old ? time : 420, easing: 'ease-out' });
  move(layer.querySelector('.bar'), [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 260 + beat });
  move(layer.querySelector('.p1'), [{ transform: `translateY(${170 * unit}px)` }, { transform: 'none' }], { duration: 700, delay: 170 + beat });
  move(layer.querySelector('.p2'), [{ transform: `translateY(${120 * unit}px)` }, { transform: 'none' }], { duration: 700, delay: 110 + beat });
  move(group, [{ transform: `translateY(${start}px)` }, { transform: 'none' }], { duration: time, delay: beat }).finished
    .then((a) => { a.cancel(); settle(); }, () => {});
}

function close() {
  const layer = openLayer;
  openLayer = null;
  if (!layer) return;
  document.documentElement.classList.remove('is-open');
  desk.inert = false;
  layer.style.pointerEvents = 'none';
  desk.focus({ preventScroll: true });
  move(layer.querySelector('.bar'), [{ opacity: 1 }, { opacity: 0 }], { duration: 160 });
  move(layer.querySelector('.dark'), [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-in-out' });
  move(layer.querySelector('.group'), [{ transform: 'none' }, { transform: `translateY(${innerHeight + layer.querySelector('.scroller').scrollTop}px)` }], { duration: 560, easing: 'cubic-bezier(.6,0,.3,1)' }).finished
    .then(() => layer.remove(), () => {});
}

window.addEventListener('hashchange', () => { const s = current(); if (s) open(s); else close(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openLayer) location.hash = ''; });

// Looks for a film's picture in images/films/, whichever kind of picture file it is
const found = {};
const findPicture = (name) => found[name] ||= (async () => {
  for (const kind of ['jpg', 'png', 'webp', 'jpeg']) {
    const picture = new Image();
    picture.src = `images/films/${name}.${kind}`;
    try { await picture.decode(); return picture.src; } catch { /* not this kind, try the next */ }
  }
  return null;
})();

function setUpTv(layer) {
  const tv = layer.querySelector('.tv');
  if (!tv) return;
  const still = tv.querySelector('.still'), cap = tv.querySelector('.cap'), picks = [...layer.querySelectorAll('.picks button')];
  let channel = 0;
  const show = async (i) => {
    channel = i;
    const film = about.films[i], title = `<b>${safe(film.title)}</b>`;
    picks.forEach((p, n) => p.setAttribute('aria-pressed', n === i));
    still.hidden = true;
    cap.className = `cap film-${film.picture}`; // each film has its own lettering in style.css
    cap.innerHTML = title;
    const src = await findPicture(film.picture);
    if (channel !== i) return;
    if (src) { still.src = src; still.hidden = false; cap.classList.add('over'); }
    else cap.innerHTML = `${title}<small>film picture ${i + 1} goes here</small>`;
  };
  tv.addEventListener('click', () => show((channel + 1) % about.films.length));
  picks.forEach((p, i) => p.addEventListener('click', () => show(i)));
  show(0);
}

// ---------- the letters ----------
// The letters of the title and the name shift and lean away from the cursor, then spring back.
// Nothing else on the page follows the mouse.

const pointer = { x: -9999, y: -9999 };
let letters = [], frame = 0, last = 0;

// Splitting a word into letters loses the font's own spacing between pairs, so it is measured and put back
function setUpLetters() {
  letters = [];
  for (const word of desk.querySelectorAll('.letters')) {
    const size = parseFloat(getComputedStyle(word).fontSize), spans = [...word.children];
    const plain = document.createElement('span');
    plain.textContent = word.textContent;
    plain.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
    word.after(plain);
    const range = document.createRange(), places = [];
    [...plain.textContent].forEach((ch, i) => {
      if (ch === ' ') return;
      range.setStart(plain.firstChild, i); range.setEnd(plain.firstChild, i + 1);
      places.push(range.getBoundingClientRect().left);
    });
    for (const el of spans) el.style.marginLeft = '';
    const now = spans.map((el) => el.getBoundingClientRect().left);
    spans.forEach((el, i) => { if (i) el.style.marginLeft = `${((places[i] - places[i - 1] - now[i] + now[i - 1]) / size).toFixed(4)}em`; });
    plain.remove();
    for (const el of spans) letters.push({ el, word, x: 0, y: 0, lean: 0, vx: 0, vy: 0, vl: 0 });
  }
}

function step(now) {
  const dt = Math.min((now - last) / 1000, 0.025);
  last = now;
  // Read every position first, then move, so the browser only lays the page out once
  const boxes = new Map();
  for (const l of letters) if (!boxes.has(l.word)) boxes.set(l.word, { box: l.word.getBoundingClientRect(), size: parseFloat(getComputedStyle(l.word).fontSize) });
  const goals = letters.map((l) => {
    const { box, size } = boxes.get(l.word), reach = Math.max(70, size * 1.5);
    const dx = box.left + l.el.offsetLeft + l.el.offsetWidth / 2 - pointer.x, dy = box.top + box.height / 2 - pointer.y;
    const far = Math.hypot(dx, dy), pull = far < reach ? (1 - far / reach) ** 2 * (3 - 2 * (1 - far / reach)) : 0;
    return { x: (dx / (far || 1)) * pull * size * 0.1, y: (dy / (far || 1)) * pull * size * 0.1, lean: Math.max(-1, Math.min(1, dx / (reach * 0.4))) * pull * 8 };
  });
  let busy = false;
  letters.forEach((l, i) => {
    const g = goals[i];
    l.vx += ((g.x - l.x) * 150 - l.vx * 13) * dt; l.x += l.vx * dt;
    l.vy += ((g.y - l.y) * 150 - l.vy * 13) * dt; l.y += l.vy * dt;
    l.vl += ((g.lean - l.lean) * 150 - l.vl * 13) * dt; l.lean += l.vl * dt;
    const moving = Math.abs(g.x - l.x) + Math.abs(g.y - l.y) + Math.abs(g.lean - l.lean) + (Math.abs(l.vx) + Math.abs(l.vy) + Math.abs(l.vl)) / 10 > 0.06;
    if (moving) busy = true;
    else { l.x = g.x; l.y = g.y; l.lean = g.lean; l.vx = l.vy = l.vl = 0; }
    l.el.style.translate = `${l.x.toFixed(2)}px ${l.y.toFixed(2)}px`;
    l.el.style.rotate = `${l.lean.toFixed(2)}deg`;
  });
  frame = busy ? requestAnimationFrame(step) : 0;
}

function wake() { if (!frame && !calm.matches && !openLayer) { last = performance.now(); frame = requestAnimationFrame(step); } }
const letGo = () => { pointer.x = pointer.y = -9999; wake(); };

window.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { pointer.x = e.clientX; pointer.y = e.clientY; wake(); } }, { passive: true });
document.documentElement.addEventListener('pointerleave', letGo);
calm.addEventListener('change', () => { cancelAnimationFrame(frame); frame = 0; for (const l of letters) { l.el.style.translate = l.el.style.rotate = ''; l.x = l.y = l.lean = l.vx = l.vy = l.vl = 0; } });

// ---------- start ----------

desk.innerHTML = frontPage();
desk.tabIndex = -1; // lets the arrow keys scroll the folders straight away
desk.focus({ preventScroll: true });
Promise.all([document.fonts.load('20px Prata'), document.fonts.load('20px "Pinyon Script"')]).then(setUpLetters, setUpLetters);
if (current()) open(current(), false);

// Fetch the pictures for the inside pages early, so nothing pops in while a folder is sliding up
window.addEventListener('load', () => {
  const size = innerWidth < 760 ? 'phone' : 'computer';
  const early = [`page-back-${size}.webp`, `page-middle-${size}.webp`, `page-front-${size}.webp`, 'portrait.jpg', 'pink-clip.webp', 'television.webp', ...['tv', 'graduate', 'briefcase', 'painting', 'laptop'].map((q) => `quokka-${q}.png`)];
  for (const name of early) { const picture = new Image(); picture.src = `images/${name}`; ready.push(picture); picture.decode().catch(() => {}); }
});
