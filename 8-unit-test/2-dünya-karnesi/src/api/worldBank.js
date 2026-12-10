import axios from "axios";
import { INDICATORS, SUMMARY_KEYS } from "../utils/indicators";
import { groupByIndicator } from "../utils/worldBank";

// axios kurulum
export const api = axios.create({
  baseURL: "https://api.worldbank.org/v2",
  timeout: 20000,
  // format=json vermezsek XML döner, mrnev: 1 her ülkenin boş olmayan en son değeri
  params: { format: "json", mrnev: 1 },
});

// Birden çok gösterge tek istekte: "SP.POP.TOTL;NY.GDP.PCAP.CD" (bu durumda source=2 zorunlu)
const indicatorIds = (keys) => keys.map((key) => INDICATORS[key].id).join(";");

// anasayfadaki dünya özeti
export const getWorldSummary = async () => {
  const res = await api.get(`/country/WLD/indicator/${indicatorIds(SUMMARY_KEYS)}`, {
    params: { source: 2 },
  });

  return groupByIndicator(res.data[1]);
};

// bir göstergenin bütün ülkelerdeki son değeri (harita ve arama için)
// key: "lifeExpectancy" gibi bizim kısa ismimiz
export const getIndicatorMap = async (key) => {
  const res = await api.get(`/country/all/indicator/${INDICATORS[key].id}`, {
    params: { per_page: 400 },
  });

  return res.data[1];
};
