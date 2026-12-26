import { book, exercise, EXERCISE_GROUPS, groupOf, barScale } from '../data.js';
import { exerciseSong, shapeForExercise, pretty, fretKey } from '../music.js';
import { TabView, pickMark, esc } from '../draw.js';
import { store } from '../store.js';
import { Player } from '../player.js';
import { titleBand, heading, exerciseRow, tipHtml, segment, reviewBox, chordCard, route, href } from '../ui.js';

export function exercisesScreen() {
  return { title: 'Exercises', html: titleBand('Exercises', 'All 41, in the order of the book', 'EXERCISES') + `<div class="page">${EXERCISE_GROUPS.map((g) =>
    `${heading(g.title)}<p class="soft">${esc(g.sub)}</p><ul class="exlist">${book.exercises.filter((e) => g.pages.includes(e.page)).map(exerciseRow).join('')}</ul>`).join('')}</div>` };
}

const niceDay = (key) => new Date(key + 'T12:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export function bestInner(ex) {
  const it = store.item('ex:' + ex.number);
  let s = it.best ? `<b>Best tempo: ${it.best.bpm} bpm</b> on ${niceDay(it.best.date)}` : 'Mark it complete and the tempo you reached is saved here.';
  if (it.status === 'complete') s += `<br><button class="btn best-b" data-act="best" data-id="ex:${ex.number}">Save the tempo set now as my best</button>`;
  if (it.completed) s += `<br>Completed ${niceDay(it.completed.date)}`;
  return s;
}
export function exerciseScreen(n) {
  const ex = exercise(n);
  if (!ex) return null;
  const id = 'ex:' + ex.number, item = store.item(id), g = groupOf(ex);
  const prev = exercise(ex.number - 1), next = exercise(ex.number + 1);
  const names = ex.showShapes ? [...new Set(ex.bars.flatMap((b) => [b.chord, b.secondChord]).filter(Boolean))] : [];
  const shapes = Object.fromEntries(names.map((c) => [c, shapeForExercise(c, ex, book.chords)]));
  const step = (e, dir) => (e ? `<a class="step ${dir}" href="#/exercise/${e.number}" data-replace="1" aria-label="${dir === 'prev' ? 'Previous' : 'Next'}: ${esc(e.title)}"><span class="num">${e.number}</span><span><small>${dir === 'prev' ? 'Previous' : 'Next'}</small>${esc(e.title)}</span></a>` : '<span></span>');
  const html = `<div class="page ex-page">
    <div class="ex-head"><span class="num big">${ex.number}</span><div><h1>${esc(ex.title)}</h1><p class="ex-meta">${pickMark(ex.tool)}<b>${ex.tempoMin} to ${ex.tempoMax} bpm</b><span>${ex.timeSignature === '6/8' ? '6/8, counted in two' : ex.bars[0].swing ? 'Swing' : ''}</span><span>${esc(g.title)}</span></p></div></div>
    <p class="tip">${tipHtml(ex)}</p>
    ${reviewBox(id)}
    ${names.length ? `<div class="shapes">${names.map((c) => chordCard(c, shapes[c], { small: true, caption: ' ' })).join('')}</div>` : ''}
    <div class="tabwrap"></div>
    <div class="ex-foot"><div>${segment(id)}<p class="best" data-best="${ex.number}">${bestInner(ex)}</p></div>
      <label class="notebox">Your note<input type="text" maxlength="200" data-note="${id}" value="${esc(item.note || '')}" placeholder="Something to remember next time"></label></div>
    <div class="steps">${step(prev, 'prev')}${step(next, 'next')}</div></div>`;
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
        song: exerciseSong(ex), view, id, tempo: item.tempo || ex.tempoMin, scroller: el,
        onTempo: (bpm) => { store.patchItem(id, { tempo: bpm }, true); },
      });
      return { player, destroy: () => player.destroy() };
    },
  };
}
export { pretty };
