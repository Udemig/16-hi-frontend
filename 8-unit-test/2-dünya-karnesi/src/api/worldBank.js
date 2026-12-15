import axios from "axios";
import { INDICATORS, SUMMARY_KEYS } from "../utils/indicators";
import { buildCountryDetail, groupByIndicator } from "../utils/worldBank";
import { unwrapResponse } from "./../utils/worldBank";

// axios kurulum
export const api = axios.create({
  baseURL: "/wb/v2",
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

// Tek bir ülkenin detayları. code: "TUR",
export const getCountryDetail = async (code) => {
  // istekleri hazırla
  const req1 = api.get(`/country/${code}`);
  const req2 = api.get(`/country/${code};WLD/indicator/${indicatorIds(Object.keys(INDICATORS))}`, {
    params: { source: 2, per_page: 100 },
  });

  // Promise.all: istekleri paralel olarak at
  const [countryRes, indicatorRes] = await Promise.all([req1, req2]);

  // yanıtları formatlayıp return et
  const [country] = unwrapResponse(countryRes.data);
  return buildCountryDetail(country, unwrapResponse(indicatorRes.data));
};
