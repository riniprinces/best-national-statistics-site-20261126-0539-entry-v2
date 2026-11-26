// Page templates for the Velmora statistics site. Each function returns the HTML for one route,
// built from data.js and drawn with charts.js. Every figure on a page names its source and year.

import {
  NATION, YEARS, POPULATION, GDP, UNEMPLOYMENT, INFLATION, PYRAMID, AGE_GROUPS,
  SECTORS, REGIONS, TRADE, HEALTH, EDUCATION, LABOUR, RELEASES, INDICATORS,
} from './data.js';
import { lineChart, barChart, pyramid, shareBars, PALETTE } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtInt = (n) => n.toLocaleString('en-US');
const money = (n) => `$${fmtInt(n)}`;

function sourceNote(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function statCard(value, label, note) {
  return `<div class="stat"><div class="stat-value">${esc(value)}</div><div class="stat-label">${esc(label)}</div><div class="stat-note">${esc(note)}</div></div>`;
}

function section(title, intro, body, source) {
  return `<section><h2>${esc(title)}</h2>${intro ? `<p class="lede">${esc(intro)}</p>` : ''}${body}${source ? sourceNote(source) : ''}</section>`;
}

export function home() {
  const cards = [
    statCard('8.42m', 'Population', 'mid-2025 estimate'),
    statCard('$312.6bn', 'GDP', '2025, current prices'),
    statCard('+2.8%', 'GDP growth', '2025 on 2024'),
    statCard('4.1%', 'Unemployment', '2025, ages 15–74'),
    statCard('2.3%', 'Inflation (CPI)', '2025 annual average'),
    statCard('81.4 yrs', 'Life expectancy', 'at birth, 2025'),
  ].join('');
  const releases = RELEASES.map(
    (r) => `<li><span class="rel-date">${esc(r.date)}</span><a href="#/data">${esc(r.title)}</a><span class="rel-ref">${esc(r.ref)}</span></li>`,
  ).join('');
  const regionRows = [...REGIONS]
    .sort((a, b) => b.population - a.population)
    .slice(0, 5)
    .map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${r.population.toFixed(2)}m</td><td class="num">${fmtInt(r.density)}/km²</td><td class="num">${money(r.gdpPerCapita)}</td></tr>`)
    .join('');
  return `
  <div class="hero">
    <p class="kicker">Velmora National Statistics Office · Official statistics</p>
    <h1>The Republic of Velmora, in numbers</h1>
    <p class="lede">Population, economy, health and education for 8.42 million people across eight regions — every figure sourced, dated and free to use.</p>
  </div>
  <div class="stats">${cards}</div>
  ${section('The economy at a glance', 'Gross domestic product has grown every year since 2020, reaching $312.6 billion in 2025.', lineChart({ years: YEARS, values: GDP, label: 'GDP of Velmora, 2015 to 2025, USD billions', unit: '' }), 'VNSO National Accounts, 2025.')}
  ${section('Latest releases', '', `<ul class="releases">${releases}</ul><p><a href="#/data">Browse all 25 headline indicators &rarr;</a></p>`, '')}
  ${section('Largest regions', '', `<div class="scroll-x"><table><thead><tr><th>Region</th><th class="num">Population</th><th class="num">Density</th><th class="num">GDP per capita</th></tr></thead><tbody>${regionRows}</tbody></table></div><p><a href="#/regions">All eight regions &rarr;</a></p>`, 'VNSO Regional Statistics, 2025.')}
  <p class="fine">Figures are the Velmora National Statistics Office's latest published estimates. The site runs entirely from its own files — no network connection is needed.</p>`;
}

export function population() {
  const popRows = [...REGIONS]
    .sort((a, b) => b.population - a.population)
    .map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${r.population.toFixed(2)}m</td><td class="num">${fmtInt(r.area)} km²</td><td class="num">${fmtInt(r.density)}/km²</td></tr>`)
    .join('');
  return `
  <h1>Population</h1>
  <p class="lede">Velmora is home to 8.42 million people (mid-2025), up from 7.81 million in 2015 — growth of about 0.8% a year, driven by natural increase and net migration of 21,000 in 2025.</p>
  <div class="stats">
    ${statCard('8.42m', 'Population', 'mid-2025')}
    ${statCard('123.8/km²', 'Density', '68,012 km² land area')}
    ${statCard('17.6%', 'Aged 0–14', 'of the population')}
    ${statCard('15.6%', 'Aged 65+', 'of the population')}
  </div>
  ${section('Population pyramid, 2025', 'Velmora’s pyramid is widest in the working ages — the bulge of people born in the 1980s and 1990s — and narrows steadily above age 60.', pyramid({ bands: PYRAMID }), 'VNSO Population Estimates, 2025.')}
  ${section('Population, 2015–2025', '', lineChart({ years: YEARS, values: POPULATION, label: 'Population of Velmora, 2015 to 2025, millions', unit: 'm' }), 'VNSO Population Estimates, 2025.')}
  ${section('Age structure', '', shareBars({ rows: AGE_GROUPS.map((g, i) => ({ ...g, color: [PALETTE.NAVY, PALETTE.TEAL, PALETTE.AMBER][i] })) }), 'VNSO Population Estimates, 2025. The dependency ratio is 49.7 dependants per 100 people of working age.')}
  ${section('Population by region', '', `<div class="scroll-x"><table><thead><tr><th>Region</th><th class="num">Population</th><th class="num">Area</th><th class="num">Density</th></tr></thead><tbody>${popRows}</tbody></table></div>`, 'VNSO Regional Statistics, 2025.')}`;
}

export function economy() {
  const gdpPerCapita = GDP.map((g, i) => Math.round((g / POPULATION[i]) * 1000));
  const yearRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">$${GDP[i].toFixed(1)}bn</td><td class="num">${money(gdpPerCapita[i])}</td><td class="num">${UNEMPLOYMENT[i]}%</td><td class="num">${INFLATION[i]}%</td></tr>`).join('');
  const goodsRows = TRADE.goods.map((g) => `<tr><td>${esc(g.name)}</td><td class="num">$${g.value.toFixed(1)}bn</td></tr>`).join('');
  return `
  <h1>Economy</h1>
  <p class="lede">GDP reached $312.6 billion in 2025, up 2.8% on 2024. Unemployment fell to 4.1%, its lowest in a decade, and consumer price inflation eased to 2.3%.</p>
  <div class="stats">
    ${statCard('$312.6bn', 'GDP', '2025, current prices')}
    ${statCard('$37,130', 'GDP per capita', '2025')}
    ${statCard('4.1%', 'Unemployment', '2025, ages 15–74')}
    ${statCard('+$8.5bn', 'Trade surplus', 'goods, 2025')}
  </div>
  ${section('Gross domestic product, 2015–2025', 'The 2020 dip is the pandemic recession; output passed its 2019 level again in 2021 and has grown every year since.', `<div class="chart-toggle"><button id="gdpToggle" type="button">Show GDP per capita</button></div><div id="gdpChart">${lineChart({ years: YEARS, values: GDP, label: 'GDP of Velmora, 2015 to 2025, USD billions', unit: '' })}</div>`, 'VNSO National Accounts, 2025.')}
  ${section('Unemployment and inflation', '', `<div class="duo">${lineChart({ years: YEARS, values: UNEMPLOYMENT, label: 'Unemployment rate, 2015 to 2025, percent', unit: '%', color: PALETTE.NAVY })}${lineChart({ years: YEARS, values: INFLATION, label: 'Consumer price inflation, 2015 to 2025, percent', unit: '%', color: PALETTE.AMBER })}</div>`, 'VNSO Labour Force Survey and Consumer Prices, 2025.')}
  ${section('Employment by sector, 2025', '', shareBars({ rows: SECTORS.map((s, i) => ({ label: s.label, share: s.share, color: [PALETTE.TEAL, PALETTE.NAVY, PALETTE.AMBER][i] })) }), `VNSO Labour Force Survey, 2025. ${LABOUR.employed.toFixed(2)} million people in work out of a labour force of ${LABOUR.labourForce.toFixed(2)} million; participation ${LABOUR.participation}%.`)}
  ${section('Trade in goods, 2025', '', `<p>Exports $${TRADE.exports.toFixed(1)} billion, imports $${TRADE.imports.toFixed(1)} billion — a surplus of $${TRADE.surplus.toFixed(1)} billion, the fifth surplus in a row.</p><div class="scroll-x"><table><thead><tr><th>Exported goods</th><th class="num">Value</th></tr></thead><tbody>${goodsRows}</tbody></table></div>`, 'VNSO Trade Statistics, 2025.')}
  ${section('The decade in figures', '', `<div class="scroll-x"><table><thead><tr><th>Year</th><th class="num">GDP</th><th class="num">GDP per capita</th><th class="num">Unemployment</th><th class="num">Inflation</th></tr></thead><tbody>${yearRows}</tbody></table></div>`, 'VNSO National Accounts; Labour Force Survey; Consumer Prices, 2025.')}`;
}

