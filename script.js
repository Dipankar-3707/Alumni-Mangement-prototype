/* ========= Helpers ========= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toLocaleString();

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ========= Persistent state (localStorage, safe) ========= */
const KEY = 'conexus-demo';
const blank = () => ({ connected: [], requested: [], rsvp: [], given: {}, user: null, accounts: [] });
let state = blank();
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const toggle = (arr, id) => { const i = arr.indexOf(id); i > -1 ? arr.splice(i, 1) : arr.push(id); return i === -1; };

/* ========= Sample data ========= */
const ALUMNI = [
  { id: 1, n: 'Priya Nair', y: 2012, f: 'Technology', r: 'Staff Engineer', c: 'Google', m: 1 },
  { id: 2, n: 'Daniel Okafor', y: 2015, f: 'Finance', r: 'Vice President', c: 'Goldman Sachs', m: 1 },
  { id: 3, n: 'Meera Iyer', y: 2018, f: 'Healthcare', r: 'Clinical Researcher', c: 'Mayo Clinic', m: 0 },
  { id: 4, n: 'Lucas Fernandez', y: 2009, f: 'Technology', r: 'CTO', c: 'Finlytic', m: 1 },
  { id: 5, n: 'Aisha Rahman', y: 2020, f: 'Education', r: 'Policy Analyst', c: 'UNESCO', m: 0 },
  { id: 6, n: 'Tom Becker', y: 2012, f: 'Finance', r: 'Founder', c: 'Ledgerly', m: 1 },
  { id: 7, n: 'Sofia Martins', y: 2018, f: 'Technology', r: 'Product Manager', c: 'Spotify', m: 0 },
  { id: 8, n: 'Arjun Mehta', y: 2015, f: 'Healthcare', r: 'Hospital Director', c: 'Apollo', m: 1 },
  { id: 9, n: 'Grace Liu', y: 2020, f: 'Education', r: 'Lecturer', c: 'NUS', m: 0 },
  { id: 10, n: 'Omar Haddad', y: 2009, f: 'Finance', r: 'Partner', c: 'Deloitte', m: 1 },
  { id: 11, n: 'Emma Clarke', y: 2015, f: 'Technology', r: 'Data Scientist', c: 'Netflix', m: 0 },
  { id: 12, n: 'Kenji Sato', y: 2012, f: 'Education', r: 'Dean', c: 'Waseda University', m: 1 }
];
const EVENTS = [
  { id: 1, d: '14', mo: 'Dec', t: 'Annual Alumni Reunion', p: 'Main Campus Hall', g: 212 },
  { id: 2, d: '09', mo: 'Jan', t: 'Career Fair: Tech & Finance', p: 'Online', g: 148 },
  { id: 3, d: '22', mo: 'Jan', t: 'Mentor Mixer Evening', p: 'City Convention Centre', g: 76 },
  { id: 4, d: '05', mo: 'Feb', t: 'Class of 2012 Homecoming', p: 'Alumni Garden', g: 94 }
];
const CAMPS = [
  { id: 1, t: 'Scholarship Fund', d: 'Full tuition for 20 first-generation students.', goal: 50000, raised: 38200 },
  { id: 2, t: 'New Innovation Lab', d: 'Equipment and space for student start-ups.', goal: 120000, raised: 64500 },
  { id: 3, t: 'Library Restoration', d: 'Restore the 1930s reading room.', goal: 30000, raised: 27900 }
];
const COLORS = ['#2563eb', '#0f766e', '#b45309', '#7c3aed', '#be123c', '#0369a1'];
const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
const avatar = a => `<div class="avatar" style="background:${COLORS[a.id % COLORS.length]}">${initials(a.n)}</div>`;

/* ========= Demo app ========= */
let tab = 'directory';
const panel = $('#panel');

function renderSummary() {
  const total = Object.values(state.given).reduce((a, b) => a + b, 0);
  $('#summary').innerHTML = [
    [state.connected.length, 'Connections'], [state.requested.length, 'Mentor requests'],
    [state.rsvp.length, 'Events joined'], [money(total), 'You have given']
  ].map(([v, l]) => `<div class="sum"><b>${v}</b><span>${l}</span></div>`).join('');
}

