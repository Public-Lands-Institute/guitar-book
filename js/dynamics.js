// Loud and soft. When a tip says one part should stand out, the player does what the tip says.
// Each rule gets one note and where it sits, and gives back how strong it is: 1 is normal, less is quieter.
import { exercise } from './data.js';

const thumb = (q) => q.label.includes('p');
const RULES = {
  // The book's exercises
  13: (q) => (q.slurred ? 1 / 0.6 : 1), // slurred notes are softer by default, and here they should match
  28: (q) => (q.n.string >= 5 ? 0.65 : 1.1),
  33: (q) => (thumb(q) ? 1.2 : 0.7),
  34: (q) => (q.many ? 0.7 : 1.15),
  37: (q) => ([0, 3, 6].includes(q.i) ? 1.2 : 0.7),
  40: (q) => (q.many ? 0.65 : 1.1),
  41: (q) => (q.many ? 0.8 : inTune(q) ? 1.15 : 0.65),
  // Licks and the flamenco and classical exercises
  'spanish-fall': (q) => (q.b === 1 && q.i === 3 ? 1.3 : q.b === 1 && q.i === 4 ? 0.7 : 1),
  'spanish-thumb': (q) => (thumb(q) ? 1.1 : 0.35),
  'classical-cadence': (q) => (q.b === 1 && q.i === 0 ? 1.15 : q.b === 1 && q.i === 4 ? 0.55 : 1),
  'long-classical': (q) => (q.many ? 1 : q.label.includes('a') ? (q.n.string <= 2 ? 1.2 : 0.8) : 0.5),
  'flamenco-twelve': (q) => ([3, 6, 8, 10, 12].includes(q.b * 3 + q.i / 2 + 1) ? 1.3 : 0.75),
  'flamenco-thumb': (q) => (thumb(q) ? 1.1 : 0.45),
  'flamenco-rasgueado': (q) => (q.label === 'i' && q.i % 3 === 0 ? 1.3 : 0.8),
  'classical-arpeggio': (q) => (q.n.string > 2 ? (q.i ? 0.5 : 0.8) : q.i === 0 || q.label === 'a' ? 1.25 : 0.5),
  'classical-voices': (q) => (q.n.string >= 4 ? 0.8 : 1.1),
  'classical-ode': (q) => (q.n.string >= 5 ? 0.75 : 1.1),
};
// Version 1 of the fiddle tune is the plain melody, so version 3 leans on the notes it shares with it.
function inTune({ b, i, n }) {
  const plain = exercise(39).bars[b], at = (i / 8) * plain.slots;
  return Number.isInteger(at) && plain.notes[at].some((m) => m.string === n.string && m.fret === n.fret);
}
export const dynamicsFor = (ex) => RULES[ex.number || ex.id] || null;