export function health() {
  return `
  <h1>Health</h1>
  <p class="lede">Life expectancy at birth is 81.4 years — 83.9 for women and 78.8 for men. Infant mortality, at 3.1 deaths per 1,000 live births, is among the lowest recorded in Velmora.</p>
  <div class="stats">
    ${statCard('81.4 yrs', 'Life expectancy', 'at birth, 2025')}
    ${statCard('3.1', 'Infant mortality', 'per 1,000 births')}
    ${statCard('4.6', 'Hospital beds', 'per 1,000 people')}
    ${statCard('9.8%', 'Health spending', 'of GDP, 2025')}
  </div>
  ${section('Life expectancy by sex', '', barChart({ rows: [
    { label: 'Women', value: HEALTH.lifeExpectancyFemale, color: PALETTE.TEAL },
    { label: 'Men', value: HEALTH.lifeExpectancyMale, color: PALETTE.NAVY },
    { label: 'All people', value: HEALTH.lifeExpectancy, color: PALETTE.AMBER },
  ], unit: ' yrs' }), 'VNSO Vital Statistics, 2025.')}
  ${section('Care capacity, 2025', '', barChart({ rows: [
    { label: 'Nurses per 1,000', value: HEALTH.nursesPer1000, color: PALETTE.TEAL },
    { label: 'Hospital beds per 1,000', value: HEALTH.bedsPer1000, color: PALETTE.NAVY },
    { label: 'Doctors per 1,000', value: HEALTH.doctorsPer1000, color: PALETTE.AMBER },
  ], unit: '' }), 'VNSO Health Statistics, 2025.')}
  ${section('Risk factors', '', `<p>Smoking among adults is ${HEALTH.smoking}% and adult obesity ${HEALTH.obesity}% (2025). Both have fallen for five consecutive years — smoking from 19.8% in 2020, obesity from 22.4% in 2020.</p>`, 'VNSO Health Survey, 2025.')}`;
}

