// Licks written for this app, not from the printed book: two short ones per style, then one longer one per style. Few on purpose.
// Notes are string.fret, joined by + when played together. A dash lets the last notes ring.
// Labels sit under the notes. In slurs, h is a hammer-on, p a pull-off and s a slide, with the slot each one starts from.
const TYPES = { h: 'hammer-on', p: 'pull-off', s: 'slide' };
const list = (t) => t.trim().split(/\s+/).map((x) => (x === '-' ? null : x));
function bar([chord, secondChord, notes, labels, slurs = ''], { swing = false, beats = 4 }) {
  const slots = list(notes).map((x) => (x ? x.split('+').map((n) => { const [string, fret] = n.split('.').map(Number); return { string, fret }; }) : []));
  return { chord, secondChord, beats, slots: slots.length, swing, notes: slots, labels: list(labels),
    techniques: slurs ? slurs.split(' ').map((s) => ({ fromSlot: Number(s.slice(1)), toSlot: Number(s.slice(1)) + 1, type: TYPES[s[0]] })) : [] };
}
const lick = (id, style, title, tip, tempoMin, tempoMax, tool, labelKind, over, bars, more = {}) => ({
  id, style, title, tip, tempoMin, tempoMax, tool, labelKind, over, timeSignature: more.time || '4/4', barsPerLine: more.per || 2, showShapes: !!more.shapes, long: !!more.long, bars: bars.map((b) => bar(b, more)) });

export const study = lick;

