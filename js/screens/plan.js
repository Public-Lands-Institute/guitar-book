import { taskGroups, allTasks, currentTask } from '../tasks.js';
import { store } from '../store.js';
import { todayPlan, taskProgress, dayKey, statusOf } from '../review.js';
import { rosette, esc } from '../draw.js';
import { pretty } from '../music.js';
import { heading, chip, chordLink, itemInfo, answers } from '../ui.js';

const line = (id, minutes, label, extra = '') => `<li class="t-row"><span class="t-min">${minutes} min</span><div class="t-main"><small>${label}</small><b>${itemInfo(id).number ? `<span class="num">${itemInfo(id).number}</span>` : ''}${itemInfo(id).link}</b>${extra}</div>${chip(id)}</li>`;

function todayCard() {
  const task = currentTask(), t = todayPlan(task, store.items, dayKey());
  let rows = line(t.warmup, t.minutes.warmup, 'Warm up, slowly');
  rows += t.reviews.map((id) => line(id, t.minutes.review, 'Review: how did that go?', answers(id))).join('');
  const plain = (label, html) => `<li class="t-row"><span class="t-min">${t.minutes.main} min</span><div class="t-main"><small>${label}</small><b>${html}</b></div></li>`;
  if (t.next) rows += line(t.next, t.minutes.main, `Core task: ${esc(task.title)}`);
  else if (t.chords.length) rows += plain(`${esc(task.title)}: shapes still to finish`, t.chords.map((id) => chordLink(id.slice(3))).join(' '));
  else if (task.songs && !task.items.length) rows += plain(`Core task: ${esc(task.title)}`, '<a href="#/songs">Add your first song</a>');
  let tail = '';
  if (t.taskDone) {
    const all = allTasks(), at = all.findIndex((x) => x.id === task.id);
    const left = [...all.slice(at + 1), ...all.slice(0, at)].find((x) => { const p = taskProgress(x, store.items); return p.done < p.total; });
    tail = `<div class="panelbox"><p><b>${esc(task.title)} is complete.</b> You have it when ${esc(task.when)}.</p>${left
      ? `<p>Ready for another core task?</p><div class="answers"><button data-act="task" data-task="${left.id}">Start ${esc(left.title)}</button></div><p><small>Or choose any other task below, or stay with this one.</small></p>`
      : '<p>That is every core task. Reviews will keep it all fresh.</p>'}</div>`;
  }
  return `<section class="today" aria-label="Today"><div class="today-h"><h2>Today</h2><span>About twenty minutes</span></div><ul>${rows}</ul>${tail}</section>`;
}
function taskCard(w, mine) {
  const p = taskProgress(w, store.items), few = w.work.slice(0, 8);
  const row = (id) => { const i = itemInfo(id), n = i.number; return `<li class="w-ex">${n ? `<a href="#/exercise/${n}"><span class="num">${n}</span>${esc(i.title)}</a>` : `<div>${i.link}</div>`}${chip(id)}</li>`; };
  const list = few.length ? `<ul>${few.map(row).join('')}</ul>${w.work.length > few.length ? `<p><small>And ${w.work.length - few.length} more in Songs</small></p>` : ''}` : '<p>Add your sheet music in Songs, and each song shows up here.</p>';
  return `<section class="week${mine ? ' mine' : ''}" id="task-${w.id}"><div class="w-h"><h3>${esc(w.title)}</h3><span class="w-p">${p.total ? `${p.done} of ${p.total} done` : ''}</span></div>
    <div class="bar"><i style="width:${p.total ? (p.done / p.total) * 100 : 0}%"></i></div>
    <div class="w-b">${w.chords.length ? `<div><small>Shapes to know</small><ul class="w-ch">${w.chords.map((c) => `<li>${chordLink(c)}${chip('ch:' + c)}</li>`).join('')}</ul></div>` : ''}
    <div><small>${w.songs ? 'Your songs' : w.sc ? 'Exercises and scales' : 'Exercises'}</small>${list}</div></div>
    <p class="w-m"><b>You have it when</b> ${esc(w.when)}</p>
    <div class="w-go">${mine ? '<b class="w-now">You are working on this</b>' : `<button class="btn" data-act="task" data-task="${w.id}">Work on this</button>`}${w.more ? `<a class="btn" href="#/${w.more[0]}">${w.more[1]}</a>` : ''}</div></section>`;
}
export function planScreen() {
  const mine = currentTask().id;
  const ex = (n) => `<a href="#/exercise/${n}">${n}</a>`;
  const day = [['Warm up', 3, `Exercise ${ex(11)} or ${ex(13)}, slowly.`], ['New shapes', 5, 'Only the chords listed in your core task.'], ['Exercises', 8, 'One or two from your core task, with a metronome.'], ['Play', 4, 'Something you already know and enjoy, such as one of your <a href="#/songs">songs</a>.']];
  return { title: 'Plan', live: true, html: `<div class="cover hero"><div><h1>GUITAR</h1><p class="c2">Chords, Scales and Exercises</p><p>Standard tuning, with fingerstyle, flatpicking, blues, bluegrass and Spanish material</p></div>${rosette()}</div>
    <div class="page">${todayCard()}
    ${heading('Every day', 'Twenty minutes a day, one core task at a time')}<div class="day">${day.map(([t, m, s]) => `<div><p><b class="dt">${t}</b><span>${m} min</span></p><p>${s}</p></div>`).join('')}</div>
    ${taskGroups().map((g) => `${heading(g.title, g.sub)}<div class="weeks">${g.tasks.map((t) => taskCard(t, t.id === mine)).join('')}</div>`).join('')}
    ${heading('If you get stuck')}<ul class="dots"><li>If an exercise needs full chords, their shapes are shown above the tab. Practice just the change that trips you.</li><li>Slow down until you can play it three times without a mistake, then add 5 bpm. Speed follows on its own.</li><li>Core tasks have no deadline. Work through them in order or jump to the one you need, and come back whenever you like.</li></ul></div>` };
}
export { statusOf, pretty };
