import { INDICATORS } from "./indicators";

// Bir ülkenin kayıtlarını göstergeye göre toplar:
//   { population: { value: 85878556, year: "2025" }, ... }
export const groupByIndicator = (records) => {
  const result = {};

  for (const record of records) {
    const key = KEY_BY_ID[record.indicator.id];
    if (key && record.value != null) result[key] = { value: record.value, year: record.date };
  }

  return result;
};

// Gösterge kodundan bizim kısa ismimizi bulmak için: { "SP.POP.TOTL": "population", ... }
const KEY_BY_ID = Object.fromEntries(Object.entries(INDICATORS).map(([key, { id }]) => [id, key]));
