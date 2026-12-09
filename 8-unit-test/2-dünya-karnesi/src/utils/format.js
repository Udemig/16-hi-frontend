// millify paketinin "default" export'u Vite 8'de tarayıcıda çalışmıyor, isimli export kullanıyoruz
import { millify } from "millify";
import { INDICATORS } from "./indicators";

// 8215424893 -> "8,2Mr"  (kısa gösterim, Türkçe kısaltmayla: B = bin, M = milyon, Mr = milyar)
// locales vermezsek sonuç bilgisayarın diline göre "8.2" ya da "8,2" olur, testler kırılır
export const formatShort = (value) =>
  millify(value, { precision: 1, locales: "tr-TR", units: ["", "B", "M", "Mr", "T"] });

// 85878556 -> "85.878.556", formatNumber(77.421, 1) -> "77,4"
export const formatNumber = (value, digits = 0) =>
  value.toLocaleString("tr-TR", { maximumFractionDigits: digits });

// Bir göstergenin değerini birimiyle yazar: formatValue("lifeExpectancy", 77.421) -> "77,4 yıl"
// short: true -> büyük sayılar kısaltılır ("8,2Mr")
export const formatValue = (key, value, { short = false } = {}) => {
  const big = short ? formatShort(value) : formatNumber(value);

  switch (INDICATORS[key].format) {
    case "usd":
      return `$${big}`;
    case "percent":
      return `%${formatNumber(value, 1)}`;
    case "years":
      return `${formatNumber(value, 1)} yıl`;
    case "ton":
      return `${formatNumber(value, 1)} ton`;
    case "decimal":
      return formatNumber(value, 2);
    case "km2":
      return `${big} km²`;
    default:
      return big;
  }
};

// Haritada verisi olmayan ülkelerin rengi (kağıt rengine yakın gri)
export const NO_DATA_COLOR = "#e2dacb";

// steps: MAP_INDICATORS içindeki renk skalası (büyükten küçüğe sıralı)
export const getCountryColor = (steps, value) => {
  if (value == null) return NO_DATA_COLOR;

  // find: koşulu sağlayan ilk elemanı döndürür
  return steps.find((step) => value >= step.min).color;
};
