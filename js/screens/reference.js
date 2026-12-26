import { book, CHORD_SECTIONS, SCALE_SECTIONS, MAJOR_KEYS, MINOR_KEYS, scaleById } from '../data.js';
import { shapesFor, pretty, parseChord, fretKey, moveScale, chordNotes } from '../music.js';
import { fretboard, naturalMap, pentatonicMap, chordBox, TabView, pickMark, esc } from '../draw.js';
import { titleBand, heading, chordCard, scaleCard, segment, reviewBox, refLink, chordLink } from '../ui.js';

const nav = (here) => `<nav class="subnav" aria-label="Reference sections">${[['reference', 'Chords'], ['scales', 'Scales'], ['fretboard', 'Fretboard'], ['how-to-read', 'How to read this']].map(([r, t]) => refLink(r, t, r === here ? 'here' : '')).join('')}</nav>`;
const normal = (s) => s.toLowerCase().replace(/♭/g, 'b').replace(/♯/g, '#').replace(/\s*flat/g, 'b').replace(/\s*sharp/g, '#').replace(/major\s*(7|seventh)/g, 'maj7').replace(/minor\s*(7|seventh)/g, 'm7').replace(/minor/g, 'm').replace(/seventh/g, '7').replace(/major/g, '').replace(/diminished/g, 'dim').replace(/\s+/g, '');
let lastSearch = '';

