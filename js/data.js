// Loads the music and holds the words and tables that are only in the printed book.
import { setOpenMidi, slug } from './music.js';
import { STYLE_PROGRESSIONS } from './styles.js';

export let book = null;
export async function loadBook() {
  const res = await fetch(new URL('../data/book-data.json', import.meta.url));
  if (!res.ok) throw new Error('Could not load the music data');
  book = await res.json();
  setOpenMidi(book.about.openMidi);
  book.scales.forEach((s) => { s.id = slug(s.title); });
  book.strumming.forEach((s) => { s.id = slug(s.name); s.title = s.name; });
  book.progressions.forEach((s) => { s.id = slug(s.title); });
  return book;
}
export const exercise = (n) => book.exercises.find((e) => e.number === Number(n));
export const scaleById = (id) => book.scales.find((s) => s.id === id);

export const EXERCISE_GROUPS = [
  { title: 'Chord Exercises', sub: 'One for each chord section, in the same order', pages: [8] },
  { title: 'Scale Exercises', sub: 'One for each scale section, in the same order', pages: [14] },
  { title: 'Warm-ups', sub: 'Five minutes before you play anything else', pages: [15] },
  { title: 'Fingerstyle Patterns', sub: 'Hold the chord for the whole bar and let everything ring', pages: [16] },
  { title: 'Spanish and Bass Line Studies', sub: 'Short pieces that put the scales and chords to work', pages: [17] },
  { title: '12-Bar Blues', sub: 'Complete choruses in E and A: rhythm, solo fingerstyle, a solo and a walking bass', pages: [19, 20] },
  { title: 'Blues Exercises', sub: 'Short studies for the 12-bar blues. Swing the eighth notes: long, short', pages: [21] },
  { title: 'Bluegrass Exercises', sub: 'Even eighth notes, a strong bass, and a run to get home', pages: [22] },
  { title: 'Flatpicking', sub: 'Down on the beat, up on the "and". Then Boil Them Cabbage Down, traditional, in G: three versions, each built on the last', pages: [23, 24] },
];
export const groupOf = (ex) => EXERCISE_GROUPS.find((g) => g.pages.includes(ex.page));

export const CHORD_SECTIONS = [
  { id: 'open', page: 4, title: 'Open Chords', sub: 'The ones you use every day, with full six-string barres for F and G', groups: [
    { title: 'Major', from: 0, to: 6 },
    { title: 'Three ways to play G', from: 24, to: 27, bullets: [
      'Three fingers: string 2 stays open. Use it for the G tab exercises.',
      'Four fingers: fret 3 on strings 2 and 1. Fuller and steadier for strumming, and an easy change to Cadd9.',
      'Full barre: no open strings, so it slides up the neck.'] },
    { title: 'Minor', from: 6, to: 12 },
    { title: 'Seventh', note: 'Each one wants to resolve up a fourth: G7 to C, A7 to D', from: 12, to: 18 },
    { title: 'Minor seventh', from: 18, to: 24 }] },
  { id: 'color', page: 5, title: 'Color Chords', sub: 'Open strings, suspensions and moving bass notes', groups: [
    { title: 'Major seventh', from: 0, to: 6 }, { title: 'Suspended and added', from: 6, to: 12 },
    { title: 'Slash chords', note: 'The letter after the slash is the bass note', from: 12, to: 18 },
    { title: 'Fingerstyle and Spanish', from: 18, to: 24 }] },
  { id: 'barre', page: 6, title: 'Barre Chords and Triads', sub: 'Learn a shape once, then slide it to any root', groups: [
    { title: 'Root on string 6', note: 'Shown at fret 1, F', from: 0, to: 6 }, { title: 'Root on string 5', note: 'Shown at fret 2, B', from: 6, to: 12, rootTable: true },
    { title: 'Triads on the top three strings', note: 'C major, then C minor: slide any shape to a new root', from: 12, to: 18,
      text: ['Try this', 'Pick one triad shape and play C, F and G with it by moving along the neck. Then stay near one fret and find the same three chords by changing shape. The second version is how players get smooth voice leading.'] }] },
];
export const SCALE_SECTIONS = [
  { id: 'major', page: 9, title: 'Major Scales, First Position', sub: 'Frets 0 to 4, and no note appears twice', foot: 'Tab runs from the lowest root to the highest note in position. Roots are blue. Play up, then back down.' },
  { id: 'minor-spanish', page: 10, title: 'Minor and Spanish Scales', sub: 'First position, frets 0 to 4', foot: 'E Phrygian dominant uses the same notes as A harmonic minor. Start and end on E and it sounds like flamenco.' },
  { id: 'movable', page: 11, title: 'Movable Scale Patterns', sub: 'Slide the blue root to any note, and the pattern stays the same', foot: 'Dots show scale degrees. Dorian is minor with a raised 6th. Mixolydian is major with a flat 7th.' },
  { id: 'boxes', page: 12, title: 'Pentatonic and Blues Boxes', sub: 'Five boxes that cover the whole neck, in A minor', foot: 'Two or three notes per string. Play each box up and back down, and finish on a blue A.' },
  { id: 'blues-bluegrass', page: 13, title: 'Blues and Bluegrass Scales', sub: 'First position, frets 0 to 4, plus the whole neck', joined: true,
    text: ['Two keys from one shape', 'A minor pentatonic and C major pentatonic are the same notes: A C D E G. End your phrases on A and they sound minor, end on C and they sound major. To change key, slide the box so the blue root lands on the note you want.'] },
];
// Where a printed page lives in the app.
export function pageLink(page) {
  const c = CHORD_SECTIONS.find((s) => s.page === page); if (c) return { route: 'chords/' + c.id, text: c.title };
  const s = SCALE_SECTIONS.find((x) => x.page === page); if (s) return { route: 'scales/' + s.id, text: s.title };
  if (page === 7) return { route: 'keys', text: 'Chords by Key' };
  return null;
}

