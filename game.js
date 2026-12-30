// Rules only. No DOM in here, so every rule can be tested on its own.
export const MAX_SPARKS = 5;

export function shuffle(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Gap i sits before segment i. Equal years fit on either side. */
export function fits(worm, gap, year) {
  return (gap === 0 || worm[gap - 1].year <= year) && (gap === worm.length || worm[gap].year >= year);
}

export function insert(worm, song) {
  const at = worm.findIndex((s) => s.year > song.year);
  worm.splice(at < 0 ? worm.length : at, 0, song);
}

export function newGame({ names, songs, target = 8, dj = 'rotate', handoff = 'scan' }, rnd) {
  if (names.length < 2) throw new Error('Yearworm needs at least two players.');
  if (songs.length < names.length + 1) throw new Error('This deck is too small for that many players.');
  const pile = shuffle(songs, rnd);
  const players = names.map((name) => ({ name, sparks: 2, worm: [pile.pop()] }));
  const g = { players, pile, target, dj, handoff, turn: 0, round: 1 };
  draw(g);
  return g;
}

function draw(g) {
  g.song = g.pile.pop() || null;
  Object.assign(g, { gap: null, bets: [], hint: false, result: null, named: false });
  g.phase = g.song ? 'dj' : 'over';
}

export const djIndex = (g) => (g.dj === 'rotate' ? (g.turn + 1) % g.players.length : -1);
export const hideSong = (g) => { g.phase = 'place'; };

/** The DJ could not find or play the song: free replacement. */
export const swap = (g) => draw(g);

export function skip(g) {
  const p = g.players[g.turn];
  if (g.phase !== 'place' || p.sparks < 1) return;
  p.sparks--;
  draw(g);
}

export function hint(g) {
  const p = g.players[g.turn];
  if (g.phase !== 'place' || g.hint || p.sparks < 1) return;
  p.sparks--;
  g.hint = true;
}

export function lock(g, gap) {
  if (g.phase !== 'place') return;
  g.gap = gap;
  g.phase = rivals(g).length ? 'bets' : 'ready';
}

/** Who may still bet: not the active player, not the DJ (who knows the answer). */
export function rivals(g) {
  const dj = djIndex(g);
  return g.players
    .map((_, i) => i)
    .filter((i) => i !== g.turn && i !== dj && g.players[i].sparks > 0 && !g.bets.some((b) => b.player === i));
}

export function bet(g, player, gap) {
  const taken = gap === g.gap || g.bets.some((b) => b.gap === gap);
  if (g.phase !== 'bets' || taken || !rivals(g).includes(player)) return false;
  g.players[player].sparks--;
  g.bets.push({ player, gap });
  return true;
}

export function reveal(g) {
  const worm = g.players[g.turn].worm;
  const right = fits(worm, g.gap, g.song.year);
  const thief = right ? null : g.bets.find((b) => fits(worm, b.gap, g.song.year));
  const winner = right ? g.turn : thief ? thief.player : null;
  if (winner !== null) insert(g.players[winner].worm, g.song);
  g.result = { right, winner };
  g.phase = 'reveal';
}

/** The DJ awards a spark when the active player named title and artist. */
export function toggleNamed(g) {
  const p = g.players[g.turn];
  if (!g.named && p.sparks >= MAX_SPARKS) return;
  g.named = !g.named;
  p.sparks += g.named ? 1 : -1;
}

export function next(g) {
  if (g.players.some((p) => p.worm.length >= g.target)) { g.phase = 'over'; return; }
  g.turn = (g.turn + 1) % g.players.length;
  if (g.turn === 0) g.round++;
  draw(g);
}

export function leaders(g) {
  const best = Math.max(...g.players.map((p) => p.worm.length));
  return g.players.filter((p) => p.worm.length === best);
}
