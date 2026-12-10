// Ülke kodları arasında çeviri yapan yardımcılar.
// Üç farklı kod sistemiyle çalışıyoruz:
//   - Harita (world-atlas): ISO sayısal kod  -> Türkiye = "792"
//   - Dünya Bankası:        ISO 3 harfli kod -> Türkiye = "TUR" (ve 2 harfli "TR")
//   - Bayrak resmi (flagcdn): 2 harfli kod   -> tr.png
// i18n-iso-countries paketi bu kodlar arasında çeviri yapar ve Türkçe ülke adlarını verir.
import countries from "i18n-iso-countries";
import tr from "i18n-iso-countries/langs/tr.json";

countries.registerLocale(tr);

// "TUR" -> 792, "AFE" (Doğu ve Güney Afrika, bir bölge) -> null
// Dünya Bankası listesinde ülkelerin yanında "Dünya", "Euro Bölgesi" gibi toplamlar da var.
// Onların ISO sayısal kodu olmadığı için bu fonksiyonla ayıklayabiliyoruz.
export const toNumericId = (iso3) => {
  const numeric = countries.alpha3ToNumeric(iso3);
  return numeric ? Number(numeric) : null;
};

// "TUR" -> "Türkiye". Türkçe adı yoksa API'dan gelen İngilizce adı kullanır.
export const getTurkishName = (iso3, fallback) => countries.getName(iso3, "tr") ?? fallback;

// "TR" -> bayrak resminin adresi
export const getFlagUrl = (iso2) => `https://flagcdn.com/w160/${iso2.toLowerCase()}.png`;
