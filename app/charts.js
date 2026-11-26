// Small SVG chart builders. Each takes plain data and returns an SVG string, so pages stay
// readable and every chart is drawn from the same numbers the tables show. No library, no network.

const NAVY = '#14324f';
const TEAL = '#0e7a6b';
const AMBER = '#c98a1b';
const SLATE = '#5b6b7a';
const GRID = '#dfe5ea';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  return Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
}

// A line chart over years. series: { years, values, label, unit }.
export function lineChart({ years, values, label, unit, color = TEAL, width = 640, height = 260 }) {
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.12;
  const hi = max + (max - min) * 0.12;
  const x = (i) => padL + (i / (years.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const ticks = niceTicks(lo, hi, 4);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${fmtTick(t)}${unit}</text>`,
    )
    .join('');
  const labels = years
    .filter((_, i) => i % 2 === 0)
    .map((yr, k, arr) => {
      const i = years.indexOf(yr);
      return `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${yr}</text>`;
    })
    .join('');
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values
    .map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="${color}"/>`)
    .join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(label)}" class="chart">
  ${grid}
  <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
  ${labels}
  <text x="${width - padR}" y="${y(last) - 10}" text-anchor="end" font-size="13" font-weight="700" fill="${NAVY}">${last}${unit}</text>
</svg>`;
}

// Horizontal bars with labels on the left and values on the right.
export function barChart({ rows, unit = '', color = NAVY, width = 640, barH = 26, gap = 10 }) {
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 150;
  const valueW = 64;
  const height = rows.length * (barH + gap) + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * (barH + gap);
      const w = ((r.value / max) * (width - labelW - valueW - 12)).toFixed(1);
      return `<text x="0" y="${y + barH / 2 + 4}" font-size="13" fill="${NAVY}">${escape(r.label)}</text>
  <rect x="${labelW}" y="${y}" width="${w}" height="${barH}" rx="3" fill="${r.color || color}"/>
  <text x="${labelW + Number(w) + 8}" y="${y + barH / 2 + 4}" font-size="13" font-weight="700" fill="${NAVY}">${r.value}${unit}</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
  ${bars}
</svg>`;
}

// A population pyramid: male bars extend left from the centre, female bars right.
export function pyramid({ bands, width = 640 }) {
  const rowH = 15;
  const height = bands.length * rowH + 34;
  const max = Math.max(...bands.map((b) => Math.max(b.male, b.female)));
  const centre = width / 2;
  const half = (width - 90) / 2;
  const rows = bands
    .map((b, i) => {
      const y = 30 + i * rowH;
      const mw = ((b.male / max) * half).toFixed(1);
      const fw = ((b.female / max) * half).toFixed(1);
      return `<text x="${centre}" y="${y + 11}" text-anchor="middle" font-size="10.5" fill="${NAVY}">${b.band}</text>
  <rect x="${centre - 44 - Number(mw)}" y="${y}" width="${mw}" height="12" fill="${NAVY}"/>
  <rect x="${centre + 44}" y="${y}" width="${fw}" height="12" fill="${TEAL}"/>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid of Velmora, 2025" class="chart">
  <text x="${centre - 44}" y="14" text-anchor="end" font-size="12" font-weight="700" fill="${NAVY}">Male</text>
  <text x="${centre + 44}" y="14" font-size="12" font-weight="700" fill="${TEAL}">Female</text>
  ${rows}
  <text x="8" y="${height - 4}" font-size="11" fill="${SLATE}">Share of the total population, %. Source: VNSO Population Estimates 2025.</text>
</svg>`;
}

// A stacked share bar: one row per item, a bar filled to its share of 100%.
export function shareBars({ rows, width = 640, barH = 22, gap = 12 }) {
  const height = rows.length * (barH + gap) + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * (barH + gap);
      const w = ((r.share / 100) * (width - 210)).toFixed(1);
      return `<text x="0" y="${y + barH / 2 + 4}" font-size="13" fill="${NAVY}">${escape(r.label)}</text>
  <rect x="170" y="${y}" width="${w}" height="${barH}" rx="3" fill="${r.color || TEAL}"/>
  <text x="${178 + Number(w)}" y="${y + barH / 2 + 4}" font-size="13" font-weight="700" fill="${NAVY}">${r.share}%</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
  ${bars}
</svg>`;
}

export const PALETTE = { NAVY, TEAL, AMBER, SLATE };
