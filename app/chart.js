// chart.js — price-history charts for Deal Detective.
// Pure SVG, no library: a sparkline for list rows and a full chart with
// labelled points for the case-file detail view.
import { money } from "./data.js";

function niceTicks(min, max) {
  const span = Math.max(max - min, 1);
  const step = span / 3;
  return [min, min + step, min + step * 2, max];
}

export function sparkline(history, width = 180, height = 44) {
  const pts = history.map((h) => h.p);
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = Math.max(max - min, 1);
  const padX = 4;
  const padY = 5;
  const xs = pts.map((_, i) => padX + (i * (width - padX * 2)) / Math.max(pts.length - 1, 1));
  const ys = pts.map((p) => padY + ((max - p) / range) * (height - padY * 2));
  const line = pts.map((_, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const area = `${line} L${xs[xs.length - 1].toFixed(1)},${height - 2} L${xs[0].toFixed(1)},${height - 2} Z`;
  const last = pts[pts.length - 1];
  const first = pts[0];
  const down = last < first;
  const stroke = down ? "#3fb950" : "#f85149";
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Price history from ${money(first)} down to ${money(last)}" preserveAspectRatio="none">
    <path d="${area}" fill="${stroke}" fill-opacity="0.12"></path>
    <path d="${line}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>
    <circle cx="${xs[xs.length - 1]}" cy="${ys[ys.length - 1]}" r="3.5" fill="${stroke}"></circle>
    <circle cx="${xs[0]}" cy="${ys[0]}" r="2.5" fill="#8b949e"></circle>
  </svg>`;
}

export function historyChart(history, width = 760, height = 260) {
  const pts = history.map((h) => h.p);
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = Math.max(max - min, 1);
  const lo = min - range * 0.12;
  const hi = max + range * 0.12;
  const padL = 64;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const xs = pts.map((_, i) => padL + (i * innerW) / Math.max(pts.length - 1, 1));
  const ys = pts.map((p) => padT + ((hi - p) / (hi - lo)) * innerH);
  const line = pts.map((_, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const area = `${line} L${xs[xs.length - 1].toFixed(1)},${padT + innerH} L${xs[0].toFixed(1)},${padT + innerH} Z`;
  const ticks = niceTicks(min, max);
  const grid = ticks
    .map((t) => {
      const y = padT + ((hi - t) / (hi - lo)) * innerH;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#30363d" stroke-width="1"></line>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8b949e">${money(t)}</text>`;
    })
    .join("");
  const dots = history
    .map((h, i) => {
      const isLow = h.p === min;
      return `<circle cx="${xs[i].toFixed(1)}" cy="${ys[i].toFixed(1)}" r="${isLow ? 6 : 4}" fill="${isLow ? "#3fb950" : "#e3b341"}" stroke="#0d1117" stroke-width="2"></circle>
      <text x="${xs[i].toFixed(1)}" y="${(ys[i] - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#e6edf3">${money(h.p)}</text>
      <text x="${xs[i].toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#8b949e">${h.d}</text>`;
    })
    .join("");
  const lowest = history.reduce((a, b) => (b.p < a.p ? b : a));
  const badge = `<text x="${padL}" y="12" font-size="11" fill="#3fb950" font-weight="700">LOWEST: ${money(lowest.p)} (${lowest.d} · ${lowest.s})</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Price history chart" preserveAspectRatio="xMidYMid meet">
    ${badge}${grid}
    <path d="${area}" fill="#3fb950" fill-opacity="0.10"></path>
    <path d="${line}" fill="none" stroke="#e3b341" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>
    ${dots}
  </svg>`;
}
