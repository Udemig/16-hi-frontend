import { FaUsers, FaHeartbeat, FaWifi, FaCity, FaBaby, FaMapMarkedAlt } from "react-icons/fa";
import { FaSackDollar, FaIndustry, FaBriefcase, FaArrowTrendUp } from "react-icons/fa6";

// Uygulamada kullandığımız Dünya Bankası göstergeleri.
// key: bizim kodda kullandığımız kısa isim, id: Dünya Bankası'ndaki gösterge kodu
// format: değerin ekranda nasıl yazılacağı (bkz. utils/format.js -> formatValue)
// Gösterge listesi: https://data.worldbank.org/indicator
export const INDICATORS = {
  population: { id: "SP.POP.TOTL", label: "Nüfus", format: "number", icon: FaUsers },
  gdpPerCapita: {
    id: "NY.GDP.PCAP.CD",
    label: "Kişi Başı Gelir",
    format: "usd",
    icon: FaSackDollar,
  },
  lifeExpectancy: {
    id: "SP.DYN.LE00.IN",
    label: "Yaşam Süresi",
    format: "years",
    icon: FaHeartbeat,
  },
  internet: { id: "IT.NET.USER.ZS", label: "İnternet Kullanımı", format: "percent", icon: FaWifi },
  co2: { id: "EN.GHG.CO2.PC.CE.AR5", label: "Kişi Başı CO₂", format: "ton", icon: FaIndustry },
  unemployment: { id: "SL.UEM.TOTL.ZS", label: "İşsizlik", format: "percent", icon: FaBriefcase },
  inflation: { id: "FP.CPI.TOTL.ZG", label: "Enflasyon", format: "percent", icon: FaArrowTrendUp },
  urban: { id: "SP.URB.TOTL.IN.ZS", label: "Şehirde Yaşayan", format: "percent", icon: FaCity },
  fertility: { id: "SP.DYN.TFRT.IN", label: "Kadın Başı Doğum", format: "decimal", icon: FaBaby },
  area: { id: "AG.LND.TOTL.K2", label: "Yüzölçümü", format: "km2", icon: FaMapMarkedAlt },
};

// Detay sayfasının üstündeki 3 büyük sayı ve altındaki kartlar
export const HIGHLIGHT_KEYS = ["population", "gdpPerCapita", "lifeExpectancy"];
export const CARD_KEYS = [
  "internet",
  "co2",
  "unemployment",
  "inflation",
  "urban",
  "fertility",
  "area",
];

// Haritada seçilebilen göstergeler ve renk skalaları.
// Her gösterge tek bir renk tonunun açıktan koyuya 5 adımı: koyu = değer yüksek.
// steps büyükten küçüğe sıralı: değer hangi "min"i ilk geçerse o rengi alır.
export const MAP_INDICATORS = [
  {
    key: "lifeExpectancy",
    title: "Doğumda beklenen yaşam süresi (yıl)",
    steps: [
      { min: 80, color: "#0b3b38", label: "80+" },
      { min: 75, color: "#115e59", label: "75" },
      { min: 70, color: "#0f766e", label: "70" },
      { min: 63, color: "#14a090", label: "63" },
      { min: 0, color: "#3fb5a3", label: "0" },
    ],
  },
  {
    key: "gdpPerCapita",
    title: "Kişi başı gelir (ABD doları)",
    steps: [
      { min: 40_000, color: "#0e3d7e", label: "40B+" },
      { min: 15_000, color: "#1757ac", label: "15B" },
      { min: 5_000, color: "#2370cd", label: "5B" },
      { min: 1_500, color: "#338ced", label: "1,5B" },
      { min: 0, color: "#6aabf1", label: "0" },
    ],
  },
  {
    key: "internet",
    title: "İnternet kullanan nüfus (%)",
    steps: [
      { min: 90, color: "#3b0f7a", label: "90+" },
      { min: 75, color: "#5b21b6", label: "75" },
      { min: 50, color: "#7c3aed", label: "50" },
      { min: 25, color: "#8b5cf6", label: "25" },
      { min: 0, color: "#a78bfa", label: "0" },
    ],
  },
  {
    key: "co2",
    title: "Kişi başı CO₂ salımı (ton)",
    steps: [
      { min: 10, color: "#5c1f0c", label: "10+" },
      { min: 6, color: "#9a3412", label: "6" },
      { min: 3, color: "#c2410c", label: "3" },
      { min: 1, color: "#ea580c", label: "1" },
      { min: 0, color: "#fb923c", label: "0" },
    ],
  },
];

// Ana sayfadaki dünya özeti kutuları
export const SUMMARY_KEYS = ["population", "lifeExpectancy", "gdpPerCapita", "internet"];
