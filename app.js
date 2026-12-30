import * as G from './game.js';
import { DECK, parseDeck, spotifyUrl } from './deck.js';
import qrcode from './vendor/qrcode.mjs';

const app = document.getElementById('app');
const KEY = 'yearworm-1';
const DECADES = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];

// The browser may drop this tab while Spotify is open, so every step is saved.
const store = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  save() { try { localStorage.setItem(KEY, JSON.stringify({ g, setup })); } catch { /* private mode: play on without saving */ } },
};
const saved = store.load();
let g = saved.g || null;
let setup = {
  names: ['', ''], target: 8, dj: 'rotate', handoff: matchMedia('(pointer: coarse)').matches ? 'device' : 'scan',
  decades: DECADES, source: 'house', custom: '', ...saved.setup,
};
let pick = null;   // gap chosen but not locked in
let bettor = null; // rival choosing a spot
let error = '';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const decade = (y) => Math.floor(y / 10) * 10;
const color = (y) => `--c:var(--d${Math.min(2020, Math.max(1950, decade(y)))})`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const HEAD = `<li class="seg head" aria-hidden="true"><svg viewBox="0 0 40 40" width="46"><circle cx="11" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><path d="M10 24q10 10 20 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></li>`;

function worm(list, { gaps = false, taken = {}, fresh = null } = {}) {
  const gap = (i) => {
    if (!gaps) return '';
    if (taken[i]) return `<li><button class="gap taken" disabled>${esc(taken[i])}</button></li>`;
    if (pick === i) return `<li class="seg new"><b>?</b><i>Goes here</i></li>`;
    const where = i === 0 ? `Before ${list[0].year}` : i === list.length ? `After ${list[i - 1].year}` : `Between ${list[i - 1].year} and ${list[i].year}`;
    return `<li><button class="gap" data-act="gap" data-i="${i}" aria-label="${where}">+</button></li>`;
  };
  return `<ol class="worm">${list.map((s, i) => `${gap(i)}<li class="seg${s === fresh ? ' fresh' : ''}" style="${color(s.year)}"><b>${s.year}</b><i>${esc(s.title)}</i><em>${esc(s.artist)}</em></li>`).join('')}${gap(list.length)}${HEAD}</ol>`;
}

const scores = () => `<ul class="scores" aria-label="Scores">${g.players.map((p, i) =>
  `<li class="${i === g.turn ? 'now' : ''}"><span>${esc(p.name)}</span><span>${p.worm.length} of ${g.target} songs</span><span>${plural(p.sparks, 'spark')}</span></li>`).join('')}</ul>`;

const choice = (name, value, label, on, type = 'radio', style = '') =>
  `<label class="choice"><input type="${type}" name="${name}" value="${value}"${on ? ' checked' : ''}><span style="${style}">${label}</span></label>`;

