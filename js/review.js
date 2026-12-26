// Progress rules: statuses, review dates and what goes on the Today card. No screen or storage code here.
export const GAPS = [2, 7, 14, 30, 60];
export const MAX_REVIEWS = 3;
export const STATUSES = ['new', 'learning', 'complete'];
export const STATUS_NAMES = { new: 'Not started', learning: 'Learning', complete: 'Complete' };

const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toDate = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (key, n) => { const d = toDate(key); d.setDate(d.getDate() + n); return dayKey(d); };
export const dayNumber = (key) => Math.round(toDate(key).getTime() / 86400000);

export const statusOf = (item) => (item && item.status) || 'new';

export function setStatus(item, status, today, bpm = null) {
  const next = { ...item, status };
  delete next.due; delete next.gap;
  if (status === 'complete') {
    next.gap = 0; next.due = addDays(today, GAPS[0]);
    next.completed = { date: today, bpm };
    if (bpm && (!next.best || bpm > next.best.bpm)) next.best = { bpm, date: today };
  }
  return next;
}
export function answerReview(item, answer, today) {
  const next = { ...item, reviewed: today };
  if (answer === 'rusty') { next.gap = 0; next.status = 'learning'; }
  if (answer === 'easy') { next.gap = Math.min((item.gap || 0) + 1, GAPS.length - 1); next.status = 'complete'; }
  if (answer === 'ok') next.gap = item.gap || 0;
  next.due = addDays(today, GAPS[next.gap]);
  return next;
}
export const isDue = (item, today) => !!(item && item.due && item.due <= today);

// Oldest first, never more than three in one day. The rest simply wait.
export function reviewsToday(items, today) {
  const done = Object.values(items).filter((i) => i.reviewed === today).length;
  return Object.entries(items).filter(([, i]) => isDue(i, today))
    .sort(([a, x], [b, y]) => (x.due < y.due ? -1 : x.due > y.due ? 1 : a < b ? -1 : 1))
    .slice(0, Math.max(0, MAX_REVIEWS - done)).map(([id]) => id);
}
export function weekItems(week) {
  return [...week.shapes.flatMap((s) => s.chords.map((c) => 'ch:' + c)), ...week.exercises.map((n) => 'ex:' + n)];
}
export function weekProgress(week, items) {
  const ids = weekItems(week);
  return { done: ids.filter((id) => statusOf(items[id]) === 'complete').length, total: ids.length };
}
export function todayPlan(week, items, today) {
  const reviews = reviewsToday(items, today);
  const pair = dayNumber(today) % 2 ? ['ex:11', 'ex:13'] : ['ex:13', 'ex:11'];
  const warmup = pair.find((id) => !reviews.includes(id)) || pair[0];
  const open = week.exercises.map((n) => 'ex:' + n).filter((id) => statusOf(items[id]) !== 'complete');
  const next = open.find((id) => !reviews.includes(id)) || null;
  const chords = weekItems(week).filter((id) => id.startsWith('ch:') && statusOf(items[id]) !== 'complete' && !reviews.includes(id));
  const p = weekProgress(week, items);
  return { warmup, reviews, next, chords, weekDone: p.done === p.total, minutes: { warmup: 3, review: 3, main: 17 - 3 * reviews.length } };
}
