// All the drawings, as SVG text: chord boxes, fretboards, tab, strumming arrows, picks and the rosette.
import { pretty, chordNotes, midiOf, slotBeat, scaleRun } from './music.js';

const INK = '#1A1A1A', TEAL = '#0E5A68', GRAY = '#5C5C5C';
const T = (x, y, text, cls = '', more = '') => `<text x="${x}" y="${y}" class="${cls}" ${more}>${text}</text>`;
const L = (x1, y1, x2, y2, w = 1, c = INK) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function chordBox(name, shape) {
  const { frets, fingers } = shape, notes = chordNotes(name, frets);
  const used = frets.filter((f) => f), max = Math.max(...used), low = Math.min(...used);
  const start = max <= 4 ? 1 : low, rows = Math.max(4, max - start + 1);
  const x0 = 20, y0 = 26, dx = 20, dy = 22, X = (i) => x0 + i * dx, Y = (f) => y0 + (f - start + 0.5) * dy;
  let s = '';
  for (let r = 0; r <= rows; r++) s += L(x0, y0 + r * dy, X(5), y0 + r * dy, 1.3);
  for (let i = 0; i < 6; i++) s += L(X(i), y0, X(i), y0 + rows * dy, 1.3);
  if (start === 1) s += `<rect x="${x0 - 1}" y="${y0 - 4}" width="${5 * dx + 2}" height="5" fill="${INK}"/>`;
  else s += T(X(5) + 13, Y(start) + 5, start + 'fr', 'cb-fr');
  frets.forEach((f, i) => {
    if (f === null) s += `<path d="M${X(i) - 4} 10l8 8m0-8l-8 8" stroke="${INK}" stroke-width="1.8"/>`;
    if (f === 0) s += `<circle cx="${X(i)}" cy="14" r="4.3" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  });
  // One finger on several strings at the same fret is a barre.
  for (const n of ['1', '2', '3', '4']) {
    const on = frets.map((f, i) => (f && fingers[i] === n ? i : -1)).filter((i) => i >= 0);
    if (on.length > 1) s += `<rect x="${X(on[0])}" y="${Y(frets[on[0]]) - 7}" width="${(on[on.length - 1] - on[0]) * dx}" height="14" fill="${INK}"/>`;
  }
  frets.forEach((f, i) => {
    if (f) s += `<circle cx="${X(i)}" cy="${Y(f)}" r="9" fill="${notes[i].root ? TEAL : INK}"/>` + T(X(i), Y(f) + 5.1, fingers[i], 'cb-num');
    if (notes[i]) s += T(X(i), y0 + rows * dy + 17, pretty(notes[i].name), notes[i].root ? 'cb-note root' : 'cb-note');
  });
  // "10fr" and up need more room on the right than "5fr", so the view moves over a little.
  return `<svg class="chordbox" viewBox="${start > 9 ? 6 : 0} 0 154 ${y0 + rows * dy + 24}" aria-hidden="true">${s}</svg>`;
}

// Horizontal fretboard, low E at the bottom. Every note is a tap target.
export function fretboard({ positions, firstFret, lastFret, wide = false, title = '' }) {
  const open = firstFret <= 0, f0 = open ? 1 : firstFret, cols = lastFret - f0 + 1;
  const W = wide ? 1000 : 500, x0 = 46, dx = (W - x0 - 8) / cols, dy = wide ? 42 : 34, y0 = 22, r = wide ? 17 : 14.5;
  const X = (f) => (f === 0 ? x0 - 24 : x0 + (f - f0 + 0.5) * dx), Y = (st) => y0 + (st - 1) * dy, H = y0 + 5 * dy;
  let s = '';
  for (let f = f0; f <= lastFret; f++) {
    const dots = f % 12 === 0 ? [1.5, 3.5] : [3, 5, 7, 9].includes(f % 12) ? [2.5] : [];
    for (const d of dots) s += `<circle cx="${X(f)}" cy="${y0 + d * dy}" r="6" fill="#CFCFCF"/>`;
    if (!wide || dots.length || f === 1) s += T(X(f), H + 36, f, 'fb-fret');
    s += L(x0 + (f - f0 + 1) * dx, y0, x0 + (f - f0 + 1) * dx, H, 1.3);
  }
  for (let st = 1; st <= 6; st++) s += L(x0, Y(st), W - 8, Y(st), 1 + st * 0.22);
  s += L(x0, y0, x0, H, open ? 6 : 1.3);
  positions.forEach((p) => {
    const label = pretty(p.label);
    s += `<g class="fb-n${p.root ? ' root' : ''}" data-act="note" data-string="${p.string}" data-fret="${p.fret}"><circle cx="${X(p.fret)}" cy="${Y(p.string)}" r="${Math.min(dx, dy) / 2 + 2}" fill="transparent"/><circle class="d" cx="${X(p.fret)}" cy="${Y(p.string)}" r="${r}"/>${T(X(p.fret), Y(p.string) + 5.5, label, label.length > 1 ? 'fb-l two' : 'fb-l')}</g>`;
  });
  return `<svg class="fretboard" viewBox="0 0 ${W} ${H + 44}" role="img" aria-label="${esc(title)} on the fretboard">${s}</svg>`;
}
export function naturalMap() {
  const names = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' }, out = [];
  for (let st = 6; st >= 1; st--) for (let f = 0; f <= 12; f++) { const n = names[midiOf(st, f) % 12]; if (n) out.push({ string: st, fret: f, label: n, root: n === 'C' }); }
  return out;
}
export function pentatonicMap() { return naturalMap().filter((p) => 'ACDEG'.includes(p.label)).map((p) => ({ ...p, root: p.label === 'A' })); }

const staff = (x0, x1, y, gap) => { let s = ''; for (let i = 0; i < 6; i++) s += L(x0, y + i * gap, x1, y + i * gap, 1.1, '#8A8A8A'); return s; };
const clef = (y, gap) => ['T', 'A', 'B'].map((c, i) => T(17, y + gap * (1.35 + i * 1.3), c, 'tab-clef', `style="font-size:${gap * 0.82}px"`)).join('');

export function scaleTab(scale) {
  const run = scaleRun(scale), W = 500, g = 15, y0 = 12, step = (W - 66) / run.length;
  let s = staff(1, W - 1, y0, g) + L(1, y0, 1, y0 + 5 * g, 1.3) + L(W - 1, y0, W - 1, y0 + 5 * g, 1.3) + clef(y0, g), prev = null;
  run.forEach((p, i) => {
    const x = 48 + step * i + (p.string !== prev ? 0 : 0), y = y0 + (p.string - 1) * g, w = String(p.fret).length > 1 ? 24 : 14; prev = p.string;
    s += `<g class="st-n" data-i="${i}"><rect x="${x - w / 2}" y="${y - 8}" width="${w}" height="16" rx="7" fill="#fff"/>${T(x, y + 6, p.fret, p.root ? 'st-d root' : 'st-d')}</g>`;
  });
  return `<svg class="scaletab" viewBox="0 0 ${W} ${y0 + 5 * g + 12}" aria-hidden="true">${s}</svg>`;
}

// Exercise tab. Redraws itself to fit the width it is given.
export class TabView {
  constructor(el, ex, { big = false, linkFor }) {
    Object.assign(this, { el, ex, big, linkFor });
    this.range = null; this.at = null; this.pick = null;
    el.classList.add('tab');
    this.draw();
    this.watch = new ResizeObserver(() => requestAnimationFrame(() => { if (Math.abs(el.clientWidth - this.width) > 1) this.draw(); }));
    this.watch.observe(el);
  }
  destroy() { this.watch.disconnect(); }
  perLine(width, size) {
    const slots = this.ex.bars[0].slots, need = Math.max(4, Math.min(slots, 8)) * size * 1.03 + 36 * (size / 26);
    const n = this.ex.barsPerLine, fits = Math.floor((width - 44) / need);
    for (const c of n === 3 ? [3, 1] : [n, 4, 2, 1]) if (c <= n && c <= fits) return c;
    return 1;
  }
  draw() {
    const width = this.width = this.el.clientWidth;
    if (!width) return;
    const want = this.big ? 34 : 26, per = this.perLine(width, want);
    this.lines = [];
    let html = '';
    for (let a = 0; a < this.ex.bars.length; a += per) { html += this.line(a, Math.min(a + per, this.ex.bars.length), per, width, want); }
    this.el.innerHTML = html;
    this.groups = new Map([...this.el.querySelectorAll('.tn')].map((g) => [g.dataset.k, g]));
    this.cols = new Map([...this.el.querySelectorAll('.tcol')].map((g) => [g.dataset.c, g]));
    this.barEls = [...this.el.querySelectorAll('.tb')];
    this.paint();
  }
  line(from, to, per, width, want) {
    const bars = this.ex.bars.slice(from, to), left = 40, right = width - 1.5;
    const barW = (right - left) / per, padL = Math.min(30, barW * 0.12), padR = 8;
    const slotW = (b) => (barW - padL - padR) / b.slots;
    const size = Math.min(want, slotW(bars[0]) * 1.45), gap = Math.max(want * 0.86, 20);
    const small = Math.max(17, size * 0.8), chordSize = this.big ? 27 : 22;
    const arcs = bars.some((b) => (b.techniques || []).length), top = chordSize + 18 + (arcs ? small + 14 : 10);
    const Y = (st) => top + (st - 1) * gap, low = Y(6), stem = low + 14, stemEnd = stem + 24;
    const rows = Math.max(0, ...bars.flatMap((b) => (b.labels || []).map((l) => (l ? l.length : 0))));
    const height = stemEnd + 12 + rows * (small + 1) + 8, end = left + barW * bars.length;
    let back = '', s = staff(1.5, end, top, gap) + L(1.5, top, 1.5, low, 1.6) + clef(top, gap), front = '';
    bars.forEach((b, k) => {
      const n = from + k, bx = left + k * barW, w = slotW(b), X = (i) => bx + padL + (i + 0.5) * w - w * 0.15;
      back += `<g class="tb" data-act="bar" data-bar="${n}" role="button" tabindex="0" aria-label="${esc(b.about || `Play from bar ${n + 1}`)}"><rect class="tb-bg" x="${bx + 1}" y="${chordSize + 12}" width="${barW - 2}" height="${height - chordSize - 14}" rx="16"/></g>`;
      s += L(bx + barW, top, bx + barW, low, 1.8);
      b.notes.forEach((notes, i) => {
        if (!notes.length) return;
        const cw = Math.min(Math.max(size * 1.25, 30), w * 0.96, 2 * (X(i) - bx - 2));
        back += `<rect class="tcol" data-c="${n}.${i}" x="${X(i) - cw / 2}" y="${top - gap * 0.55}" width="${cw}" height="${low - top + gap * 1.1}" rx="${cw / 3}"/>`;
        s += `<g class="tn" data-k="${n}.${i}">`;
        for (const m of notes) {
          const tw = size * (m.fret > 9 ? 1.08 : 0.6) + 3;
          s += `<rect x="${X(i) - tw / 2}" y="${Y(m.string) - gap * 0.46}" width="${tw}" height="${gap * 0.92}" rx="${gap * 0.4}"/>` + T(X(i), Y(m.string) + size * 0.36, m.fret, 'td', `style="font-size:${size}px"`);
        }
        const label = b.labels && b.labels[i];
        if (label) [...label].reverse().forEach((c, r) => { s += T(X(i), stemEnd + small + 2 + r * (small + 1), c, 'tl', `style="font-size:${small}px"`); });
        s += '</g>';
      });
      // Stems, joined by a beam inside each beat.
      const perBeat = b.slots / b.beats;
      for (let q = 0; q < b.slots; q += perBeat) {
        const on = []; for (let i = q; i < q + perBeat; i++) if (b.notes[i].length) on.push(i);
        for (const i of on) s += L(X(i), stem, X(i), stemEnd, 1.6);
        if (on.length > 1) for (let d = 0; d < (perBeat === 4 ? 2 : 1); d++) s += `<rect x="${X(on[0]) - 0.8}" y="${stemEnd - 2 - d * 7}" width="${X(on[on.length - 1]) - X(on[0]) + 1.6}" height="4" fill="${INK}"/>`;
      }
      for (const t of b.techniques || []) {
        const st = b.notes[t.toSlot][0].string, x1 = X(t.fromSlot), x2 = X(t.toSlot);
        const y = Y(Math.min(...[t.fromSlot, t.toSlot].flatMap((i) => b.notes[i].map((m) => m.string)))) - gap * 0.52, letter = { 'hammer-on': 'h', 'pull-off': 'p', slide: 's' }[t.type];
        s += `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - 16} ${x2} ${y}" fill="none" stroke="${INK}" stroke-width="1.8" data-string="${st}"/>` + T((x1 + x2) / 2, y - 11, letter, 'tl tech', `style="font-size:${small}px"`);
      }
      const name = (label, x) => {
        const link = this.linkFor(label), tw = Math.max(44, label.length * chordSize * 0.72);
        front += `<a href="${link}" data-ref="1" aria-label="Show ${esc(pretty(label))}"><rect x="${x - 10}" y="0" width="${tw + 10}" height="${Math.max(44, chordSize + 12)}" fill="transparent"/>${T(x, chordSize + 2, esc(pretty(label)), 'tc', `style="font-size:${chordSize}px"`)}</a>`;
      };
      if (b.chord) name(b.chord, X(0) - size * 0.3);
      if (b.secondChord) name(b.secondChord, X(b.slots / 2) - size * 0.3);
    });
    return `<svg class="tab-line" data-from="${from}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${back}<g class="tab-ink">${s}</g>${front}</svg>`;
  }
  paint() {
    this.el.querySelectorAll('.on').forEach((g) => g.classList.remove('on'));
    this.barEls.forEach((g, i) => {
      g.classList.toggle('sel', !!this.range && i >= this.range[0] && i <= this.range[1]);
      g.classList.toggle('cur', !!this.at && this.at[0] === i);
      g.classList.toggle('picked', this.pick === i);
    });
    if (this.at) for (const m of [this.groups, this.cols]) m.get(this.at.join('.'))?.classList.add('on');
  }
  mark(bar, slot, sound) {
    const moved = !this.at || this.at[0] !== bar;
    if (!sound) { if (moved) { this.at = [bar, -1]; this.paint(); } } else { this.at = [bar, slot]; this.paint(); }
    if (moved) return this.lineOf(bar);
    return null;
  }
  lineOf(bar) { return this.barEls[bar]?.closest('svg'); }
  clear() { this.at = null; this.paint(); }
  setRange(range, pick = null) { this.range = range; this.pick = pick; this.paint(); }
}

