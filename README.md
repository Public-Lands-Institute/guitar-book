# Guitar Book

A guitar practice app for the iPad: chords, scales, 41 exercises with playable tab, progressions, and a practice plan of core tasks with reviews. It is plain HTML, CSS and JavaScript with no build step, and it works offline after the first visit.

## Try it on a computer

    python3 -m http.server 8000

Then open http://localhost:8000

## Files

- `data/book-data.json`: all the music
- `js/data.js`: loads the music, plus the book's text and key tables
- `js/music.js`: note names, chord shapes and timing
- `js/pluck.js`, `js/audio.js`: the guitar sound and the playback clock
- `js/review.js`: statuses, review dates and the Today card
- `js/store.js`: saves progress on the device
- `js/backup.js`: saves and loads one backup file with progress and PDFs
- `js/draw.js`: chord boxes, fretboards and tab
- `js/player.js`, `js/ui.js`, `js/screens/`, `js/app.js`: what you see
- `js/styles.js`: flamenco and classical exercises and progressions written for the app
- `js/dynamics.js`: which notes play louder or softer, to match each tip
- `js/licks.js`: fifteen practice licks written for the app, separate from the book's own music
- `js/library.js`, `js/screens/songs.js`: your own PDFs. They are stored only on the device. Never add PDFs to this repository.
- `js/genres.js`: works out genre, subgenre and songbook labels from a title and artist
- `js/songlist.js`: suggested songs to learn, names and advice only
- `js/tabreader.js`: reads guitar tab out of a PDF so it can be played, on the device
- `vendor/pdfjs`: PDF.js by Mozilla, Apache License 2.0
- `sw.js`: offline copy and automatic updates. Add any new file to the list at the top.

Fonts: Archivo Black and Roboto Condensed, under the SIL Open Font License (see `fonts`).
