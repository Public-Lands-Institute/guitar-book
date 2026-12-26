import { STYLE_PROGRESSIONS } from '../styles.js';
import { book, playable, MAJOR_KEYS, MINOR_KEYS, ONE_FOUR_FIVE } from '../data.js';
import { strumSong, strumTab, shapesFor, numeral, pretty } from '../music.js';
import { strumRow, TabView, esc } from '../draw.js';
import { store } from '../store.js';
import { Player } from '../player.js';
import { titleBand, heading, chordLink, chordCard, refLink, route, href } from '../ui.js';

// Third, sixth and seventh are named without a flat, as in the book's minor keys.
const roman = (c, key) => numeral(c, key).replace(/^b(?=III)/, '').replace(/^b/, '♭');
const tonic = (p, chord) => ['I', 'i'].includes(numeral(chord, p.key));
const grid = (p) => `<div class="chart">${p.bars.map((c) => `<span class="${tonic(p, c) ? 'home' : ''}">${pretty(c)}<sup>${roman(c, p.key)}</sup></span>`).join('')}</div>`;

export function keyTables() {
  const table = (t) => `<div class="scrollx"><table class="keys"><thead><tr><th>Key</th>${t.head.map((h, i) => `<th class="${t.main.includes(i) ? 'main' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr><th>${pretty(r[0])}</th>${r.map((c, i) => `<td>${chordLink(c, t.main.includes(i) ? 'k main' : 'k')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `${heading('Major keys', 'Bold columns are the main chords')}${table(MAJOR_KEYS)}${heading('Minor keys', 'V is major here, from the harmonic minor')}${table(MINOR_KEYS)}
    ${heading('I, IV and V in the common keys')}<div class="scrollx"><table class="keys one"><tbody>${Object.entries(ONE_FOUR_FIVE).map(([n, cs]) => `<tr><th>${n}</th>${cs.map((c) => `<td>${chordLink(c, 'k main')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p>For blues, make all three sevenths: ${chordLink('E7')}, ${chordLink('A7')} and ${chordLink('B7')}. For bluegrass, keep I and IV plain and add the seventh only to V when you want more pull back home.</p>
    <p class="gap">With a capo, G shapes at fret 2 sound in A and at fret 4 sound in B, so the open-string runs in the <a href="#/exercise/31">bluegrass exercises</a> still work.</p>`;
}
export function progressionsScreen() {
  const cards = book.strumming.map((s) => `<a class="strumcard" href="#/progression/${s.id}"><b>${esc(s.name)}</b><span class="sr-t"><span>${s.numerals.join(' ')}</span><small>${esc(s.feel)}</small></span><span class="sr-ch">${s.chords.map(pretty).join(' &nbsp; ')}</span>${strumRow(s)}</a>`).join('');
  const charts = (f, from = book.progressions) => `<div class="charts">${from.filter(f).map((p) => `<a class="chartcard" href="#/progression/${p.id}"><h3>${esc(p.title)}</h3>${p.note ? `<small>${esc(p.note)}</small>` : ''}${grid(p)}</a>`).join('')}</div>`;
  const blues = (p) => p.title.toLowerCase().includes('blues');
  return { title: 'Progressions', html: titleBand('Progressions', 'Which chords belong together, with strumming patterns to play them', 'CHORDS') + `<div class="page">
    ${heading('Progressions with strumming')}<div class="strums">${cards}</div><p class="soft gap">One bar per chord. Down and up arrows are strums, and blue ones are louder. B is the bass note alone, and it alternates between two strings. Open a progression to see which ones. X is a muted slap.</p>
    ${heading('Blues', 'One box is one bar of four beats. Loop each one')}${charts(blues)}${heading('Bluegrass')}${charts((p) => !blues(p))}${['Flamenco', 'Classical'].map((s) => `${heading(s)}${charts((p) => p.style === s, STYLE_PROGRESSIONS)}`).join('')}${keyTables()}</div>` };
}
export const keysScreen = () => ({ title: 'Chords by Key', html: titleBand('Chords by Key', `Which chords belong together. Tap any chord to see its shape`, 'CHORDS') + `<div class="page">${keyTables()}</div>` });

export function progressionScreen(id) {
  const p = playable(id);
  if (!p) return null;
  const names = [...new Set(p.chart)], num = (c, i) => (p.numerals ? p.numerals[i] : roman(c, p.key));
  const items = store.settings.songTempo || {}, bassy = p.pattern.strokes.includes('B'), picked = p.pattern.strokes.includes('p');
  return {
    title: p.title, tag: 'Progressions',
    html: `<div class="page"><div class="ex-head"><div><h1>${esc(p.title)}</h1><p class="ex-meta"><b>${esc(p.pattern.feel)}</b><span>${esc(p.note || '')}</span></p></div></div>
      <div class="shapes">${names.map((c) => chordCard(c, shapesFor(c, book.chords).book[0], { small: true, caption: ' ' })).join('')}</div>
      <div class="pattern">${strumRow(p.pattern)}</div>
      ${picked ? `${heading('The picking, written out', 'One bar for each chord')}<p class="soft">Hold the chord and let every note ring. Thumb on the lowest note, then i, m and a on strings 3, 2 and 1.</p><div class="tabwrap"></div>${heading('The progression')}` : ''}${bassy ? `${heading('Bass and strum, written out', 'One bar for each chord')}<p class="soft">The bass alternates: the root first, then a second string. Strum just the top three strings in between.${names.some((c) => /^D/.test(c)) ? ' On D, the second bass note is open string 5, which the chord box marks as not played.' : ''}</p><div class="tabwrap"></div>${heading('The progression')}` : ''}${p.pattern.strokes.includes('X') ? '<p class="soft">X is a muted slap: let the strumming hand land flat on the strings.</p>' : ''}
      <div class="chart live">${p.chart.map((c, i) => `<div class="cell ${['I', 'i'].includes(num(c, i)) ? 'home' : ''}" data-act="bar" data-bar="${i}" role="button" tabindex="0" aria-label="Play from bar ${i + 1}, ${esc(pretty(c))}"><small class="c-n">${i + 1}</small>${chordLink(c)}<sup>${num(c, i)}</sup></div>`).join('')}</div>
      <p class="soft">Tap a box to start from that bar. Tap a chord name to see its shape. ${p.bars && !p.strokes && !p.style ? 'The strumming here is a simple pattern to get you going.' : ''}</p>
      <p>${refLink('keys', 'Chords by Key')} shows how to move this to another key.</p></div>`,
    mount(el, app) {
      const cells = [...el.querySelectorAll('.cell')], strokes = [...el.querySelectorAll('.pattern .sr')];
      const wrap = el.querySelector('.tabwrap');
      const tab = wrap && new TabView(wrap, strumTab(p.chart, p.pattern, book.chords), { big: store.settings.big, linkFor: (c) => href(route('chord', c)) });
      // The tab has one bar per chord, so a tap there starts from the first place that chord is used.
      if (wrap) wrap.onclick = (e) => { const t = e.target.closest('[data-act="bar"]'); if (t) { e.stopPropagation(); player.tapBar(p.chart.indexOf(names[Number(t.dataset.bar)])); } };
      // While it plays, the page follows the tab when there is one, and the chord boxes when there is not.
      const view = {
        lineOf: (b) => (tab ? tab.lineOf(names.indexOf(p.chart[b])) : cells[b]),
        mark(b, s, sound) { tab?.mark(names.indexOf(p.chart[b]), s, sound); const moved = this.bar !== b; this.bar = b; cells.forEach((c, i) => c.classList.toggle('cur', i === b)); if (sound || s === 0) strokes.forEach((g, i) => g.classList.toggle('on', i === s && sound)); return moved ? this.lineOf(b) : null; },
        clear() { tab?.clear(); this.bar = null; cells.forEach((c) => c.classList.remove('cur')); strokes.forEach((g) => g.classList.remove('on')); },
        setRange(r, pick = null) { cells.forEach((c, i) => { c.classList.toggle('sel', !!r && i >= r[0] && i <= r[1]); c.classList.toggle('picked', pick === i); }); },
      };
      const player = new Player(app.dock, { song: strumSong(p.chart, p.pattern, book.chords), view, id: 'pr:' + id, tempo: items[id] || p.tempo, scroller: el,
        onTempo: (bpm) => store.set({ songTempo: { ...store.settings.songTempo, [id]: bpm } }, true) });
      return { player, destroy: () => { tab?.destroy(); player.destroy(); } };
    },
  };
}
