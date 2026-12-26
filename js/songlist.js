// Songs worth learning next: two per style, a gentler one and a step up. Names and advice only, never the music itself.
// `ready` is something in the app that teaches the same skill. `find` is how to recognise the song in the library.
export const SONG_IDEAS = [
  { style: 'Folk Fingerstyle', songs: [
    { title: 'Landslide', by: 'Fleetwood Mac', find: /landslide/i, why: 'Easy C shapes with a steady picking thumb. The whole verse is one pattern, so it comes together quickly. Capo at fret 3.', ready: ['exercise/17', 'Travis picking, step one'] },
    { title: 'Don\'t Think Twice, It\'s All Right', by: 'Bob Dylan', step: true, find: /think twice/i, why: 'The same thumb, faster, with the tune picked out on top. Capo at fret 4.', ready: ['lick/long-folk', 'Travis picking with a tune'] }] },
  { style: 'Blues', songs: [
    { title: 'Before You Accuse Me', by: 'Eric Clapton, from Unplugged', find: /accuse me/i, why: 'A 12-bar shuffle in E with short answers between the lines. Learn the rhythm first and add the answers later.', ready: ['exercise/23', 'Full 12-bar shuffle in E'] },
    { title: 'Hey Hey', by: 'Big Bill Broonzy, or Eric Clapton', step: true, find: /^hey,? hey/i, why: 'Thumb on one bass string while the fingers play the riff. It sounds like two guitars.', ready: ['exercise/28', 'Steady thumb blues'] }] },
  { style: 'Bluegrass', songs: [
    { title: 'Friend of the Devil', by: 'Grateful Dead', find: /friend of the devil/i, why: 'A bass run walks down from G under easy chords. Get the run steady first, then add the strums.', ready: ['lick/grass-g-to-c', 'Walk from G to C'] },
    { title: 'Shady Grove', by: 'Doc Watson', step: true, find: /shady grove/i, why: 'An old tune with a dark, minor sound. Learn the melody slowly with strict down and up picking, then let the speed come.', ready: ['exercise/35', 'Alternate picking in G'] }] },
  { style: 'Flamenco', songs: [
    { title: 'Malagueña', by: 'Traditional', find: /malague/i, why: 'A thumb melody under a ringing open string. Look for a simple traditional version, not the big concert piece.', ready: ['lick/flamenco-thumb', 'Thumb tune, falling to E'] },
    { title: 'Farruca', by: 'Sabicas, or traditional', step: true, find: /farruca/i, why: 'Slow and dramatic, in A minor, with pauses and strong strums. Learn it a few bars at a time.', ready: ['lick/flamenco-rasgueado', 'Rasgueado, finger by finger'] }] },
  { style: 'Classical', songs: [
    { title: 'Spanish Romance', by: 'Anonymous', find: /romance|romanza/i, why: 'A tune on string 1 over one repeated pattern. The first half is friendly. The second half has long barres.', ready: ['lick/classical-arpeggio', 'Melody on top'] },
    { title: 'Study in B minor, Op. 35 No. 22', by: 'Fernando Sor', step: true, find: /sor\b.*(b minor|35)|(b minor|35).*sor\b/i, why: 'Slow and beautiful, with a melody hidden inside the picking. Good for holding shapes and letting notes ring.', ready: ['lick/long-classical', 'Prelude in A minor'] }] },
];
