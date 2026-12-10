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
