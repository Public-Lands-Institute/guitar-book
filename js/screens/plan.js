import { book } from '../data.js';
import { store } from '../store.js';
import { todayPlan, weekProgress, dayKey, statusOf } from '../review.js';
import { rosette, esc } from '../draw.js';
import { pretty } from '../music.js';
import { heading, chip, chordLink, itemInfo, answers } from '../ui.js';

const line = (id, minutes, label, extra = '') => `<li class="t-row"><span class="t-min">${minutes} min</span><div class="t-main"><small>${label}</small><b>${itemInfo(id).number ? `<span class="num">${itemInfo(id).number}</span>` : ''}${itemInfo(id).link}</b>${extra}</div>${chip(id)}</li>`;

function todayCard() {
  const n = store.settings.week, week = book.plan[n - 1], t = todayPlan(week, store.items, dayKey());
  let rows = line(t.warmup, t.minutes.warmup, 'Warm up, slowly');
  rows += t.reviews.map((id) => line(id, t.minutes.review, 'Review: how did that go?', answers(id))).join('');
  let tail = '';
  if (t.next) rows += line(t.next, t.minutes.main, `Week ${n}, next exercise`);
  else if (t.chords.length) rows += `<li class="t-row"><span class="t-min">${t.minutes.main} min</span><div class="t-main"><small>Week ${n}, shapes still to finish</small><b>${t.chords.map((id) => chordLink(id.slice(3))).join(' ')}</b></div></li>`;
  if (t.weekDone) {
    const last = n === book.plan.length;
    tail = `<div class="panelbox"><p><b>Everything in week ${n} is complete.</b> Move on when ${esc(week.moveOnWhen)}.</p>${last
      ? '<p>That is the whole plan. Pick your own path from here.</p>'
      : `<p>Are you ready for week ${n + 1}?</p><div class="answers"><button data-act="week" data-week="${n + 1}">Yes, start week ${n + 1}</button></div><p><small>Or stay on week ${n} as long as you like.</small></p>`}</div>`;
  }
  return `<section class="today" aria-label="Today"><div class="today-h"><h2>Today</h2><span>About twenty minutes</span></div><ul>${rows}</ul>${tail}</section>`;
}
function weekCard(w) {
  const p = weekProgress(w, store.items), mine = store.settings.week === w.week;
  const chords = w.shapes.flatMap((s) => s.chords), all = p.done === p.total;
  return `<section class="week${mine ? ' mine' : ''}" id="week-${w.week}"><div class="w-h"><span class="w-n">${w.week}</span><h3>${esc(w.focus)}</h3><span class="w-p">${p.done} of ${p.total} done</span></div>
    <div class="bar"><i style="width:${(p.done / p.total) * 100}%"></i></div>
    <div class="w-b"><div><small>Shapes to know</small><ul class="w-ch">${chords.map((c) => `<li>${chordLink(c)}${chip('ch:' + c)}</li>`).join('')}</ul></div>
    <div><small>Exercises</small><ul>${w.exercises.map((e) => { const i = itemInfo('ex:' + e); return `<li class="w-ex"><a href="#/exercise/${e}"><span class="num">${e}</span>${esc(i.title)}</a>${chip('ex:' + e)}</li>`; }).join('')}</ul></div></div>
    <p class="w-m"><b>Move on when</b> ${esc(w.moveOnWhen)}</p>
    ${mine ? `<p class="w-now">You are on this week${all && w.week < 8 ? '. Ready for the next one? <button class="btn" data-act="week" data-week="' + (w.week + 1) + '">Start week ' + (w.week + 1) + '</button>' : ''}</p>` : `<button class="btn" data-act="week" data-week="${w.week}">Make this my week</button>`}</section>`;
}
export function planScreen() {
  const ex = (n) => `<a href="#/exercise/${n}">${n}</a>`;
  const day = [['Warm up', 3, `Exercise ${ex(11)} or ${ex(13)}, slowly.`], ['New shapes', 5, 'Only the chords listed for this week.'], ['Exercises', 8, 'One or two of this week, with a metronome.'], ['Play', 4, 'Something you already know and enjoy, such as one of your <a href="#/songs">songs</a>.']];
  return { title: 'Plan', live: true, html: `<div class="cover hero"><div><h1>GUITAR</h1><p class="c2">Chords, Scales and Exercises</p><p>Standard tuning, with fingerstyle, flatpicking, blues, bluegrass and Spanish material</p></div>${rosette()}</div>
    <div class="page">${todayCard()}
    ${heading('Every day', 'Twenty minutes a day for eight weeks, then pick your own path')}<div class="day">${day.map(([t, m, s]) => `<div><p><b class="dt">${t}</b><span>${m} min</span></p><p>${s}</p></div>`).join('')}</div>
    ${heading('Eight weeks', 'Learn the shapes first, then start the exercises')}<div class="weeks">${book.plan.map(weekCard).join('')}</div>
    ${heading('If you get stuck')}<ul class="dots"><li>If an exercise needs full chords, their shapes are shown above the tab. Practice just the change that trips you.</li><li>Slow down until you can play it three times without a mistake, then add 5 bpm. Speed follows on its own.</li><li>A week is a guide. Stay longer if you like it, and skip ahead if you already have it.</li></ul></div>` };
}
export { statusOf, pretty };
