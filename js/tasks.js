// The core tasks. Eight come from the book's plan in the music data. The rest group exercises and scales the plan left out.
import { book } from './data.js';
import { store } from './store.js';
import { labels } from './genres.js';

const GROUPS = [
  { title: 'Foundations', sub: 'What everything else rests on', tasks: [
    { id: 'thumb', plan: 1 },
    { id: 'hands', title: 'Relaxed, even hands', ex: [11, 12, 13, 14, 22], when: 'every note is clean and equally loud at the slowest tempo' },
    { id: 'color', plan: 2 },
    { id: 'barres', plan: 4 },
    { id: 'rhythm', title: 'Rhythm and groove', ex: [27, 23, 21], when: 'you can keep the groove going through every chord change', more: ['progressions', 'Strum along with a progression'] },
    { id: 'neck', title: 'Know the neck', ex: [4, 8, 10], sc: ['major-root-on-string-6', 'major-root-on-string-5', 'a-minor-pentatonic-box-1', 'a-minor-pentatonic-box-2'], when: 'you can start each pattern from any root you choose', more: ['fretboard', 'See the whole fretboard'] }] },
  { title: 'Styles', sub: 'Follow the sound you like, in any order', tasks: [
    { id: 'blues-e', plan: 3 }, { id: 'blues-a', plan: 7 }, { id: 'spanish', plan: 5 }, { id: 'pick', plan: 6 },
    { id: 'flamenco', title: 'Flamenco rhythm and thumb', li: ['flamenco-thumb', 'flamenco-twelve', 'flamenco-rasgueado', 'spanish-fall'], when: 'you can keep the twelve beats going while you count out loud', more: ['progression/tangos-in-a', 'Strum along with tangos'] },
    { id: 'classical', title: 'Classical tone and voices', li: ['classical-arpeggio', 'classical-voices', 'classical-ode', 'classical-cadence'], when: 'the melody sings out above everything else', more: ['progression/canon-in-d', 'Pick through the Canon chords'] },
    { id: 'bluegrass', title: 'Bluegrass backup and fills', ex: [34, 33, 38, 37], when: 'the tune stays louder than the notes around it' }] },
  { title: 'Real music', sub: 'Put it all to use', tasks: [
    { id: 'tune', plan: 8, ex: [39] },
    { id: 'songs', title: 'Songs you can play', songs: true, when: 'you can play each one from start to finish without stopping', more: ['song-ideas', 'Songs to learn'] }] },
];
const BY_WEEK = ['thumb', 'color', 'blues-e', 'barres', 'spanish', 'pick', 'blues-a', 'tune'];

function fill(t) {
  const w = t.plan && book.plan[t.plan - 1], chords = w ? w.shapes.flatMap((s) => s.chords) : [];
  const songs = t.songs ? Object.entries(store.songs).filter(([, s]) => !labels(s).book).sort(([, a], [, b]) => a.title.localeCompare(b.title)).map(([id]) => 'so:' + id) : [];
  const work = [...[...(w ? w.exercises : []), ...(t.ex || [])].map((n) => 'ex:' + n), ...(t.sc || []).map((s) => 'sc:' + s), ...(t.li || []).map((s) => 'li:' + s), ...songs];
  if (t.id === 'tune') work.sort((a, b) => a.slice(3) - b.slice(3)); // version 1 before 2 and 3
  return { ...t, title: w ? w.focus : t.title, when: w ? w.moveOnWhen : t.when, chords, work, items: [...chords.map((c) => 'ch:' + c), ...work] };
}
export const taskGroups = () => GROUPS.map((g) => ({ ...g, tasks: g.tasks.map(fill) }));
export const allTasks = () => taskGroups().flatMap((g) => g.tasks);
// Progress saved before core tasks existed holds a week number, so carry on from the same place.
export function currentTask() {
  const all = allTasks(), id = store.settings.task || BY_WEEK[store.settings.week - 1];
  return all.find((t) => t.id === id) || all[0];
}
