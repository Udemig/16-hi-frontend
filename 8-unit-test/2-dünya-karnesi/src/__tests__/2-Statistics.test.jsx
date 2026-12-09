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
