import { book, exercise, playable, EXERCISE_GROUPS, groupOf, barScale } from '../data.js';
import { exerciseSong, shapeForExercise, pretty, fretKey } from '../music.js';
import { TabView, pickMark, esc } from '../draw.js';
import { store } from '../store.js';
import { statusOf } from '../review.js';
import { LICKS, LICK_STYLES } from '../licks.js';
import { STUDIES, STYLE_GROUPS } from '../styles.js';
import { Player } from '../player.js';
import { dynamicsFor } from '../dynamics.js';
import { titleBand, heading, exerciseRow, pieceRow, pieceById, tipHtml, segment, chip, reviewBox, chordCard, route, href } from '../ui.js';

const nav = (here) => `<nav class="subnav" aria-label="Exercises and licks">${[['exercises', 'Exercises'], ['licks', 'Licks']].map(([r, t]) => `<a href="#/${r}" data-tab="1" class="${r === here ? 'here' : ''}">${t}</a>`).join('')}</nav>`;
export function exercisesScreen() {
  return { title: 'Exercises', html: titleBand('Exercises', 'All 41 from the book, then flamenco and classical', 'EXERCISES') + `<div class="page">${nav('exercises')}${EXERCISE_GROUPS.map((g) =>
    `${heading(g.title)}<p class="soft">${esc(g.sub)}</p><ul class="exlist">${book.exercises.filter((e) => g.pages.includes(e.page)).map(exerciseRow).join('')}</ul>`).join('')}${STYLE_GROUPS.map((g) => `${heading(g.title)}<p class="soft">${esc(g.sub)}</p><ul class="exlist">${STUDIES.filter((s) => s.style === g.style).map((l) => pieceRow(l)).join('')}</ul>`).join('')}</div>` };
}
export function licksScreen() {
  const on = LICKS.filter((l) => statusOf(store.items['li:' + l.id]) === 'learning');
  const now = on.length ? `${heading('Learning now')}<ul class="exlist">${on.map((l) => pieceRow(l)).join('')}</ul>${on.length > 1 ? '<p class="soft gap">That is plenty for now. Finish one before you start another.</p>' : ''}` : '';
  return { title: 'Licks', live: true, html: titleBand('Licks', 'Ten short phrases, then five longer ones', 'LICKS') + `<div class="page">${nav('licks')}
    <div class="panelbox"><p><b>One lick at a time is enough.</b> Learn it slowly, play it until you stop thinking about it, then use it in a song. These are extra, so skip them whenever you like.</p></div>
    ${now}${LICK_STYLES.map((g) => `${heading(g.title)}<p class="soft">${esc(g.sub)}</p><ul class="exlist">${LICKS.filter((l) => l.style === g.title && !l.long).map((l) => pieceRow(l)).join('')}</ul>`).join('')}${heading('Longer Licks')}<p class="soft">A step up: four bars each, one for every style. Learn a short one first, then take these two bars at a time</p><ul class="exlist">${LICKS.filter((l) => l.long).map((l) => pieceRow(l, l.style)).join('')}</ul></div>` };
}

const niceDay = (key) => new Date(key + 'T12:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export function bestInner(id) {
  const it = store.item(id);
  let s = it.best ? `<b>Best tempo: ${it.best.bpm} bpm</b> on ${niceDay(it.best.date)}` : 'Mark it complete and the tempo you reached is saved here.';
  if (it.status === 'complete') s += `<br><button class="btn best-b" data-act="best" data-id="${id}">Save the tempo set now as my best</button>`;
  if (it.completed) s += `<br>Completed ${niceDay(it.completed.date)}`;
  return s;
}
export const exerciseScreen = (n) => { const ex = exercise(n); return ex ? practiceScreen(ex, 'ex:' + ex.number, groupOf(ex)) : null; };
export const lickScreen = (key) => { const l = pieceById(key); return l ? practiceScreen(l, 'li:' + l.id, { title: l.style }) : null; };
function practiceScreen(ex, id, g) {
  const item = store.item(id), over = ex.over && playable(ex.over);
  const prev = exercise(ex.number - 1), next = exercise(ex.number + 1);
  const names = ex.showShapes ? [...new Set(ex.bars.flatMap((b) => [b.chord, b.secondChord]).filter(Boolean))] : [];
  const shapes = Object.fromEntries(names.map((c) => [c, shapeForExercise(c, ex, book.chords)]));
  const step = (e, dir) => (e ? `<a class="step ${dir}" href="#/exercise/${e.number}" data-replace="1" aria-label="${dir === 'prev' ? 'Previous' : 'Next'}: ${esc(e.title)}"><span class="num">${e.number}</span><span><small>${dir === 'prev' ? 'Previous' : 'Next'}</small>${esc(e.title)}</span></a>` : '<span></span>');
  const html = `<div class="page ex-page">
    <div class="ex-head">${ex.number ? `<span class="num big">${ex.number}</span>` : ''}<div><h1>${esc(ex.title)}</h1><p class="ex-meta">${pickMark(ex.tool)}<b>${ex.tempoMin} to ${ex.tempoMax} bpm</b><span>${ex.timeSignature === '6/8' ? '6/8, counted in two' : ex.timeSignature === '3/4' ? '3/4, three beats to a bar' : ex.bars[0].swing ? 'Swing' : ''}</span><span>${esc(g.title)}</span></p></div></div>
    <p class="tip">${ex.number ? tipHtml(ex) : esc(pretty(ex.tip))}</p>
    ${reviewBox(id)}
    ${names.length ? `<div class="shapes">${names.map((c) => chordCard(c, shapes[c], { small: true, caption: ' ' })).join('')}</div>` : ''}
    <div class="tabwrap"></div>
    <div class="ex-foot"><div>${segment(id)}<p class="best" data-best="${id}">${bestInner(id)}</p></div>
      <label class="notebox">Your note<input type="text" maxlength="200" data-note="${id}" value="${esc(item.note || '')}" placeholder="Something to remember next time"></label></div>
    ${ex.number ? `<div class="steps">${step(prev, 'prev')}${step(next, 'next')}</div>` : `<div class="w-go gap">${over ? `<a class="btn" href="#/progression/${over.id}">Hear where it fits: ${esc(over.title || over.name)}</a> ` : ''}${STUDIES.includes(ex) ? '<a class="btn" href="#/exercises">All exercises</a>' : '<a class="btn" href="#/licks">All licks</a>'}</div>`}</div>`;
  return {
    title: ex.title, tag: g.title, html,
    mount(el, app) {
      const linkFor = (label) => {
        const sc = barScale(ex, label);
        if (sc) return href(route('scale', sc[0], sc[1] ? '?up=' + sc[1] : ''));
        const s = shapes[label];
        return href(route('chord', label, s && s.moved ? '?use=' + fretKey(s.frets) + '.' + s.fingers.join('') : ''));
      };
      const view = new TabView(el.querySelector('.tabwrap'), ex, { big: store.settings.big, linkFor });
      const player = new Player(app.dock, {
        song: exerciseSong(ex, dynamicsFor(ex)), view, id, tempo: item.tempo || ex.tempoMin, scroller: el,
        onTempo: (bpm) => { store.patchItem(id, { tempo: bpm }, true); },
      });
      return { player, destroy: () => player.destroy() };
    },
  };
}
export { pretty };