const views = {
  setup: () => `<div class="setup">
    <div class="intro stack">
      <h1 tabindex="-1">Hear a song. Guess when. Grow your worm.</h1>
      <p class="lede">A party game for two or more people around one screen. Songs play in your own Spotify app.</p>
      ${worm([DECK.find((s) => s.year === 1975), DECK.find((s) => s.year === 1999), DECK.find((s) => s.year === 2013)])}
    </div>
    <form class="table" id="setup">
      <fieldset><legend>Players</legend>
        ${setup.names.map((n, i) => `<div class="player"><input type="text" name="name" maxlength="20" autocomplete="off" aria-label="Player ${i + 1}" placeholder="Player ${i + 1}" value="${esc(n)}">${setup.names.length > 2 ? `<button type="button" data-act="remove" data-i="${i}" aria-label="Remove player ${i + 1}">Remove</button>` : ''}</div>`).join('')}
        ${setup.names.length < 10 ? '<button type="button" data-act="add">Add player</button>' : ''}
      </fieldset>
      <fieldset><legend>How the DJ opens songs</legend><div class="choices">
        ${choice('handoff', 'device', 'Spotify on this device', setup.handoff === 'device')}
        ${choice('handoff', 'scan', "Scan with the DJ's phone", setup.handoff === 'scan')}</div></fieldset>
      <fieldset><legend>Who is the DJ?</legend><div class="choices">
        ${choice('dj', 'rotate', 'Players take turns', setup.dj === 'rotate')}
        ${choice('dj', 'separate', 'Someone not playing', setup.dj === 'separate')}</div></fieldset>
      <fieldset><legend>Songs needed to win</legend><div class="choices">
        ${[5, 8, 10].map((n) => choice('target', n, n, setup.target === n)).join('')}</div></fieldset>
      <fieldset><legend>Songs</legend><div class="choices">
        ${choice('source', 'house', `Yearworm mix (${DECK.length})`, setup.source === 'house')}
        ${choice('source', 'custom', 'My own list', setup.source === 'custom')}</div></fieldset>
      ${setup.source === 'house'
        ? `<fieldset><legend>Decades</legend><div class="choices">${DECADES.map((d) => choice('decades', d, `${d}s`, setup.decades.includes(d), 'checkbox', `${color(d)};--t:var(--ink)`)).join('')}</div></fieldset>`
        : `<div><label class="label" for="custom">One song per line</label>
          <textarea id="custom" name="custom" spellcheck="false" aria-describedby="fmt" placeholder="Title | Artist | Year | Spotify link">${esc(setup.custom)}</textarea>
          <p class="note" id="fmt">Write title, artist and year with | between them. Add a Spotify track link at the end to open that exact recording.</p></div>`}
      <p class="error" role="alert">${esc(error)}</p>
      <div><button class="main">Start game</button></div>
    </form></div>`,

  dj: () => {
    const p = g.players[g.turn], url = spotifyUrl(g.song);
    const dj = G.djIndex(g) < 0 ? 'the DJ' : g.players[G.djIndex(g)].name;
    const how = g.song.link ? 'Press play' : 'Play the top result';
    const scan = g.handoff === 'scan';
    let code = '';
    if (scan) { const q = qrcode(0, 'M'); q.addData(url); q.make(); code = `<div class="qr" role="img" aria-label="QR code that opens the song in Spotify">${q.createSvgTag({ cellSize: 6, margin: 6, scalable: true })}</div>`; }
    return `<div class="dj ${scan ? 'scan' : ''}"><div class="stack">
      <h1 tabindex="-1">${scan ? `${esc(dj)}, scan this for ${esc(p.name)}` : `Pass this to ${esc(dj)}`}</h1>
      <p class="lede">${scan ? `Scan the code with your phone. ${how} in Spotify and keep your screen to yourself.` : `Everyone else, look away. ${how} in Spotify, come back here, then hand the screen to ${esc(p.name)}.`}</p>
      <div class="row">${scan ? '' : `<a class="btn main" href="${esc(url)}" target="_blank" rel="noopener">Open in Spotify</a>`}
        <button class="${scan ? 'main' : ''}" data-act="playing">The song is playing</button></div>
      <details><summary>Trouble with this song?</summary><div class="stack">
        <p class="note">DJ only: it is <strong>${esc(g.song.title)}</strong> by <strong>${esc(g.song.artist)}</strong>.</p>
        <div class="row"><button data-act="swap">Swap it for free</button><button data-act="handoff">${scan ? 'Open on this device instead' : 'Scan with a phone instead'}</button></div></div></details>
      </div>${code}</div>${scores()}`;
  },

  place: () => {
    const p = g.players[g.turn], broke = p.sparks < 1;
    return `<div class="stack"><h1 tabindex="-1">${esc(p.name)}, where does it go?</h1>
      <p class="lede">${g.hint ? `It came out in the <strong>${decade(g.song.year)}s</strong>.` : 'Tap a gap in your worm. Say the title and artist out loud for a bonus spark.'}</p>
      ${worm(p.worm, { gaps: true })}
      <div class="row"><button class="main" data-act="lock"${pick === null ? ' disabled' : ''}>Lock it in</button>
      <button data-act="hint"${broke || g.hint ? ' disabled' : ''}>Show decade: 1 spark</button>
      <button data-act="skip"${broke ? ' disabled' : ''}>Skip song: 1 spark</button></div></div>${scores()}`;
  },

  bets: () => {
    const p = g.players[g.turn], who = G.rivals(g);
    if (!who.includes(bettor)) bettor = null;
    const taken = { [g.gap]: p.name };
    g.bets.forEach((b) => { taken[b.gap] = g.players[b.player].name; });
    return `<div class="stack"><h1 tabindex="-1">Think ${esc(p.name)} is wrong?</h1>
      <p class="lede">${bettor === null ? (who.length ? 'Tap your name to bet one spark on a different spot.' : 'All bets are in.') : `${esc(g.players[bettor].name)}, tap the gap where the song belongs.`}</p>
      ${who.length ? `<div class="row" role="group" aria-label="Place a bet">${who.map((i) => `<button data-act="bettor" data-i="${i}" aria-pressed="${i === bettor}" class="${i === bettor ? 'main' : ''}">${esc(g.players[i].name)}</button>`).join('')}</div>` : ''}
      ${worm(p.worm, { gaps: true, taken })}
      <button class="main" data-act="reveal">Reveal the song</button></div>${scores()}`;
  },

  ready: () => {
    const p = g.players[g.turn];
    return `<div class="stack"><h1 tabindex="-1">Locked in</h1><p class="lede">Last chance to name the title and artist.</p>
      ${worm(p.worm, { gaps: true, taken: { [g.gap]: p.name } }).replaceAll('data-act="gap"', 'disabled')}
      <button class="main" data-act="reveal">Reveal the song</button></div>${scores()}`;
  },

  reveal: () => {
    const p = g.players[g.turn], { right, winner } = g.result;
    const owner = g.players[winner === null ? g.turn : winner];
    const text = right ? `${p.name} got it` : winner === null ? 'Nobody gets this one' : `${owner.name} takes it from ${p.name}`;
    const full = !g.named && p.sparks >= G.MAX_SPARKS;
    return `<div class="stack"><h1 tabindex="-1">${esc(text)}</h1>
      <div class="answer"><span class="year">${g.song.year}</span><p><strong>${esc(g.song.title)}</strong><br>${esc(g.song.artist)}</p></div>
      ${worm(owner.worm, { fresh: owner.worm.find((s) => s.title === g.song.title && s.artist === g.song.artist) })}
      <div class="row"><button class="main" data-act="next">${g.players.some((x) => x.worm.length >= g.target) ? 'See the result' : 'Next turn'}</button>
      <button data-act="named" aria-pressed="${g.named}"${full ? ' disabled' : ''}>${full ? `${esc(p.name)} has the most sparks allowed` : g.named ? 'Take the bonus spark back' : `${esc(p.name)} named it: add a spark`}</button></div></div>${scores()}`;
  },

  over: () => {
    const top = G.leaders(g), names = top.map((p) => p.name);
    const title = names.length === 1 ? `${names[0]} wins` : `${names.slice(0, -1).join(', ')} and ${names.at(-1)} tie`;
    return `<div class="stack"><h1 tabindex="-1">${esc(title)}</h1>
      <p class="lede">${top[0].worm.length >= g.target ? `${plural(top[0].worm.length, 'song')} in order.` : 'The deck ran out, so the longest worm wins.'}</p>
      ${top.map((p) => worm(p.worm)).join('')}
      <button class="main" data-act="again">Play again</button></div>${scores()}`;
  },
};

