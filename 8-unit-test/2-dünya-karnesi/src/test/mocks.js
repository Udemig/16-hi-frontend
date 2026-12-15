// Testlerde API yerine kullanacağımız sahte (mock) veriler.
// Gerçek Dünya Bankası cevabının kısaltılmış halleri: aynı alan isimleri, daha az kayıt.

export const mockWorldSummary = {
  population: {
    value: 8215424893,
    year: "2025",
  },
  lifeExpectancy: {
    value: 73.4818184164654,
    year: "2024",
  },
  gdpPerCapita: {
    value: 14405.8484595528,
    year: "2025",
  },
  internet: {
    value: 73.6,
    year: "2025",
  },
};

export const mockLifeExpectancyById = {
  792: {
    code: "TUR",
    iso2: "TR",
    name: "Türkiye",
    value: 77.421,
    year: "2024",
  },
  276: { code: "DEU", iso2: "DE", name: "Almanya", value: 80.8, year: "2024" },
};

export const mockCountriesById = {
  792: {
    code: "TUR",
    iso2: "TR",
    name: "Türkiye",
    value: 77.421,
    year: "2024",
  },
  795: {
    code: "TKM",
    iso2: "TM",
    name: "Türkmenistan",
    value: 70.201,
    year: "2024",
  },
};

export const mockTurkeyDetail = {
  code: "TUR",
  name: "Türkiye",
  flag: "https://flagcdn.com/w160/tr.png",
  region: "Avrupa ve Orta Asya",
  incomeLevel: "Üst-orta gelirli",
  capital: "Ankara",
  highlights: [
    {
      key: "population",
      value: 85878556,
      year: "2025",
      world: 8215424893,
    },
    {
      key: "gdpPerCapita",
      value: 18599.4420922378,
      year: "2025",
      world: 14405.8484595528,
    },
    {
      key: "lifeExpectancy",
      value: 77.421,
      year: "2024",
      world: 73.4818184164654,
    },
  ],
  stats: [
    {
      key: "internet",
      value: 89.77024003,
      year: "2025",
      world: 73.6,
    },
    {
      key: "co2",
      value: 5.37926453268486,
      year: "2024",
      world: 4.69378456136626,
    },
    {
      key: "unemployment",
      value: 8.52,
      year: "2025",
      world: 4.7913330740211,
    },
    {
      key: "inflation",
      value: 34.8811700293777,
      year: "2025",
      world: 3.04141321556539,
    },
    {
      key: "urban",
      value: 89.494060002186,
      year: "2025",
      world: 57.8251158115221,
    },
    {
      key: "fertility",
      value: 1.48,
      year: "2024",
      world: 2.18831256131236,
    },
    {
      key: "area",
      value: 769630,
      year: "2024",
      world: 129763685.55,
    },
  ],
};
