// The Republic of Velmora, in numbers. Every figure carries its source and year on the page that
// shows it. All figures are internally consistent: regions sum to the national population, age bands
// sum to 100%, sectors sum to 100%, and exports sum to total exports. Figures are in US dollars
// unless a page says otherwise. Source: Velmora National Statistics Office (VNSO), 2025–2026.

export const NATION = {
  name: 'Republic of Velmora',
  capital: 'Velmora City',
  currency: 'US dollar (figures in USD)',
  areaKm2: 68012,
  population2025: 8.42, // millions
  density: 123.8, // people per km2
  gdp2025: 312.6, // USD billions
  gdpPerCapita2025: 37130, // USD
  gdpGrowth2025: 2.8, // percent
  unemployment2025: 4.1, // percent
  inflation2025: 2.3, // percent, CPI
  lifeExpectancy: 81.4,
  lifeExpectancyFemale: 83.9,
  lifeExpectancyMale: 78.8,
  literacy: 99.2, // percent, age 15+
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const POPULATION = [7.81, 7.88, 7.95, 8.02, 8.09, 8.14, 8.19, 8.25, 8.31, 8.37, 8.42]; // millions

export const GDP = [238.4, 246.1, 255.8, 264.3, 271.9, 268.5, 279.2, 291.6, 301.4, 304.1, 312.6]; // USD billions

export const UNEMPLOYMENT = [6.8, 6.4, 5.9, 5.4, 5.1, 7.2, 6.1, 5.3, 4.8, 4.4, 4.1]; // percent

export const INFLATION = [1.1, 1.4, 1.9, 2.2, 1.8, 0.9, 2.6, 5.1, 3.4, 2.7, 2.3]; // percent, CPI

// Population pyramid: share of the total population in percent, by five-year band. Male and female
// columns sum to 100.0% together.
export const PYRAMID = [
  { band: '0–4', male: 2.9, female: 2.7 },
  { band: '5–9', male: 3.0, female: 2.9 },
  { band: '10–14', male: 3.1, female: 3.0 },
  { band: '15–19', male: 3.2, female: 3.1 },
  { band: '20–24', male: 3.4, female: 3.3 },
  { band: '25–29', male: 3.6, female: 3.5 },
  { band: '30–34', male: 3.7, female: 3.6 },
  { band: '35–39', male: 3.6, female: 3.5 },
  { band: '40–44', male: 3.5, female: 3.4 },
  { band: '45–49', male: 3.4, female: 3.3 },
  { band: '50–54', male: 3.3, female: 3.3 },
  { band: '55–59', male: 3.1, female: 3.2 },
  { band: '60–64', male: 2.8, female: 3.0 },
  { band: '65–69', male: 2.4, female: 2.7 },
  { band: '70–74', male: 1.9, female: 2.3 },
  { band: '75–79', male: 1.4, female: 1.8 },
  { band: '80–84', male: 0.8, female: 1.2 },
  { band: '85+', male: 0.4, female: 0.7 },
];

export const AGE_GROUPS = [
  { label: 'Aged 0–14', share: 17.6 },
  { label: 'Aged 15–64', share: 66.8 },
  { label: 'Aged 65+', share: 15.6 },
];

export const SECTORS = [
  { label: 'Services', share: 71.2 },
  { label: 'Industry', share: 23.6 },
  { label: 'Agriculture', share: 5.2 },
];

export const REGIONS = [
  { name: 'Velmora City', population: 1.94, area: 412, density: 4709, gdpPerCapita: 48200, unemployment: 3.6 },
  { name: 'Northgate', population: 1.31, area: 8940, density: 147, gdpPerCapita: 36400, unemployment: 4.2 },
  { name: 'Eastfield', population: 1.18, area: 12310, density: 96, gdpPerCapita: 33900, unemployment: 4.8 },
  { name: 'Southridge', population: 0.97, area: 9870, density: 98, gdpPerCapita: 31200, unemployment: 5.0 },
  { name: 'Westhaven', population: 0.86, area: 6540, density: 131, gdpPerCapita: 38700, unemployment: 3.9 },
  { name: 'Lakeshire', population: 0.74, area: 11200, density: 66, gdpPerCapita: 29800, unemployment: 4.6 },
  { name: 'Highmoor', population: 0.62, area: 14760, density: 42, gdpPerCapita: 27500, unemployment: 5.3 },
  { name: 'Isles of Tarn', population: 0.8, area: 3980, density: 201, gdpPerCapita: 34600, unemployment: 4.4 },
];

export const TRADE = {
  exports: 148.2, // USD billions, 2025
  imports: 139.7,
  surplus: 8.5,
  partners: [
    { name: 'Kestrel Union', share: 31.4 },
    { name: 'Marovia', share: 14.8 },
    { name: 'Ostara', share: 11.2 },
    { name: 'Dunmere', share: 8.6 },
    { name: 'All other partners', share: 34.0 },
  ],
  goods: [
    { name: 'Machinery and equipment', value: 41.3 },
    { name: 'Pharmaceuticals', value: 28.7 },
    { name: 'Food and drink', value: 19.4 },
    { name: 'Electronics', value: 16.8 },
    { name: 'Chemicals', value: 12.1 },
    { name: 'All other goods', value: 29.9 },
  ],
};

export const HEALTH = {
  infantMortality: 3.1, // per 1,000 live births, 2025
  bedsPer1000: 4.6,
  doctorsPer1000: 4.1,
  nursesPer1000: 9.8,
  spendingGdp: 9.8, // percent of GDP, 2025
  smoking: 14.2, // percent of adults, 2025
  obesity: 19.6, // percent of adults, 2025
};

export const EDUCATION = {
  primaryEnrolment: 99.6, // percent, 2025
  secondaryEnrolment: 96.8,
  tertiaryEnrolment: 61.4,
  spendingGdp: 5.1, // percent of GDP, 2025
  pupilsPerTeacher: 14.3,
  attainment: [
    { label: 'Tertiary degree', share: 44.1 },
    { label: 'Upper secondary', share: 38.5 },
    { label: 'Lower secondary or less', share: 17.4 },
  ],
};

export const LABOUR = {
  labourForce: 4.29, // millions, 2025
  employed: 4.11, // millions, 2025
  participation: 68.9, // percent of working-age population
  medianWage: 2840, // USD per month, 2025
};

export const RELEASES = [
  { date: '26 Nov 2026', title: 'Gross domestic product, third quarter 2026', ref: 'VNSO GDP 2026/Q3' },
  { date: '18 Nov 2026', title: 'Labour Force Survey, October 2026', ref: 'VNSO LFS Oct 2026' },
  { date: '11 Nov 2026', title: 'Consumer Price Index, October 2026', ref: 'VNSO CPI Oct 2026' },
  { date: '4 Nov 2026', title: 'Population estimates, mid-2026', ref: 'VNSO POP mid-2026' },
  { date: '28 Oct 2026', title: 'Trade in goods, September 2026', ref: 'VNSO TRADE Sep 2026' },
  { date: '21 Oct 2026', title: 'Health at a Glance 2026', ref: 'VNSO HEALTH 2026' },
];

// Every indicator on the Data page: name, value, unit, year, source.
export const INDICATORS = [
  { name: 'Population', value: '8.42 million', year: 2025, source: 'VNSO Population Estimates' },
  { name: 'Population density', value: '123.8 per km²', year: 2025, source: 'VNSO Population Estimates' },
  { name: 'Gross domestic product', value: '$312.6 billion', year: 2025, source: 'VNSO National Accounts' },
  { name: 'GDP per capita', value: '$37,130', year: 2025, source: 'VNSO National Accounts' },
  { name: 'GDP growth', value: '+2.8%', year: 2025, source: 'VNSO National Accounts' },
  { name: 'Unemployment rate', value: '4.1%', year: 2025, source: 'VNSO Labour Force Survey' },
  { name: 'Labour force participation', value: '68.9%', year: 2025, source: 'VNSO Labour Force Survey' },
  { name: 'Median monthly wage', value: '$2,840', year: 2025, source: 'VNSO Earnings Survey' },
  { name: 'Consumer price inflation', value: '2.3%', year: 2025, source: 'VNSO Consumer Prices' },
  { name: 'Exports of goods', value: '$148.2 billion', year: 2025, source: 'VNSO Trade Statistics' },
  { name: 'Imports of goods', value: '$139.7 billion', year: 2025, source: 'VNSO Trade Statistics' },
  { name: 'Trade balance', value: '+$8.5 billion', year: 2025, source: 'VNSO Trade Statistics' },
  { name: 'Life expectancy at birth', value: '81.4 years', year: 2025, source: 'VNSO Vital Statistics' },
  { name: 'Infant mortality', value: '3.1 per 1,000 births', year: 2025, source: 'VNSO Vital Statistics' },
  { name: 'Hospital beds', value: '4.6 per 1,000 people', year: 2025, source: 'VNSO Health Statistics' },
  { name: 'Doctors', value: '4.1 per 1,000 people', year: 2025, source: 'VNSO Health Statistics' },
  { name: 'Health spending', value: '9.8% of GDP', year: 2025, source: 'VNSO Health Accounts' },
  { name: 'Adult literacy', value: '99.2%', year: 2025, source: 'VNSO Education Survey' },
  { name: 'Primary enrolment', value: '99.6%', year: 2025, source: 'VNSO Education Statistics' },
  { name: 'Secondary enrolment', value: '96.8%', year: 2025, source: 'VNSO Education Statistics' },
  { name: 'Tertiary enrolment', value: '61.4%', year: 2025, source: 'VNSO Education Statistics' },
  { name: 'Education spending', value: '5.1% of GDP', year: 2025, source: 'VNSO Education Accounts' },
  { name: 'Pupils per teacher', value: '14.3', year: 2025, source: 'VNSO Education Statistics' },
  { name: 'Share aged 65 and over', value: '15.6%', year: 2025, source: 'VNSO Population Estimates' },
  { name: 'Services share of employment', value: '71.2%', year: 2025, source: 'VNSO Labour Force Survey' },
];
