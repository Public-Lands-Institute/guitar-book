import { store } from '../store.js';
import { titleBand, heading, itemInfo, exerciseRow } from '../ui.js';
import { playable } from '../data.js';
import { dayKey, addDays } from '../review.js';
import { rosette, esc } from '../draw.js';

export const coverScreen = () => ({ title: 'Guitar', bare: true, html: `<div class="cover full"><div class="cv-t"><h1>GUITAR</h1><p class="c2">Chords, Scales and Exercises</p><p>Standard tuning, with fingerstyle, flatpicking, blues, bluegrass and Spanish material</p><a class="btn start" href="#/plan" data-replace="1">Open the book</a></div>${rosette()}</div>` });

const dayTitle = (k) => { const t = dayKey(); return k === t ? 'Today' : k === addDays(t, -1) ? 'Yesterday' : new Date(k + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: k.slice(0, 4) === t.slice(0, 4) ? undefined : 'numeric' }); };
const mins = (s) => (s < 60 ? 'under a minute' : `${Math.round(s / 60)} min`);
export function logScreen() {
  const days = [...new Set(store.log.map((e) => e.day))].sort().reverse();
  const row = (e) => {
    const pr = e.id.startsWith('pr:') && playable(e.id.slice(3)), i = pr ? { link: `<a href="#/progression/${pr.id}">${esc(pr.title)}</a>` } : itemInfo(e.id);
    if (!i) return '';
    const facts = [e.seconds ? mins(e.seconds) : '', e.bpm ? `up to ${Number(e.bpm)} bpm` : '', e.review ? `review: ${{ easy: 'Easy', ok: 'OK', rusty: 'Rusty' }[e.review] || ''}` : ''].filter(Boolean).join(', ');
    return `<li class="logrow"><div class="log-i">${i.number ? `<span class="num">${i.number}</span>` : ''}<div><b>${i.link}</b><small>${facts}</small></div></div>${/^(ex|so|li):/.test(e.id) ? `<label class="notebox"><span class="vh">Note</span><input type="text" maxlength="200" data-note="${esc(e.id)}" value="${esc(store.item(e.id).note || '')}" placeholder="Add a note"></label>` : ''}</li>`;
  };
  return { title: 'Practice log', live: true, html: titleBand('Practice Log', 'What you played, and when', 'LOG') + `<div class="page">${days.length ? days.map((d) => `${heading(dayTitle(d))}<ul>${store.log.filter((e) => e.day === d).sort((a, b) => b.time - a.time).map(row).join('')}</ul>`).join('') : '<p>Nothing here yet. Play an exercise for ten seconds or more and it shows up here by itself.</p>'}</div>` };
}
export function settingsScreen(app) {
  const s = store.settings, badge = 'setAppBadge' in navigator, asks = 'Notification' in window;
  return { title: 'Settings', html: titleBand('Settings', '', 'SETTINGS') + `<div class="page settings">
    ${heading('Your progress')}<p>Everything is kept on this device only. Save a copy to a file now and then, so you can't lose it. The file holds your song titles, folders and notes, but not the PDFs themselves.</p>
    <div class="answers"><button data-act="export">Save progress to a file</button><button data-act="import">Load progress from a file</button></div><input type="file" id="loadfile" accept=".json,application/json" hidden>
    <p class="gap"><a class="btn" href="#/log">Open the practice log</a></p>
    ${heading('Reading')}<button class="toggle" data-act="toggle" data-key="big" aria-pressed="${!!s.big}">Extra large tab</button>
    ${badge ? `${heading('App icon')}<p>Show the number of reviews due on the app icon. ${asks ? 'The iPad asks for permission to show notifications first. The app never sends any.' : ''} The number updates when you open the app.</p><button class="toggle" data-act="toggle" data-key="badge" aria-pressed="${!!s.badge}">Number on the app icon</button>` : ''}
    ${heading('Offline')}<p data-offline>${app.offlineText()}</p>
    ${heading('About')}<p>Guitar: Chords, Scales and Exercises. No accounts, no tracking, and nothing leaves this device. Fonts: Archivo Black and Roboto Condensed, both under the SIL Open Font License. PDFs are shown with PDF.js by Mozilla, under the Apache License.</p></div>` };
}
export { exerciseRow };
