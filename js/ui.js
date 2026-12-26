// Small building blocks shared by the screens.
import { chordBox, statusIcon, esc, fretboard, scaleTab, pickMark } from './draw.js';
import { pretty, fretKey, moveScale } from './music.js';
import { exercise, scaleById, pageLink } from './data.js';
import { store } from './store.js';
import { lickById } from './licks.js';
import { STUDIES } from './styles.js';
// Exercises written for the app are kept like licks, under the same kind of id.
export const pieceById = (id) => lickById(id) || STUDIES.find((s) => s.id === id);
import { statusOf, STATUS_NAMES, STATUSES, isDue, dayKey } from './review.js';
import { PLAY_ICON } from './player.js';

export const route = (kind, name, query = '') => `${kind}/${encodeURIComponent(name)}${query}`;
export const href = (r) => '#/' + r;
// Links to reference pages open in the slide-over panel unless you are already in Reference.
export const refLink = (r, html, cls = '') => `<a href="${href(r)}" data-ref="1" class="${cls}">${html}</a>`;
export const chordLink = (name, cls = 'chord') => refLink(route('chord', name), esc(pretty(name)), cls);

// Every item with a status has an id like ex:24, ch:F#m or sc:e-blues.
export function itemInfo(id) {
  const kind = id.slice(0, 2), key = id.slice(3);
  if (kind === 'ex') { const e = exercise(key); return e && { title: e.title, number: e.number, link: `<a href="#/exercise/${e.number}">${esc(e.title)}</a>` }; }
  if (kind === 'ch') return { title: pretty(key) + ' chord', link: refLink(route('chord', key), esc(pretty(key)) + ' chord') };
  if (kind === 'sc') { const s = scaleById(key); return s && { title: s.title, link: refLink(route('scale', key), esc(s.title)) }; }
  if (kind === 'li') { const l = pieceById(key); return l ? { title: l.title, link: `<a href="#/lick/${key}">${esc(l.title)}</a>` } : null; }
  if (kind === 'so') { const s = store.songs[key]; return s ? { title: s.title, link: `<a href="#/song/${key}">${esc(s.title)}</a>` } : null; }
  return null;
}
export const chipInner = (id) => { const st = statusOf(store.items[id]); return statusIcon(st); };
export const chip = (id) => `<button class="chip" data-act="cycle" data-st="${esc(id)}" aria-label="${chipLabel(id)}">${chipInner(id)}</button>`;
export const chipLabel = (id) => { const i = itemInfo(id); return esc(`${i ? i.title : id}: ${STATUS_NAMES[statusOf(store.items[id])]}. Tap to change.`); };
export const segInner = (id) => STATUSES.map((s) => `<button data-act="status" data-id="${esc(id)}" data-to="${s}" aria-pressed="${statusOf(store.items[id]) === s}">${statusIcon(s)}<span>${STATUS_NAMES[s]}</span></button>`).join('');
export const segment = (id) => `<div class="segment" role="group" aria-label="Progress" data-seg="${esc(id)}">${segInner(id)}</div>`;
export const answers = (id) => `<div class="answers"><button data-act="review" data-id="${esc(id)}" data-how="easy">Easy</button><button data-act="review" data-id="${esc(id)}" data-how="ok">OK</button><button data-act="review" data-id="${esc(id)}" data-how="rusty">Rusty</button></div>`;
export const reviewInner = (id) => (isDue(store.items[id], dayKey()) ? `<div class="panelbox due"><p><b>Time to review this one.</b> Play it, then answer: how did that go?</p>${answers(id)}</div>` : '');
export const reviewBox = (id) => `<div data-review="${esc(id)}">${reviewInner(id)}</div>`;

export const heading = (title, note = '') => `<h2 class="rule"><span>${esc(title)}</span>${note ? `<small>${esc(pretty(note))}</small>` : ''}</h2>`;
export const titleBand = (title, sub, tag, extra = '') => `<div class="band"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${tag ? `<span class="tag">${tag}</span>` : ''}${extra}</div>`;

export function chordCard(name, shape, { status = false, caption = '', small = false } = {}) {
  const cap = caption || (shape.moved ? '' : shape.note) || '';
  const query = shape.moved ? '?use=' + fretKey(shape.frets) + '.' + shape.fingers.join('') : '';
  return `<div class="chordcard${small ? ' small' : ''}">${refLink(route('chord', name, query), esc(pretty(name)), 'cc-name')}
    <button class="cc-box" data-act="strum" data-frets="${fretKey(shape.frets)}" aria-label="Hear ${esc(pretty(name))}">${chordBox(name, shape)}</button>
    ${cap ? `<span class="cc-cap">${esc(cap)}</span>` : ''}${status ? chip('ch:' + name) : ''}</div>`;
}
export function scaleCard(scale, up = 0, full = false) {
  const s = up ? moveScale(scale, up) : scale;
  const notes = (s.notes || []).map(pretty).join(' ');
  const sub = s.page === 11 ? `Shown in ${pretty(s.root)}: ${notes}` : s.page === 12 ? `Frets ${s.firstFret} to ${s.lastFret}` : notes;
  const note = s.note || (s.id === 'a-blues-box-1' ? 'adds the flat 5th, Eb' : '');
  const title = full ? '' : `<h3>${refLink(route('scale', s.id), esc(s.title))}</h3>${chip('sc:' + s.id)}`;
  return `<section class="scalecard" data-scale="${s.id}" data-up="${up}"><div class="sc-head">${title}<button class="round" data-act="scale" aria-label="Play ${esc(s.title)} up and back down">${PLAY_ICON}</button></div>
    <p class="sc-notes"><b>${sub}</b>${note ? `<small>${esc(pretty(note))}</small>` : ''}</p>
    <div class="sc-draw" data-act="scale">${fretboard({ ...s, title: s.title })}${scaleTab(s)}</div></section>`;
}
export const pieceRow = (l, tag = '') => `<li class="exrow"><a href="#/lick/${l.id}"><span class="ex-t"><b>${esc(l.title)}</b><small>${tag ? esc(tag) + ', ' : ''}${l.tempoMin} to ${l.tempoMax} bpm</small></span>${pickMark(l.tool, false)}</a>${chip('li:' + l.id)}</li>`;
export function exerciseRow(e) {
  return `<li class="exrow"><a href="#/exercise/${e.number}"><span class="num">${e.number}</span><span class="ex-t"><b>${esc(e.title)}</b><small>${e.tempoMin} to ${e.tempoMax} bpm</small></span>${pickMark(e.tool, false)}</a>${chip('ex:' + e.number)}</li>`;
}
// Tips in the data point at printed pages. Turn those into links that make sense on a screen.
export function tipHtml(ex) {
  const link = (p, text) => { const l = pageLink(Number(p)); return l ? refLink(l.route, esc(text || l.text)) : ''; };
  let t = esc(ex.tip);
  t = t.replace(/^For page (\d+)\./, (_, p) => `Goes with ${link(p)}.`);
  t = t.replace(/page (\d+)&#39;s ([A-G]) shape/g, (_, p, c) => `${refLink(route('chord', c), c + ' barre shape')}`);
  t = t.replace(/use the table/, refLink('keys', 'use the table'));
  return t;
}