const NOTES = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B'];
const rootTable = () => `${heading('Where the root falls')}<div class="scrollx"><table class="keys roots"><thead><tr><th>Fret</th>${Array.from({ length: 12 }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${[[6, 4], [5, 9]].map(([s, o]) => `<tr><th>String ${s}</th>${Array.from({ length: 12 }, (_, i) => `<td>${pretty(NOTES[(o + i + 1) % 12]).replace('/', '/<wbr>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function chordSection(sec) {
  const all = book.chords.filter((c) => c.page === sec.page);
  return sec.groups.map((g) => `${heading(g.title, g.note)}<div class="chordgrid">${all.slice(g.from, g.to).map((c) => chordCard(c.name, c, { status: true })).join('')}</div>${g.bullets ? `<ul class="dots gap">${g.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}${g.rootTable ? rootTable() : ''}${g.text ? `${heading(g.text[0])}<p>${g.text[1]}</p>` : ''}`).join('');
}
function searchResults(text) {
  const q = normal(text), names = [...new Set([...book.chords.map((c) => c.name), ...[...MAJOR_KEYS.rows, ...MINOR_KEYS.rows].flat()])];
  let hits = names.filter((n) => normal(n).startsWith(q));
  if (!hits.length) hits = names.filter((n) => normal(n).includes(q));
  hits.sort((a, b) => (normal(b) === q) - (normal(a) === q));
  if (!hits.length) return `<p class="gap">No chord called "${esc(text)}" here. Try a letter such as A, or a name such as Bm7.</p>`;
  return `<div class="chordgrid gap">${hits.flatMap((n) => { const s = shapesFor(n, book.chords); return (s.book.length ? s.book : s.moved.slice(0, 1)).map((x) => chordCard(n, x, { status: true })); }).join('')}</div>`;
}
export function chordsScreen(section = null) {
  const sec = CHORD_SECTIONS.find((s) => s.id === section);
  if (section && !sec) return null;
  const all = () => (sec ? [sec] : CHORD_SECTIONS).map((s) => (sec ? '' : `<h2 class="big-h">${s.title}</h2><p class="soft">${s.sub}</p>`) + chordSection(s)).join('');
  return {
    title: sec ? sec.title : 'Reference', html: titleBand(sec ? sec.title : 'Chord Chart', sec ? sec.sub : 'Tap a box to hear it. Tap a name to see every shape', 'CHORDS') + `<div class="page">${nav('reference')}
      ${sec ? '' : `<label class="search">Find a chord<input type="search" placeholder="Try Am, Bb or F#m7" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(lastSearch)}"></label>`}
      <nav class="chips" aria-label="Chord sections">${refLink('reference', 'All', sec ? '' : 'here')}${CHORD_SECTIONS.map((s) => refLink('chords/' + s.id, s.title, s === sec ? 'here' : '')).join('')}</nav>
      <div class="results">${!sec && lastSearch.trim() ? searchResults(lastSearch) : all()}</div></div>`,
    mount(el) {
      const input = el.querySelector('.search input');
      if (input) input.oninput = () => { lastSearch = input.value; el.querySelector('.results').innerHTML = lastSearch.trim() ? searchResults(lastSearch) : all(); };
    },
  };
}
export function chordScreen(name, params) {
  const p = parseChord(name);
  if (!p) return null;
  const { book: printed, moved } = shapesFor(name, book.chords);
  if (!printed.length && !moved.length) return null;
  const use = params.get('use');
  const here = use && [...printed, ...moved].find((s) => fretKey(s.frets) === use.split('.').slice(0, 6).join('.'));
  const rest = moved.filter((s) => s !== here);
  const origin = (s) => { const from = s.moved.from, up = s.moved.up; return s.note && s.note.includes('5th') ? s.note : `${pretty(from)} shape, ${up < 0 ? 'down' : 'up'} ${Math.abs(up)} ${Math.abs(up) === 1 ? 'fret' : 'frets'}`; };
  const notes = [...new Set(chordNotes(name, (printed[0] || moved[0]).frets).filter(Boolean).map((n) => pretty(n.name)))].join(' ');
  const cards = (list, cap) => `<div class="chordgrid wide">${list.map((s) => chordCard(name, s, { caption: cap ? cap(s) : '' })).join('')}</div>`;
  return { title: pretty(name), html: titleBand(esc(pretty(name)), `Notes: ${notes}`, 'CHORDS') + `<div class="page">${reviewBox('ch:' + name)}${segment('ch:' + name)}
    ${here && here.moved ? `${heading('Used in this exercise')}${cards([here], origin)}` : ''}
    ${printed.length ? `${heading(printed.length > 1 ? 'All the shapes in the book' : 'The shape in the book')}${cards(printed)}` : ''}
    ${rest.length ? `${heading(printed.length ? 'Movable shapes, slid to this root' : 'Shapes for this chord')}${printed.length ? '' : '<p class="soft">This chord is in the key tables but has no box of its own in the book, so these are worked out from the barre and triad shapes.</p>'}${cards(rest, origin)}` : ''}
    <p class="gap">${refLink('chords/barre', 'Barre Chords and Triads')} shows how shapes slide.</p></div>` };
}

export function scalesScreen(section = null) {
  const sec = SCALE_SECTIONS.find((s) => s.id === section);
  if (section && !sec) return null;
  const one = (s) => `<div class="scalegrid">${book.scales.filter((x) => x.page === s.page).map((x) => scaleCard(x)).join('')}</div><p class="soft gap">${pretty(s.foot || '')}</p>
    ${s.joined ? `${heading('Boxes joined up', 'A minor pentatonic, open position to fret 12')}<div class="scrollx">${fretboard({ positions: pentatonicMap(), firstFret: 0, lastFret: 12, wide: true, title: 'A minor pentatonic' })}</div>${heading(s.text[0])}<p>${s.text[1]}</p>` : ''}`;
  return { title: sec ? sec.title : 'Scales', html: titleBand(sec ? sec.title : 'Scales', sec ? sec.sub : 'Tap a scale to hear it up and back down. Tap one note to hear just that note', 'SCALES') + `<div class="page">${nav('scales')}
    <nav class="chips" aria-label="Scale sections">${refLink('scales', 'All', sec ? '' : 'here')}${SCALE_SECTIONS.map((s) => refLink('scales/' + s.id, s.title, s === sec ? 'here' : '')).join('')}</nav>
    ${(sec ? [sec] : SCALE_SECTIONS).map((s) => (sec ? '' : `<h2 class="big-h">${s.title}</h2><p class="soft">${s.sub}</p>`) + one(s)).join('')}</div>` };
}
export function scaleScreen(id, params) {
  const scale = scaleById(id);
  if (!scale) return null;
  const up = Math.max(0, Math.min(12, parseInt(params.get('up'), 10) || 0)), sec = SCALE_SECTIONS.find((s) => s.page === scale.page);
  const title = up ? `${pretty(moveScale(scale, up).root)}: ${scale.title}` : scale.title;
  return { title: scale.title, html: titleBand(esc(title), up ? `The same pattern, moved up ${up} frets` : esc(sec.title), 'SCALES') + `<div class="page">${reviewBox('sc:' + id)}${segment('sc:' + id)}<div class="gap onescale">${scaleCard(scale, scale.movable ? up : 0, true)}</div>
    <p class="soft">Tap the picture to hear it up and back down. Tap one note to hear just that note.</p><p class="gap">See the rest of ${refLink('scales/' + sec.id, sec.title)}.</p></div>` };
}
export const fretboardScreen = () => ({ title: 'Fretboard', html: titleBand('Every Note to the 12th Fret', 'Natural notes, with C in blue. Tap any note to hear it', 'BASICS') + `<div class="page">${nav('fretboard')}<div class="scrollx">${fretboard({ positions: naturalMap(), firstFret: 0, lastFret: 12, wide: true, title: 'Every natural note' })}</div>
  <p class="soft gap">A sharp is one fret above a letter and a flat is one fret below. There is no gap between E and F, or between B and C.</p></div>` });

export function howToScreen() {
  const d7 = book.chords.find((c) => c.name === 'D7'), demo = { bars: [{ ...book.exercises.find((e) => e.number === 16).bars[0] }], barsPerLine: 1 };
  return { title: 'How to read this', html: titleBand('How to Read This', 'Diagrams, tab and right-hand letters', 'BASICS') + `<div class="page">${nav('how-to-read')}
    ${heading('Chord boxes')}<div class="how"><div class="how-pic">${chordLink('D7', 'cc-name')}${chordBox('D7', d7)}</div><ul class="dots"><li>Vertical lines are strings, low E on the left. The thick bar is the nut.</li><li>Numbers in the dots are left-hand fingers: 1 index, 2 middle, 3 ring, 4 pinky, T thumb.</li><li>X means do not play the string. O means play it open.</li><li>Blue dots and blue letters are the root. The letters below are the notes you hear.</li><li>A long bar means one finger holds several strings. "5fr" means the box starts at fret 5.</li></ul></div>
    ${heading('Tab and the picking hand')}<div class="how"><div class="how-tab"></div><ul class="dots"><li>Six lines are the strings, low E at the bottom. Numbers are frets.</li><li>p thumb, i index, m middle, a ring. The thumb covers strings 6, 5 and 4 while i, m and a take 3, 2 and 1.</li><li>Under pick exercises, d is a downstroke and u an upstroke. Numbers under the tab are left-hand fingers.</li><li>Above the tab: h hammer-on, p pull-off, s slide.</li></ul></div>
    ${heading('Picks')}<ul class="picks"><li>${pickMark('pick')} A yellow pick beside an exercise means a flatpick is ideal.</li><li>${pickMark('pickOrFingers')} A white pick means pick or fingers.</li><li>No pick means fingers.</li></ul></div>`,
  mount(el) { const box = el.querySelector('.how-tab'); const v = new TabView(box, demo, { linkFor: (c) => '#/chord/' + encodeURIComponent(c) }); return { destroy: () => v.destroy() }; } };
}