export function strumRow(p) {
  const n = p.strokes.length, w = n > 8 ? 34 : 48, W = n * w;
  let s = '';
  p.strokes.forEach((k, i) => {
    const x = (i + 0.5) * w, loud = p.accents.includes(i), c = loud ? TEAL : INK, main = /\d/.test(p.counts[i]);
    let a = '';
    if (k === 'D') a = L(x, 8, x, 46, 4, c) + `<path d="M${x - 8} 40h16l-8 14z" fill="${c}"/>`;
    if (k === 'U') a = L(x, 16, x, 54, 4, c) + `<path d="M${x - 8} 22h16l-8-14z" fill="${c}"/>`;
    if ('BXpima'.includes(k)) a = T(x, 41, k, 'sr-b');
    s += `<g class="sr" data-s="${i}"><rect x="${x - w / 2 + 2}" y="0" width="${w - 4}" height="88" rx="16"/>${a}${T(x, 80, p.counts[i], main ? 'sr-c main' : 'sr-c')}</g>`;
  });
  return `<svg class="strumrow" viewBox="0 0 ${W} 88" style="max-width:${W * 1.25}px" role="img" aria-label="Strumming pattern">${s}</svg>`;
}

export function pickMark(tool, words = true) {
  if (tool === 'fingers') return '';
  const text = tool === 'pick' ? 'PICK' : 'PICK OR FINGERS';
  return `<span class="pick"><svg viewBox="0 0 24 26" width="24" height="26" ${words ? 'aria-hidden="true"' : `role="img" aria-label="${text.toLowerCase()}"`}><path d="M12 1.6C17 1.6 22.4 3 22.4 6.200c0 6-6.600 17.800-10.400 17.800S1.600 12.200 1.600 6.200C1.600 3 7 1.600 12 1.600z" fill="${tool === 'pick' ? '#E9AE2E' : '#fff'}" stroke="${INK}" stroke-width="1.8"/></svg>${words ? text : ''}</span>`;
}