// From the printed book, "Chords by Key".
const rows = (t) => t.trim().split('\n').map((l) => l.trim().split(/\s+/));
export const MAJOR_KEYS = { head: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii dim'], main: [0, 3, 4], rows: rows(`
  C Dm Em F G Am Bdim
  G Am Bm C D Em F#dim
  D Em F#m G A Bm C#dim
  A Bm C#m D E F#m G#dim
  E F#m G#m A B C#m D#dim
  F Gm Am Bb C Dm Edim
  Bb Cm Dm Eb F Gm Adim`) };
export const MINOR_KEYS = { head: ['i', 'ii dim', 'III', 'iv', 'V', 'VI', 'VII'], main: [0, 3, 4], rows: rows(`
  Am Bdim C Dm E7 F G
  Em F#dim G Am B7 C D
  Dm Edim F Gm A7 Bb C
  Bm C#dim D Em F#7 G A
  Gm Adim Bb Cm D7 Eb F`) };
// From the printed book, "I, IV and V in the common keys".
export const ONE_FOUR_FIVE = { I: ['E', 'A', 'D', 'G', 'C'], IV: ['A', 'D', 'G', 'C', 'F'], V: ['B', 'E', 'A', 'D', 'G'] };

// Bar labels in exercises 8 to 10 name scales, not chords.
const BAR_SCALES = {
  'A major': ['major-root-on-string-6', 0], 'B major': ['major-root-on-string-6', 2],
  'Box 1': ['a-minor-pentatonic-box-1', 0], 'Box 2': ['a-minor-pentatonic-box-2', 0],
  'E blues': ['e-blues', 0], 'G bluegrass': ['g-bluegrass', 0],
};
export const barScale = (ex, label) => (ex.number >= 8 && ex.number <= 10 && BAR_SCALES[label]) || null;

// Strumming patterns say how they feel in words. These turn the words into timing.
const STRUM_TEMPO = { 'folk-and-country': 100, 'ragtime-turnaround': 100, 'doo-wop': 65, 'singer-songwriter': 90, 'andalusian-cadence': 95, 'minor-turnaround': 50 };
export const SHUFFLE = { strokes: ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U'], accents: [2, 6], counts: ['1', '&', '2', '&', '3', '&', '4', '&'], swing: true, feel: 'simple shuffle, swing the eighths' };
export const BOOM_CHUCK = { strokes: ['B', '-', 'D', '-', 'B', '-', 'D', '-'], accents: [], counts: SHUFFLE.counts, swing: false, feel: 'boom-chuck' };
export function playable(id) {
  const s = book.strumming.find((x) => x.id === id);
  if (s) return { ...s, chart: s.chords, pattern: { ...s, swing: s.feel.includes('swing') }, tempo: STRUM_TEMPO[id] || 80, numerals: s.numerals };
  const own = STYLE_PROGRESSIONS.find((x) => x.id === id);
  if (own) return { ...own, chart: own.bars };
  const p = book.progressions.find((x) => x.id === id);
  if (!p) return null;
  const blues = p.title.toLowerCase().includes('blues');
  return { ...p, chart: p.bars, pattern: blues ? SHUFFLE : BOOM_CHUCK, tempo: blues ? 80 : 100, blues };
}