export function education() {
  return `
  <h1>Education</h1>
  <p class="lede">Nearly every child is in school: primary enrolment is 99.6% and secondary enrolment 96.8%. Six in ten young people go on to tertiary education, and 44.1% of adults hold a degree.</p>
  <div class="stats">
    ${statCard('99.2%', 'Adult literacy', 'age 15+, 2025')}
    ${statCard('99.6%', 'Primary enrolment', '2025')}
    ${statCard('61.4%', 'Tertiary enrolment', '2025')}
    ${statCard('5.1%', 'Education spending', 'of GDP, 2025')}
  </div>
  ${section('Highest attainment, adults 25–64', '', shareBars({ rows: EDUCATION.attainment.map((a, i) => ({ label: a.label, share: a.share, color: [PALETTE.NAVY, PALETTE.TEAL, PALETTE.AMBER][i] })) }), 'VNSO Education Survey, 2025.')}
  ${section('Enrolment by level, 2025', '', barChart({ rows: [
    { label: 'Primary', value: EDUCATION.primaryEnrolment, color: PALETTE.NAVY },
    { label: 'Secondary', value: EDUCATION.secondaryEnrolment, color: PALETTE.TEAL },
    { label: 'Tertiary', value: EDUCATION.tertiaryEnrolment, color: PALETTE.AMBER },
  ], unit: '%' }), 'VNSO Education Statistics, 2025. There are 14.3 pupils per teacher in primary schools.')}`;
}

export function regions() {
  return `
  <h1>Regions</h1>
  <p class="lede">Eight regions, from Velmora City — home to 1.94 million people — to Highmoor, the largest by area and the least dense at 42 people per km². Click a column heading to sort the table.</p>
  <div id="regionTable"></div>
  <div id="regionDetail" class="detail"></div>
  ${section('About the regions', 'Velmora City holds 23% of the population on 0.6% of the land. The Isles of Tarn, 0.80 million people across 214 inhabited islands, have the second-highest GDP per capita after the capital.', '', 'VNSO Regional Statistics, 2025.')}`;
}

export function dataPage() {
  return `
  <h1>Data explorer</h1>
  <p class="lede">All 25 headline indicators in one place, each with its value, year and source. Type to filter the table.</p>
  <p><label class="search-label" for="indicatorSearch">Search indicators</label><br><input id="indicatorSearch" type="search" placeholder="Try “unemployment” or “trade”" autocomplete="off"></p>
  <div id="indicatorTable"></div>
  <p class="fine">Every figure is published by the Velmora National Statistics Office. Figures are in US dollars unless stated.</p>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
