// Barre de progression et lueur du curseur
const bar = document.getElementById('bar');
addEventListener('scroll', () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
});
addEventListener('mousemove', e => {
  document.documentElement.style.setProperty('--mx', e.clientX + 'px');
  document.documentElement.style.setProperty('--my', e.clientY + 'px');
});

// Texte tapé en boucle
const roles = ['développeur web full stack', 'créateur multimédia', 'étudiant en MDW'];
const out = document.getElementById('typed');
let r = 0, i = 0, del = false;
(function tick() {
  const w = roles[r];
  out.textContent = w.slice(0, i);
  let d = del ? 35 : 80;
  if (!del && i === w.length) { del = true; d = 1400; }
  else if (del && i === 0) { del = false; r = (r + 1) % roles.length; d = 350; }
  i += del ? -1 : 1;
  setTimeout(tick, d);
})();

// Apparition au défilement
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Inclinaison 3D
document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('mousemove', e => {
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

// Frise : un seul élément ouvert à la fois
const items = document.querySelectorAll('.timeline li');
items.forEach(li => li.querySelector('button').addEventListener('click', () => {
  const wasOpen = li.classList.contains('on');
  items.forEach(o => {
    o.classList.remove('on');
    o.querySelector('button').setAttribute('aria-expanded', 'false');
    o.querySelector('.plus').textContent = '+';
  });
  if (!wasOpen) {
    li.classList.add('on');
    li.querySelector('button').setAttribute('aria-expanded', 'true');
    li.querySelector('.plus').textContent = '−';
  }
}));

// Compétences filtrables
const skills = {
  'Développement web': ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Angular', 'Java', 'Spring Boot', 'PHP', 'Laravel'],
  'Données et outils': ['PostgreSQL', 'MySQL', 'SQL', 'Git', 'GitHub', 'API REST', 'Réseaux'],
  'Multimédia': ['Adobe Photoshop', 'Unity', 'Contenus multimédias'],
  'Qualités': ['Apprentissage rapide', 'Autonomie', 'Travail en équipe', 'Esprit d’analyse', 'Organisation']
};
const tabs = document.getElementById('tabs'), chips = document.getElementById('chips');
function show(name) {
  tabs.querySelectorAll('button').forEach(b => {
    const on = b.textContent === name;
    b.classList.toggle('act', on);
    b.setAttribute('aria-selected', on);
  });
  const list = name === 'Tout' ? Object.values(skills).flat() : skills[name];
  chips.innerHTML = '';
  list.forEach((c, k) => {
    const s = document.createElement('span');
    s.textContent = c;
    s.style.animationDelay = k * 30 + 'ms';
    chips.appendChild(s);
  });
}
['Tout', ...Object.keys(skills)].forEach(n => {
  const b = document.createElement('button');
  b.textContent = n; b.setAttribute('role', 'tab');
  b.onclick = () => show(n);
  tabs.appendChild(b);
});
show('Tout');

// Visionneuse d'attestations
const lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
function closeLb() {
  lb.classList.remove('vis');
  setTimeout(() => lb.classList.remove('show'), 250);
}
document.querySelectorAll('.thumb').forEach(t => t.addEventListener('click', () => {
  lbImg.src = t.dataset.img;
  lb.classList.add('show');
  requestAnimationFrame(() => lb.classList.add('vis'));
}));
lb.addEventListener('click', closeLb);
lbImg.addEventListener('click', e => e.stopPropagation());
addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