function render(focus = true) {
  app.innerHTML = views[g ? g.phase : 'setup']();
  document.getElementById('quit').hidden = !g;
  store.save();
  if (focus) { app.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); }
}

function readSetup() {
  const form = document.getElementById('setup');
  if (!form) return;
  const d = new FormData(form);
  setup = {
    ...setup, names: d.getAll('name'), handoff: d.get('handoff'), dj: d.get('dj'), target: Number(d.get('target')), source: d.get('source'),
    ...(form.elements.custom ? { custom: d.get('custom') } : { decades: d.getAll('decades').map(Number) }),
  };
}

function start() {
  readSetup();
  error = '';
  let songs;
  if (setup.source === 'custom') {
    const deck = parseDeck(setup.custom);
    songs = deck.songs;
    if (deck.errors.length) error = deck.errors.slice(0, 5).join('\n');
  } else songs = DECK.filter((s) => setup.decades.includes(decade(s.year)));
  const names = setup.names.map((n, i) => n.trim() || `Player ${i + 1}`);
  if (!error && new Set(names.map((n) => n.toLowerCase())).size < names.length) error = 'Two players have the same name. Change one of them.';
  const need = names.length * 4;
  if (!error && songs.length < need) error = `Pick more songs: ${names.length} players need at least ${need}, and there are ${songs.length}.`;
  if (error) { render(false); return; }
  g = G.newGame({ ...setup, names, songs });
  render();
}

const acts = {
  add() { readSetup(); setup.names.push(''); render(false); [...app.querySelectorAll('[name=name]')].at(-1).focus(); },
  remove(i) { readSetup(); setup.names.splice(i, 1); render(false); app.querySelector('[data-act=add]').focus(); },
  playing() { G.hideSong(g); pick = null; render(); },
  swap() { G.swap(g); render(); },
  handoff() { g.handoff = g.handoff === 'scan' ? 'device' : 'scan'; render(); },
  gap(i) {
    if (g.phase === 'place') { pick = i; render(false); app.querySelector('[data-act=lock]').focus({ preventScroll: true }); }
    else if (g.phase === 'bets' && bettor !== null && G.bet(g, bettor, i)) { bettor = null; render(false); app.querySelector('h1').focus({ preventScroll: true }); }
  },
  lock() { if (pick === null) return; G.lock(g, pick); pick = bettor = null; render(); },
  hint() { G.hint(g); render(false); },
  skip() { G.skip(g); pick = null; render(); },
  bettor(i) { bettor = bettor === i ? null : i; render(false); app.querySelector(`[data-act=bettor][data-i="${i}"]`).focus(); },
  reveal() { G.reveal(g); render(); },
  named() { G.toggleNamed(g); render(false); app.querySelector('[data-act=named]').focus(); },
  next() { G.next(g); render(); },
  again() { g = null; render(); },
  rules() { document.getElementById('rules').showModal(); },
  quit() { const d = document.getElementById('leave'); d.returnValue = ''; d.showModal(); },
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (b && !b.disabled) acts[b.dataset.act](Number(b.dataset.i));
});
document.addEventListener('submit', (e) => { if (e.target.id === 'setup') { e.preventDefault(); start(); } });
document.addEventListener('change', (e) => {
  if (e.target.form?.id !== 'setup') return;
  readSetup();
  if (e.target.name === 'source') { error = ''; render(false); app.querySelector(`[name=source][value=${setup.source}]`).focus(); } else store.save();
});
document.getElementById('leave').addEventListener('close', (e) => { if (e.target.returnValue === 'yes') { g = null; render(); } });

try { render(false); } catch { g = null; render(false); }
