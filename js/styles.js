// Flamenco and classical, written for this app and not from the printed book. Kept small on purpose:
// three exercises and two progressions each. The tune in "Ode to Joy" is Beethoven's, long out of copyright.
import { study } from './licks.js';

const E = '6.0+5.2+4.2+3.1+2.0+1.0', F = '4.3+3.2+2.1+1.0', three = { beats: 3, time: '3/4', per: 4 }, four = { per: 4 };
export const STYLE_GROUPS = [
  { style: 'Flamenco', title: 'Flamenco Exercises', sub: 'Strong rhythm and a pull toward E. Play near the bridge for a drier, brighter sound' },
  { style: 'Classical', title: 'Classical Exercises', sub: 'Even tone, two voices at once, and no hurry' },
];
export const STUDIES = [
  study('flamenco-twelve', 'Flamenco', 'Twelve beats, soleá feel', 'Count to 12 across all four bars and lean on 3, 6, 8, 10 and 12. The chord changes to F on beat 3 and comes home to E on beat 10.', 60, 110, 'fingers', 'pickingHand', 'fandango-in-e', [
    ['E', null, `${E} - ${E} - ${F} -`, '- - - - - -'],
    ['Fmaj7', null, `${F} - ${F} - ${F} -`, '- - - - - -'],
    [null, null, '2.1 2.0 3.2 3.1 4.3 4.2', 'i m i m i m'],
    ['E', null, `${E} - 6.0 - 6.0 -`, '- - p - p -']], { ...three, shapes: true }),
  study('flamenco-thumb', 'Flamenco', 'Thumb tune, falling to E', 'The thumb climbs each chord while open string 1 answers. Rest the thumb on the next string after each stroke for a big, round sound.', 60, 120, 'fingers', 'pickingHand', 'fandango-in-e', [
    ['Am', null, '5.0 1.0 4.2 1.0 3.2 1.0', 'p m p m p m'],
    ['G', null, '6.3 1.0 5.2 1.0 4.0 1.0', 'p m p m p m'],
    ['F', null, '6.1 1.0 5.3 1.0 4.3 1.0', 'p m p m p m'],
    ['E', null, '6.0 1.0 5.2 1.0 4.2+3.1+2.0 -', 'p m p m pim -']], three),
  study('flamenco-rasgueado', 'Flamenco', 'Rasgueado, finger by finger', 'Flick a, m, then i outward across the strings, one finger for each note of the triplet. Then one firm i on the next beat, and rest.', 50, 90, 'fingers', 'pickingHand', 'tangos-in-a', [
    ['E', null, `${E} ${E} ${E} ${E} - - ${E} ${E} ${E} ${E} - -`, 'a m i i - - a m i i - -'],
    ['Fmaj7', null, `${F} ${F} ${F} ${F} - - ${F} ${F} ${F} ${F} - -`, 'a m i i - - a m i i - -'],
    ['E', null, `${E} ${E} ${E} ${E} - - ${E} - - - - -`, 'a m i i - - i - - - - -']], { shapes: true, per: 1 }),
  study('classical-arpeggio', 'Classical', 'Melody on top', 'The first note of each bar, and the ones played with a, make a tune. Bring them out and keep the notes in between soft.', 50, 100, 'fingers', 'pickingHand', 'circle-in-a-minor', [
    ['Am', null, '5.0+1.0 3.2 2.1 3.2 2.1 3.2', 'pa i m i m i'],
    ['Dm', null, '4.0+1.1 3.2 2.3 3.2 1.3 3.2', 'pa i m i a i'],
    ['E', null, '6.0+1.0 3.1 2.0 3.1 2.0 3.1', 'pa i m i m i'],
    ['Am', null, '5.0+2.1 3.2 4.2 3.2 5.0 -', 'pm i p i p -']], three),
  study('classical-voices', 'Classical', 'Two voices', 'Hold each bass note for two full beats while the melody moves above it. Hum the top line, then the bottom one.', 50, 90, 'fingers', 'pickingHand', null, [
    ['C', null, '5.3+2.1 2.3 4.2+1.0 2.3', 'pm i pa m'],
    ['Dm', 'F', '4.0+1.1 1.0 4.3+2.3 2.1', 'pa m pi m'],
    ['G', null, '6.3+2.0 2.1 5.2+2.3 2.0', 'pm i pm i'],
    ['C', null, '5.3+2.1 - - -', 'pm - - -']], four),
  study('classical-ode', 'Classical', 'Ode to Joy, with a bass', 'Beethoven\'s tune over one slow bass note in each bar. Let the bass ring all the way to the next bar line.', 60, 110, 'fingers', 'pickingHand', null, [
    ['C', null, '5.3+1.0 1.0 1.1 1.3', 'pa m a m'], ['G', null, '6.3+1.3 1.1 1.0 2.3', 'pa m a m'],
    ['C', null, '5.3+2.1 2.1 2.3 1.0', 'pm i m a'], ['G', null, '6.3+1.0 - - 2.3 2.3 - - -', 'pa - - i m - - -'],
    ['C', null, '5.3+1.0 1.0 1.1 1.3', 'pa m a m'], ['G', null, '6.3+1.3 1.1 1.0 2.3', 'pa m a m'],
    ['C', null, '5.3+2.1 2.1 2.3 1.0', 'pm i m a'], ['G', 'C', '6.3+2.3 - - 2.1 5.3+2.1 - - -', 'pm - - i pm - - -']], four),
];

const count = (t) => t.split(' ');
const TANGOS = { strokes: count('X - D U D - D U'), accents: [2, 4, 6], counts: count('1 & 2 & 3 & 4 &'), feel: 'tangos, strong on 2, 3 and 4' };
const FANDANGO = { strokes: count('D - D U D U'), accents: [0], counts: count('1 & 2 & 3 &'), beats: 3, feel: 'fandango, three beats to a bar' };
const PICKED = { strokes: count('p i m a m a m i'), accents: [], counts: count('1 & 2 & 3 & 4 &'), feel: 'picked, one finger to a string' };
export const STYLE_PROGRESSIONS = [
  { id: 'fandango-in-e', style: 'Flamenco', title: 'Fandango in E', key: 'E', note: 'opens bright in C, falls home to E', tempo: 110, pattern: FANDANGO, bars: count('C F C G7 C F E E') },
  { id: 'tangos-in-a', style: 'Flamenco', title: 'Tangos in A', key: 'A', note: 'the falling cadence, with A as home', tempo: 100, pattern: TANGOS, bars: count('Dm C Bb A Bb A Bb A') },
  { id: 'canon-in-d', style: 'Classical', title: 'Canon chords in D', key: 'D', note: 'the chords of Pachelbel\'s Canon', tempo: 70, pattern: PICKED, bars: count('D A Bm F#m G D G A') },
  { id: 'circle-in-a-minor', style: 'Classical', title: 'Circle in A minor', key: 'A', note: 'roots climb by fourths, then E7 leads home', tempo: 70, pattern: PICKED, bars: count('Am Dm G7 C F Dm E7 Am') },
];
