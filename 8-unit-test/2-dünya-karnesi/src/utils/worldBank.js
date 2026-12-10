// Bu dosyadaki fonksiyonlar "saf" (pure) fonksiyonlardır:
// Aynı girdiye her zaman aynı çıktıyı verirler, API'a veya ekrana dokunmazlar.
// Test etmesi en kolay kod budur. Testlere buradan başlamak iyi bir fikir.
import { INDICATORS, HIGHLIGHT_KEYS, CARD_KEYS } from "./indicators";
import { REGIONS, INCOME_LEVELS } from "../data/labels";
import { getFlagUrl, getTurkishName, toNumericId } from "./countries";

// Dünya Bankası cevabı bir dizidir: [sayfa bilgisi, kayıtlar]
//   [{ page: 1, total: 266 }, [{ country: {...}, value: 77.4, date: "2024" }, ...]]
// Geçersiz bir ülke kodunda HTTP 200 döner ama içinde hata mesajı vardır:
//   [{ message: [{ key: "Invalid value" }] }]
// Bu fonksiyon kayıtları döndürür, hata mesajı varsa 404 hatası gibi davranır.
export const unwrapResponse = (data) => {
  if (!Array.isArray(data) || data[0]?.message) {
    // axios hatalarıyla aynı biçimde: getErrorMessage bunu "bulunamadı" diye okur
    throw { response: { status: 404 } };
  }

  // Hiç kayıt yoksa ikinci eleman null gelir
  return data[1] ?? [];
};

// Gösterge kodundan bizim kısa ismimizi bulmak için: { "SP.POP.TOTL": "population", ... }
const KEY_BY_ID = Object.fromEntries(Object.entries(INDICATORS).map(([key, { id }]) => [id, key]));

// Bir göstergenin bütün ülkelerdeki değerlerini, haritanın kullandığı sayısal koda göre toplar.
// Bölge toplamları ("Dünya", "Euro Bölgesi") ve değeri boş kayıtlar ayıklanır.
//   { 792: { code: "TUR", iso2: "TR", name: "Türkiye", value: 77.4, year: "2024" }, ... }
export const indexByNumericId = (records) => {
  const result = {};

  for (const record of records) {
    const id = toNumericId(record.countryiso3code);
    if (!id || record.value == null) continue;

    result[id] = {
      code: record.countryiso3code,
      iso2: record.country.id,
      name: getTurkishName(record.countryiso3code, record.country.value),
      value: record.value,
      year: record.date,
    };
  }

  return result;
};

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

// Detay sayfasının ihtiyacı olan tek nesneyi üretir.
// country: /country/TUR cevabındaki ülke bilgisi
// records: ülkenin ve dünyanın (WLD) gösterge kayıtları (tek istekte ikisi birden gelir)
export const buildCountryDetail = (country, records) => {
  const own = groupByIndicator(records.filter((r) => r.countryiso3code === country.id));
  const world = groupByIndicator(records.filter((r) => r.countryiso3code === "WLD"));

  // Değeri olmayan göstergeler listeye hiç girmez (arayüzde boş kart çıkmasın)
  const toItems = (keys) =>
    keys
      .filter((key) => own[key])
      .map((key) => ({ key, ...own[key], world: world[key]?.value ?? null }));

  return {
    code: country.id,
    name: getTurkishName(country.id, country.name),
    flag: getFlagUrl(country.iso2Code),
    region: REGIONS[country.region.id] ?? null,
    incomeLevel: INCOME_LEVELS[country.incomeLevel.id] ?? null,
    capital: country.capitalCity || null,
    highlights: toItems(HIGHLIGHT_KEYS),
    stats: toItems(CARD_KEYS),
  };
};

// Ülke değerini dünya ortalamasıyla karşılaştıran kısa metin. Dünya değeri yoksa null.
//   Gelir, yaşam süresi gibi değerlerde oransal fark:  60496 ve 14406  -> "▲ %320 üstünde"
//   Zaten yüzde olan göstergelerde puan farkı:         %93,5 ve %73,6  -> "▲ 19,9 puan üstünde"
//   ("%27 üstünde" demek, "%93,5 mi %27 fazla, 27 puan mı fazla?" sorusunu doğururdu)
export const describeDifference = (key, value, world) => {
  if (!world) return null;

  const isPercent = INDICATORS[key].format === "percent";
  const diff = isPercent ? value - world : ((value - world) / world) * 100;
  const rounded = Math.round(Math.abs(diff) * (isPercent ? 10 : 1)) / (isPercent ? 10 : 1);

  if (rounded === 0) return "ortalamada";

  const amount = isPercent
    ? `${rounded.toLocaleString("tr-TR")} puan`
    : `%${rounded.toLocaleString("tr-TR")}`;

  return diff > 0 ? `▲ ${amount} üstünde` : `▼ ${amount} altında`;
};

// Karşılaştırma için metni sadeleştirir: "İTALYA" -> "italya", "Curaçao" -> "curacao"
// Dikkat: toLocaleLowerCase("tr") kullansaydık "Italy" -> "ıtaly" olurdu ve "italy" araması bulamazdı.
export const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize("NFD") // "ç" -> "c" + birleşik işaret
    .replace(/[̀-ͯ]/g, "") // birleşik işaretleri (nokta, çengel, şapka) sil
    .replace(/ı/g, "i")
    .trim();

// Arama kutusu: Türkçe ada göre filtreler, büyük/küçük harf ve Türkçe karakter farkını önemsemez
// countries: [{ code: "TUR", name: "Türkiye", ... }]
export const searchCountries = (countries, query, limit = 6) => {
  const normalized = normalizeText(query);
  if (!normalized) return [];

  return countries.filter((c) => normalizeText(c.name).includes(normalized)).slice(0, limit);
};

// Hata nesnesinden kullanıcıya gösterilecek Türkçe mesajı üretir
export const getErrorMessage = (error) => {
  if (error?.response?.status === 404) return "Bu ülke için veri bulunamadı.";
  // axios, timeout süresi dolunca isteği keser ve hataya bu kodu yazar.
  // Dünya Bankası API'ı ilk isteklerde bazen dakikalarca bekletiyor, ikinci deneme genelde hızlı.
  if (error?.code === "ECONNABORTED") return "Dünya Bankası geç yanıt verdi. Bir kez daha dene.";
  if (error?.response) return "Sunucu şu an yanıt vermiyor. Biraz sonra tekrar dene.";
  return "Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.";
};
