// Router and working controls for the Velmora statistics site. Hash routes, so the whole site
// works from static files with no server and no network:
//
//   #/               dashboard
//   #/population     population and age structure
//   #/economy        GDP, jobs, prices and trade
//   #/health         life expectancy and care
//   #/education      enrolment and attainment
//   #/regions        the eight regions, sortable
//   #/data           every headline indicator, searchable
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { YEARS, GDP, POPULATION, REGIONS, INDICATORS } from './data.js';
import { lineChart, PALETTE } from './charts.js';
import { home, population, economy, health, education, regions, dataPage, missing } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('nav a');

const ROUTES = {
  '': home,
  population,
  economy,
  health,
  education,
  regions,
  data: dataPage,
};

// --- Regions table: sortable columns, click a row for the region in detail. ---
let regionSort = { key: 'population', dir: -1 };
let selectedRegion = REGIONS[0];

function regionTableHtml() {
  const cols = [
    { key: 'name', label: 'Region' },
    { key: 'population', label: 'Population (m)' },
    { key: 'area', label: 'Area (km²)' },
    { key: 'density', label: 'Density /km²' },
    { key: 'gdpPerCapita', label: 'GDP per capita' },
    { key: 'unemployment', label: 'Unemployment' },
  ];
  const rows = [...REGIONS].sort((a, b) => {
    const d = a[regionSort.key] > b[regionSort.key] ? 1 : a[regionSort.key] < b[regionSort.key] ? -1 : 0;
    return d * regionSort.dir;
  });
  const head = cols
    .map((c) => {
      const arrow = regionSort.key === c.key ? (regionSort.dir === 1 ? ' ▲' : ' ▼') : '';
      return `<th data-sort="${c.key}" class="${c.key === 'name' ? '' : 'num'}">${c.label}${arrow}</th>`;
    })
    .join('');
  const body = rows
    .map(
      (r) => `<tr data-region="${r.name}" class="${r.name === selectedRegion.name ? 'selected' : ''}">
        <td>${r.name}</td><td class="num">${r.population.toFixed(2)}m</td><td class="num">${r.area.toLocaleString('en-US')}</td>
        <td class="num">${r.density.toLocaleString('en-US')}</td><td class="num">$${r.gdpPerCapita.toLocaleString('en-US')}</td>
        <td class="num">${r.unemployment.toFixed(1)}%</td></tr>`,
    )
    .join('');
  return `<div class="scroll-x"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
  <p class="source">Source: VNSO Regional Statistics, 2025. Click a row to see the region in detail.</p>`;
}

function regionDetailHtml(r) {
  const share = ((r.population / 8.42) * 100).toFixed(1);
  return `<h3>${r.name}</h3>
  <p>${r.name} is home to ${r.population.toFixed(2)} million people — ${share}% of Velmora — across ${r.area.toLocaleString('en-US')} km² at ${r.density.toLocaleString('en-US')} people per km². GDP per capita is $${r.gdpPerCapita.toLocaleString('en-US')} and unemployment ${r.unemployment.toFixed(1)}% (2025).</p>`;
}

function wireRegions() {
  const holder = document.getElementById('regionTable');
  const detail = document.getElementById('regionDetail');
  if (!holder) return;
  const draw = () => {
    holder.innerHTML = regionTableHtml();
    detail.innerHTML = regionDetailHtml(selectedRegion);
    holder.querySelectorAll('th[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.getAttribute('data-sort');
        if (regionSort.key === key) regionSort.dir *= -1;
        else regionSort = { key, dir: key === 'name' ? 1 : -1 };
        draw();
      });
    });
    holder.querySelectorAll('tr[data-region]').forEach((tr) => {
      tr.addEventListener('click', () => {
        selectedRegion = REGIONS.find((r) => r.name === tr.getAttribute('data-region'));
        draw();
      });
    });
  };
  draw();
}

// --- Data explorer: live search over the indicator table. ---
function indicatorTableHtml(filter) {
  const q = filter.trim().toLowerCase();
  const rows = INDICATORS.filter(
    (d) => !q || d.name.toLowerCase().includes(q) || d.source.toLowerCase().includes(q),
  );
  if (!rows.length) return '<p>No indicator matches that search.</p>';
  const body = rows
    .map(
      (d) => `<tr><td>${d.name}</td><td class="num">${d.value}</td><td class="num">${d.year}</td><td>${d.source}</td></tr>`,
    )
    .join('');
  return `<div class="scroll-x"><table><thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Year</th><th>Source</th></tr></thead><tbody>${body}</tbody></table></div>
  <p class="source">Showing ${rows.length} of ${INDICATORS.length} indicators.</p>`;
}

function wireDataPage() {
  const input = document.getElementById('indicatorSearch');
  const holder = document.getElementById('indicatorTable');
  if (!input || !holder) return;
  holder.innerHTML = indicatorTableHtml('');
  input.addEventListener('input', () => {
    holder.innerHTML = indicatorTableHtml(input.value);
  });
}

// --- Economy page: switch the headline chart between GDP and GDP per capita. ---
function wireEconomy() {
  const btn = document.getElementById('gdpToggle');
  const box = document.getElementById('gdpChart');
  if (!btn || !box) return;
  const perCapita = GDP.map((g, i) => Math.round((g / POPULATION[i]) * 1000));
  let showingPerCapita = false;
  btn.addEventListener('click', () => {
    showingPerCapita = !showingPerCapita;
    box.innerHTML = showingPerCapita
      ? lineChart({ years: YEARS, values: perCapita, label: 'GDP per capita of Velmora, 2015 to 2025, USD', unit: '', color: PALETTE.NAVY })
      : lineChart({ years: YEARS, values: GDP, label: 'GDP of Velmora, 2015 to 2025, USD billions', unit: '' });
    btn.textContent = showingPerCapita ? 'Show total GDP' : 'Show GDP per capita';
  });
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const view = ROUTES[route] || missing;
  document.title = `${route ? route[0].toUpperCase() + route.slice(1) : 'Dashboard'} | Velmora Statistics`;
  app.innerHTML = view();
  nav.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#/${route}`));
  if (route === 'regions') wireRegions();
  if (route === 'data') wireDataPage();
  if (route === 'economy') wireEconomy();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