export function statusIcon(st) {
  const c = `<circle cx="13" cy="13" r="10.5" fill="${st === 'complete' ? TEAL : '#fff'}" stroke="${st === 'new' ? '#8A8A8A' : TEAL}" stroke-width="2"/>`;
  const extra = st === 'learning' ? '<path d="M13 5a8 8 0 0 1 0 16z" fill="#E9AE2E"/>' : st === 'complete' ? '<path d="M8 13.500l3.500 3.500 7-8" fill="none" stroke="#fff" stroke-width="2.6"/>' : '';
  return `<svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">${c}${extra}</svg>`;
}

export function rosette() {
  let s = `<circle r="258" fill="#E9AE2E"/><circle r="247" fill="${TEAL}"/><circle r="238" fill="#F6EBD0"/><circle r="215" fill="${TEAL}"/><circle r="212" fill="#E9AE2E"/><circle r="205" fill="#0A2E35"/>`;
  for (let i = 0; i < 60; i++) s += `<rect x="-6" y="-6" width="12" height="12" fill="${i % 2 ? '#BF4F2C' : TEAL}" transform="rotate(${i * 6}) translate(0 -226.500) rotate(45)"/>`;
  [[-83, 4.4], [-50, 3.8], [-17, 3.2], [17, 2.6], [50, 2], [83, 1.4]].forEach(([x, w]) => { s += L(x, -900, x, 900, w, '#F6EBD0'); });
  return `<svg class="rosette" viewBox="-270 -270 540 540" aria-hidden="true">${s}</svg>`;
}
export { INK, TEAL, GRAY, slotBeat };