function renderDirectory() {
  const years = [...new Set(ALUMNI.map(a => a.y))].sort();
  const fields = [...new Set(ALUMNI.map(a => a.f))].sort();
  panel.innerHTML = `
    <div class="toolbar">
      <input id="q" type="search" placeholder="Search by name, company or role" aria-label="Search alumni">
      <select id="fy" aria-label="Graduation year"><option value="">All years</option>${years.map(y => `<option>${y}</option>`).join('')}</select>
      <select id="ff" aria-label="Industry"><option value="">All industries</option>${fields.map(f => `<option>${f}</option>`).join('')}</select>
    </div><div class="list" id="list"></div>`;
  const draw = () => {
    const q = $('#q').value.toLowerCase(), y = $('#fy').value, f = $('#ff').value;
    const rows = ALUMNI.filter(a => (!q || [a.n, a.c, a.r].join(' ').toLowerCase().includes(q)) && (!y || a.y == y) && (!f || a.f === f));
    $('#list').innerHTML = rows.map(a => {
      const on = state.connected.includes(a.id);
      return `<div class="card">${avatar(a)}<div class="info"><strong>${a.n}${a.m ? '<span class="badge">Mentor</span>' : ''}</strong>
        <small>${a.r}, ${a.c}</small><small>Class of ${a.y} · ${a.f}</small></div>
        <button class="act ${on ? 'done' : ''}" data-act="connect" data-id="${a.id}">${on ? 'Connected' : 'Connect'}</button></div>`;
    }).join('') || '<p class="empty">No alumni match these filters. Clear a filter to see everyone.</p>';
  };
  ['q', 'fy', 'ff'].forEach(id => $('#' + id).addEventListener('input', draw));
  draw();
}

function renderMentors() {
  panel.innerHTML = `<div class="list">${ALUMNI.filter(a => a.m).map(a => {
    const on = state.requested.includes(a.id);
    return `<div class="card">${avatar(a)}<div class="info"><strong>${a.n}</strong><small>${a.r}, ${a.c}</small><small>Mentors in ${a.f}</small></div>
      <button class="act ${on ? 'done' : ''}" data-act="mentor" data-id="${a.id}">${on ? 'Requested' : 'Request'}</button></div>`;
  }).join('')}</div>`;
}

function renderEvents() {
  panel.innerHTML = `<div class="list">${EVENTS.map(e => {
    const on = state.rsvp.includes(e.id);
    return `<div class="card event"><div class="date"><b>${e.d}</b><span>${e.mo}</span></div>
      <div class="info"><strong>${e.t}</strong><small>${e.p}</small><small>${e.g + (on ? 1 : 0)} going</small></div>
      <button class="act ${on ? 'done' : ''}" data-act="rsvp" data-id="${e.id}">${on ? "You're going" : 'RSVP'}</button></div>`;
  }).join('')}</div>`;
}

function renderGiving() {
  panel.innerHTML = `<div class="list">${CAMPS.map(c => {
    const mine = state.given[c.id] || 0, pct = Math.min(100, Math.round((c.raised + mine) / c.goal * 100));
    return `<div class="card camp"><h4>${c.t}</h4><p>${c.d}</p>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="meta"><span>${money(c.raised + mine)} raised</span><span>${pct}% of ${money(c.goal)}</span></div>
      <div class="gives">${[25, 50, 100].map(a => `<button class="act" data-act="give" data-id="${c.id}" data-amt="${a}">Give $${a}</button>`).join('')}</div></div>`;
  }).join('')}</div>`;
}

const views = { directory: renderDirectory, mentors: renderMentors, events: renderEvents, giving: renderGiving };
function show(t) {
  tab = t;
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  views[t]();
  renderSummary();
}

$$('.tab').forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));