export const LICK_STYLES = [
  { title: 'Blues', sub: 'Swing the eighth notes: long, short' },
  { title: 'Bluegrass', sub: 'Even eighth notes, down on the beat and up between' },
  { title: 'Folk Fingerstyle', sub: 'Hold the chord and let everything ring' },
  { title: 'Flamenco', sub: 'Everything falls toward E, which is home' },
  { title: 'Classical', sub: 'Slow, even and singing' },
];
export const LICKS = [
  lick('blues-open-e', 'Blues', 'Open E answer', 'The hammer-on from G to G# is the whole blues sound in two notes. Finish on the low E and let it ring.', 60, 100, 'pick', 'pickStrokes', '12-bar-blues-in-e', [
    ['E7', null, '3.0 3.1 2.0 2.3 1.0 2.3 2.0 3.0', 'd - d u d u d u', 'h0'],
    ['E7', null, '3.2 3.0 4.2 4.0 4.2 - 6.0 -', 'd - d u d - d -', 'p0']], { swing: true }),
  lick('blues-sweet-a', 'Blues', 'Sweet and sour in A', 'Fret 6 on string 3 is C#, the sweet note. The C one fret lower is the sour one. Hear the first turn into the second.', 60, 100, 'pick', 'leftHandFingers', '12-bar-blues-in-a', [
    ['A7', null, '3.5 3.6 2.5 1.5 2.8 2.5 3.7 3.5', '1 2 1 1 4 1 3 1', 'h0'],
    ['A7', null, '3.7 3.5 4.7 4.5 4.7 - - -', '3 1 3 1 3 - - -', 'p0']], { swing: true }),
  lick('grass-g-to-c', 'Bluegrass', 'Walk from G to C', 'A bass run that carries you into the next chord. Land on the C exactly on beat 1, then strum.', 70, 130, 'pick', 'pickStrokes', '16-bars-in-g', [
    ['G', null, '6.3 5.0 5.1 5.2 4.0 5.2 5.0 5.2', 'd u d - d u d u', 'h2'],
    ['C', null, '5.3 - 3.0+2.1+1.0 - 4.2 - 3.0+2.1+1.0 -', 'd - d - d - d -']]),
  lick('grass-g-fall', 'Bluegrass', 'Up and tumble down', 'Climb to the high G, then fall all the way to the low one. It fits the end of almost any line in G.', 70, 130, 'pick', 'pickStrokes', '16-bars-in-g', [
    ['G', null, '2.0 2.3 1.0 1.3 1.0 2.3 2.0 3.2', 'd u d u d u d u'],
    ['G', null, '3.0 4.2 4.0 5.2 6.3 - - -', 'd u d u d - - -']]),
  lick('folk-c-hammer', 'Folk Fingerstyle', 'Hammer inside a C chord', 'Lift the middle finger, play string 4 open, then hammer it back down. The rest of the chord stays put.', 50, 100, 'fingers', 'pickingHand', 'folk-and-country', [
    ['C', null, '5.3+2.1 3.0 4.0 4.2 5.3 3.0 4.2 1.0', 'pm i p - p i p a', 'h2'],
    ['C', null, '5.3+1.0 3.0 4.2 2.1 5.3 - - -', 'pa i p m p - - -']], { shapes: true }),
  lick('folk-c-walk', 'Folk Fingerstyle', 'Walk down from C to Am', 'The thumb steps down C, B, A while the fingers keep rolling. You will hear this move in a great many folk songs.', 50, 100, 'fingers', 'pickingHand', 'doo-wop', [
    ['C', 'G/B', '5.3+1.0 3.0 4.2 2.1 5.2+1.3 3.0 4.0 2.0', 'pa i p m pa i p m'],
    ['Am', null, '5.0+1.0 3.2 4.2 2.1 5.0 - - -', 'pa i p m p - - -']], { shapes: true }),
  lick('spanish-fall', 'Flamenco', 'Falling home to E', 'Alternate i and m all the way down. Lean on the F in bar 2, then let it melt into E.', 60, 110, 'fingers', 'pickingHand', 'andalusian-cadence', [
    ['F', null, '1.1 1.0 2.3 2.1 2.3 2.1 2.0 3.2', 'i m i m i m i m'],
    ['E', null, '3.1 3.2 3.1 4.3 4.2 - 4.2+3.1+2.0+1.0 -', 'i m i m i - - -']]),
  lick('spanish-thumb', 'Flamenco', 'Thumb melody, ringing E', 'The tune is all in the thumb. Keep the open string 1 much quieter, like a drone behind it.', 60, 120, 'fingers', 'pickingHand', 'andalusian-cadence', [
    ['Am', null, '5.0 1.0 5.2 1.0 5.3 1.0 5.2 1.0', 'p m p m p m p m'],
    [null, null, '5.0 1.0 6.3 1.0 6.1 1.0 6.0 -', 'p m p m p m p -']]),
  lick('classical-sixths', 'Classical', 'Singing sixths', 'Two voices moving together. Keep a finger on string 3 as a guide, and pluck each pair as one sound.', 50, 90, 'fingers', 'pickingHand', null, [
    ['C', null, '3.0+1.0 - 3.2+1.1 - 3.4+1.3 - 3.2+1.1 -', 'ia - ia - ia - ia -'],
    ['C', null, '3.0+1.0 - 4.3+2.3 - 5.3+4.2+2.1 - - -', 'ia - im - pim - - -']]),
  lick('classical-cadence', 'Classical', 'A minor, coming to rest', 'A melody over a slow bass. The G# leans hard toward A, so make the last note softer, like a breath out.', 45, 80, 'fingers', 'pickingHand', null, [
    ['Am', null, '5.0+1.0 2.3 2.1 2.3 5.0+2.1 2.0 3.2 2.0', 'pm i m i pm - i m', 'p4'],
    ['E', 'Am', '6.0+3.1 2.0 2.3 2.0 5.0+3.2 - - -', 'pi m i m pi - - -']]),
  // Longer ones: four bars each, one per style.
  lick('long-blues', 'Blues', 'Four bars of blues in A', 'It fits the first four bars of the 12-bar in A, chord for chord. Listen for F# in bar 2: that is the note that says D7.', 55, 100, 'pick', 'leftHandFingers', '12-bar-blues-in-a', [
    ['A7', null, '3.5 3.6 2.5 1.5 1.8 1.5 2.8 2.5', '1 2 1 1 4 1 4 1', 'h0 p4'],
    ['D7', null, '2.7 2.5 3.7 3.5 4.7 3.5 3.7 2.5', '3 1 3 1 3 1 3 1', 'p0'],
    ['A7', null, '3.7 3.5 4.7 3.5 3.6 - 2.5 -', '3 1 3 1 2 - 1 -', 'p0 h3'],
    ['A7', null, '3.5 3.6 2.5 3.5 4.7 - - -', '1 2 1 1 3 - - -', 'h0']], { swing: true, long: true }),
  lick('long-grass', 'Bluegrass', 'Break over G, C, D, G', 'Eighth notes all the way, with a new chord in every bar. It ends on the famous G run, so learn bar 4 first.', 65, 130, 'pick', 'pickStrokes', 'folk-and-country', [
    ['G', null, '3.0 3.2 2.0 2.3 1.0 1.3 1.0 2.3', 'd u d u d u d u'],
    ['C', null, '2.1 2.3 1.0 2.3 2.1 3.2 3.0 4.2', 'd u d u d u d u'],
    ['D', null, '4.0 4.2 4.4 3.0 3.2 3.0 4.4 4.2', 'd u d u d u d u'],
    ['G', null, '6.3 5.0 5.1 5.2 4.0 4.2 3.0 -', 'd u d - d u d -', 'h2']], { long: true }),
  lick('long-folk', 'Folk Fingerstyle', 'Travis picking with a tune', 'The thumb never stops: one bass note on every beat. Get that going by itself, then add the fingers one bar at a time.', 50, 100, 'fingers', 'pickingHand', 'doo-wop', [
    ['C', null, '5.3+1.0 3.0 4.0 4.2 5.3 1.0 4.2 2.1', 'pa i p - p a p m', 'h2'],
    ['Am', null, '5.0+2.1 3.2 4.2 1.0 5.0 2.1 4.2 3.2', 'pm i p a p m p i'],
    ['F', null, '6.1+1.1 3.2 4.3 2.1 6.1 1.1 4.3 2.1', 'pa i p m p a p m'],
    ['G', null, '6.3+1.3 3.0 4.0 2.0 6.3 2.0 4.0 3.0', 'pa i p m p m p i']], { shapes: true, long: true }),
  lick('long-flamenco', 'Flamenco', 'Falseta down the cadence', 'Each bar starts one step lower than the last, all the way home to E. Pinch the first two notes, then run with the fingers.', 55, 110, 'fingers', 'pickingHand', 'andalusian-cadence', [
    ['Am', null, '5.0+1.5 1.3 1.1 1.0 2.3 1.0 2.1 1.0', 'pa m i m i m i m'],
    ['G', null, '6.3+1.3 1.1 1.0 2.3 2.1 2.3 2.0 2.3', 'pa m i m i m i m'],
    ['F', null, '4.3+1.1 1.0 2.3 2.1 2.0 2.1 3.2 2.1', 'pa m i m i m i m'],
    ['E', null, '6.0+3.1 3.2 3.1 4.3 4.2 - 6.0+5.2+4.2+3.1+2.0+1.0 -', 'pi - - m i - - -', 'h0 p1']], { long: true }),
  lick('long-classical', 'Classical', 'Prelude in A minor', 'Hold each shape as long as you can so the notes overlap. Let the top line sing and keep the inside notes soft.', 45, 85, 'fingers', 'pickingHand', 'circle-in-a-minor', [
    ['Am', null, '5.0+1.0 3.2 2.1 3.2 4.2+1.5 3.2 2.1 1.3', 'pa i m i pa i m a'],
    ['Dm', null, '4.0+1.1 3.2 2.3 3.2 4.3+1.1 3.2 2.3 1.0', 'pa i m i pa i m a'],
    ['G7', null, '6.3+2.3 3.0 2.0 3.0 5.2+2.3 3.0 2.0 1.1', 'pa i m i pa i m a'],
    ['C', null, '5.3+1.0 3.0 2.1 3.0 5.3+4.2+3.0+2.1 - - -', 'pa i m i pima - - -']], { long: true }),
];
export const lickById = (id) => LICKS.find((l) => l.id === id);
