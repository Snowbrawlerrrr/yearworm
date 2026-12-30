import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../game.js';
import { DECK, parseDeck, spotifyUrl, trackLink } from '../deck.js';

const s = (year) => ({ title: `T${year}`, artist: 'A', year });
const table = (n = 3, extra = {}) => {
  const g = G.newGame({ names: ['A', 'B', 'C', 'D'].slice(0, n), songs: Array.from({ length: 30 }, (_, i) => s(1970 + i)), ...extra });
  g.players[0].worm = [s(1980), s(1990)];
  g.song = s(1985);
  return g;
};

test('gaps accept the right years, including ties', () => {
  const w = [s(1980), s(1990)];
  assert.deepEqual([0, 1, 2].map((i) => G.fits(w, i, 1985)), [false, true, false]);
  assert.deepEqual([0, 1, 2].map((i) => G.fits(w, i, 1980)), [true, true, false]);
  assert.deepEqual([0, 1, 2].map((i) => G.fits(w, i, 1999)), [false, false, true]);
});

test('a correct placement keeps the song', () => {
  const g = table(); G.hideSong(g); G.lock(g, 1); G.reveal(g);
  assert.equal(g.result.winner, 0);
  assert.deepEqual(g.players[0].worm.map((x) => x.year), [1980, 1985, 1990]);
});

test('a rival with the right gap takes the song and pays a spark', () => {
  const g = table(3); G.hideSong(g); G.lock(g, 0);
  assert.deepEqual(G.rivals(g), [2]); // player 1 is the DJ
  assert.equal(G.bet(g, 1, 1), false);
  assert.equal(G.bet(g, 2, 0), false); // gap already taken
  assert.equal(G.bet(g, 2, 1), true);
  G.reveal(g);
  assert.equal(g.result.winner, 2);
  assert.equal(g.players[2].worm.length, 2);
  assert.equal(g.players[2].sparks, 1);
});

test('a bet is lost when the active player was right, even on a tie', () => {
  const g = table(3); g.song = s(1980); G.hideSong(g); G.lock(g, 0); G.bet(g, 2, 1); G.reveal(g);
  assert.equal(g.result.winner, 0);
});

test('two players with a rotating DJ skip betting; a separate DJ allows it', () => {
  const a = table(2); G.hideSong(a); G.lock(a, 1); assert.equal(a.phase, 'ready');
  const b = table(2, { dj: 'separate' }); G.hideSong(b); G.lock(b, 1); assert.equal(b.phase, 'bets');
});

test('sparks pay for hints and skips, and never go below zero', () => {
  const g = table(); G.hideSong(g); G.hint(g); G.hint(g);
  assert.equal(g.players[0].sparks, 1);
  G.skip(g); assert.equal(g.phase, 'dj');
  G.hideSong(g); G.skip(g); assert.equal(g.phase, 'place'); assert.equal(g.players[0].sparks, 0);
});

test('naming the song toggles one spark, up to the limit', () => {
  const g = table(); G.toggleNamed(g); assert.equal(g.players[0].sparks, 3);
  G.toggleNamed(g); assert.equal(g.players[0].sparks, 2);
  g.players[0].sparks = G.MAX_SPARKS; G.toggleNamed(g); assert.equal(g.named, false);
});

test('the game ends at the target or when songs run out', () => {
  const g = table(3, { target: 3 }); G.hideSong(g); G.lock(g, 1); G.reveal(g); G.next(g);
  assert.equal(g.phase, 'over'); assert.equal(G.leaders(g)[0].name, 'A');
  const h = table(); h.pile = []; G.next(h); assert.equal(h.phase, 'over');
});

test('decks: parsing, bad lines and links', () => {
  const id = 'a1'.repeat(11);
  const { songs, errors } = parseDeck(`One|X|1999|https://open.spotify.com/intl-de/track/${id}?si=z\nTwo|Y|99\nThree|Z|2001|https://evil.test/track/${id}\nFour|Q|3000`, 2026);
  assert.equal(songs.length, 1); assert.equal(errors.length, 3);
  assert.equal(spotifyUrl(songs[0]), `https://open.spotify.com/track/${id}`);
  assert.equal(trackLink('javascript:alert(1)'), null);
  assert.ok(DECK.length > 150);
  assert.ok(spotifyUrl(DECK[0]).startsWith('https://open.spotify.com/search/'));
});