panel.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const id = +b.dataset.id, act = b.dataset.act;
  if (act === 'connect') { const a = ALUMNI.find(x => x.id === id); toast(toggle(state.connected, id) ? `Connection request sent to ${a.n}` : `Removed ${a.n} from connections`); }
  if (act === 'mentor') { const a = ALUMNI.find(x => x.id === id); toast(toggle(state.requested, id) ? `Mentorship request sent to ${a.n}` : 'Mentorship request cancelled'); }
  if (act === 'rsvp') toast(toggle(state.rsvp, id) ? "You're on the guest list" : 'RSVP cancelled');
  if (act === 'give') { const amt = +b.dataset.amt; state.given[id] = (state.given[id] || 0) + amt; toast(`Thank you! ${money(amt)} donated`); }
  save();
  if (act === 'connect') { // keep search/filter state: update just the button
    const on = state.connected.includes(id);
    b.classList.toggle('done', on); b.textContent = on ? 'Connected' : 'Connect'; renderSummary();
  } else show(tab);
});

$('#reset').addEventListener('click', () => {
  state = { ...blank(), user: state.user, accounts: state.accounts };
  save(); show(tab); toast('Demo data reset');
});

/* ========= Modals ========= */
const openModal = id => { $('#' + id).classList.remove('hidden'); const f = $('#' + id + ' input'); f && f.focus(); };
const closeModal = id => $('#' + id).classList.add('hidden');
const closeAll = () => $$('.modal').forEach(m => m.classList.add('hidden'));

document.addEventListener('click', e => {
  const t = e.target;
  if (t.classList.contains('modal') || t.hasAttribute('data-close')) return closeAll();
  const sw = t.closest('[data-switch]');
  if (sw) { e.preventDefault(); closeAll(); openModal(sw.dataset.switch); return; }
  if (t.closest('.sign-in')) { e.preventDefault(); openModal('signin-modal'); return; }
  if (t.closest('.contact-link')) { e.preventDefault(); $('#nav').classList.remove('open'); openModal('contact-modal'); return; }
  const gt = t.closest('[data-goto]');
  if (gt) show(gt.dataset.goto);
  if (t.closest('.go-demo')) show('directory');
  const p = t.closest('.btn-primary');
  if (p && /Get Started|Start Free Trial/.test(p.textContent)) { e.preventDefault(); openModal('signup-modal'); }
  if (t.closest('#signout')) { e.preventDefault(); state.user = null; save(); renderAuth(); toast('Signed out'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

/* ========= Auth (demo only: stored in this browser, not secure) ========= */
function renderAuth() {
  $('#auth').innerHTML = state.user
    ? `<span class="user-chip">Hi, ${state.user.name.split(' ')[0]}</span><a href="#" id="signout" class="btn-outline">Sign out</a>`
    : `<a href="#" class="sign-in">Sign In</a><a href="#" class="btn-primary">Get Started</a>`;
}

$('#signup-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  state.accounts = state.accounts.filter(a => a.email !== d.email).concat(d);
  state.user = d; save(); renderAuth(); closeAll(); e.target.reset();
  toast(`Welcome to Conexus, ${d.name.split(' ')[0]}!`);
  location.hash = 'demo';
});

$('#signin-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const acc = state.accounts.find(a => a.email === d.email && a.password === d.password);
  if (!acc) { $('#signin-error').textContent = 'Email or password is incorrect. Check them or create an account.'; return; }
  $('#signin-error').textContent = '';
  state.user = acc; save(); renderAuth(); closeAll(); e.target.reset(); toast(`Welcome back, ${acc.name.split(' ')[0]}`);
});

$('#contact-form').addEventListener('submit', e => { e.preventDefault(); closeAll(); e.target.reset(); updateCount(); toast("Message sent. We'll reply within one business day."); });
$('#news-form').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast("You're subscribed. Check your inbox to confirm."); });

function updateCount() { $('#char-count').textContent = `${$('#msg').value.length}/500 characters`; }
$('#msg').addEventListener('input', updateCount);

/* ========= Nav + count-up stats ========= */
const toggleBtn = $('.menu-toggle');
toggleBtn.addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); toggleBtn.setAttribute('aria-expanded', o); });
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, big = end >= 1000, t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1200), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = (big ? Math.round(v / 1000) + 'K' : v) + el.dataset.suffix;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => io.observe(el));
}

/* ========= Init ========= */
renderAuth();
show('directory');
