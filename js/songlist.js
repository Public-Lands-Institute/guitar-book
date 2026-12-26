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
    { title: 'Wildwood Flower', by: 'The Carter Family', find: /wildwood/i, why: 'The tune is on the low strings with strums in between, all in easy open chords.', ready: ['exercise/34', 'Melody in the bass'] },
    { title: 'Whiskey Before Breakfast', by: 'Traditional', step: true, find: /whisk(e)?y before/i, why: 'A fiddle tune in D, with eighth notes nearly all the way. Start very slowly and let the speed come.', ready: ['exercise/35', 'Alternate picking in G'] }] },
  { style: 'Flamenco', songs: [
    { title: 'Malagueña', by: 'Traditional', find: /malague/i, why: 'A thumb melody under a ringing open string. Look for a simple traditional version, not the big concert piece.', ready: ['lick/flamenco-thumb', 'Thumb tune, falling to E'] },
    { title: 'Entre dos aguas', by: 'Paco de Lucía', step: true, find: /entre dos/i, why: 'A famous rumba and a big step up. Learn only the opening theme at first.', ready: ['progression/andalusian-cadence', 'The rumba strum'] }] },
  { style: 'Classical', songs: [
    { title: 'Spanish Romance', by: 'Anonymous', find: /romance|romanza/i, why: 'A tune on string 1 over one repeated pattern. The first half is friendly. The second half has long barres.', ready: ['lick/classical-arpeggio', 'Melody on top'] },
    { title: 'Study in B minor, Op. 35 No. 22', by: 'Fernando Sor', step: true, find: /sor\b.*(b minor|35)|(b minor|35).*sor\b/i, why: 'Slow and beautiful, with a melody hidden inside the picking. Good for holding shapes and letting notes ring.', ready: ['lick/long-classical', 'Prelude in A minor'] }] },
];
