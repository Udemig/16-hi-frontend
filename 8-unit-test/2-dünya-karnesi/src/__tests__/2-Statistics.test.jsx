/*
 ! 3. ADIM: API isteği atan bileşen ve MOCK
 * Testler internete, API'ın o an çalışıp çalışmadığına bağlı OLMAMALI.
 * "API cevap veriyor mu?" değil, "API şu cevabı verince arayüz doğru davranıyor mu?" diye test ederiz.
 *
 * vi.mock("dosya-yolu"): O dosyadaki bütün export'ları sahte fonksiyonlarla değiştirir.
 * Sonra her testte sahte fonksiyonun ne döndüreceğini biz söyleriz:
 *   mockResolvedValue(veri)   -> Promise başarılı olur, veri döner
 *   mockRejectedValue(hata)   -> Promise hata verir
 *   mockReturnValue(new Promise(() => {}))  -> Promise hiç bitmez (sonsuz yükleniyor)
 *
 * Jest'te: jest.mock / jest.fn  -->  Vitest'te: vi.mock / vi.fn
 */

import Statistics from "../components/home/Statistics";
import { getWorldSummary } from "../api/worldBank";
import { render, screen } from "@testing-library/react";
import { expect } from "vitest";
import { mockWorldSummary } from "./../test/mocks";

// getWorldSummary'nin yerine sahte fonksiyon koyduk
vi.mock("../api/worldBank");

describe("Statistics Bileşeni", () => {
  // her testten sonra mock'ların çağrı geçmişini ve ayarlarını sıfırla
  afterEach(() => vi.resetAllMocks());

  test("veri gelene kadar yükleniyor göstergesi görünür", () => {
    // bu test içerisinde getWorldSummary çağrılınca yükleniyor döndürsün
    getWorldSummary.mockReturnValue(new Promise(() => {}));

    // bileşeni renderla
    render(<Statistics />);

    // getWorldSummary fonksiyonu 1 kez çağrıldı mı
    expect(getWorldSummary).toHaveBeenCalledOnce();

    // loader bileşeni ekranda mı
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  test("API hata verirse hata mesajı görünür", async () => {
    // getWorldSummary isteği atınca hata döndürsün
    getWorldSummary.mockRejectedValue(new Error("Sunucu çok yoğun"));

    // bileşeni renderla
    render(<Statistics />);

    // loader gidene kadar bekledikten sonra ekrana hata mesajı geldi mi
    expect(await screen.findByRole("alert")).toHaveTextContent(/sunucu/i);
  });

  test("veri gelince dünya geneli değerler ekrana basılır", async () => {
    // api dan dönücek veriyi taklit
    getWorldSummary.mockResolvedValue(mockWorldSummary);

    // bileşeni renderla
    render(<Statistics />);

    // element ekrana gelene kadar findBy ile bekleyip yazıları kontrol et
    expect(await screen.findByText("8,2Mr")).toBeInTheDocument();
    expect(screen.getByText("73,5 yıl"));
    expect(screen.getByText("$14.406"));
    expect(screen.getByText("%73,6"));
  });
});
