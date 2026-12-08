/*
 ! Test Nasıl Yazılır?
 * Testi "test" (ya da aynısı olan "it") fonksiyonuyla yazarız. 2 parametre alır:
 *   1) testin adı (string): Test başarısız olunca terminalde bu yazıyı görürüz.
 *   2) testin kendisi (fonksiyon)
 *
 * Her test 3 adımdan oluşur (AAA kalıbı):
 *   1) Arrange (Hazırla): Bileşeni render et
 *   2) Act     (Yap):     Gerekirse kullanıcı gibi davran (tıkla, yaz)
 *   3) Assert  (Kontrol): expect ile beklentini söyle
 *
 * vite.config.js'de "globals: true" dediğimiz için test ve expect'i import etmiyoruz.
 */
import { render, screen } from "@testing-library/react";
import App from "../App";
import { expect, test } from "vitest";

test("ekranda 'Merhaba Dünya' yazıyor mu?", () => {
  // 1) Hazırla: Bileşeni sanal tarayıcıda (jsdom) render et
  render(<App />);

  // Tarayıcıda document.querySelector() kullanırdık.
  // Testte bunun yerine "screen" nesnesinin seçici metodlarını kullanırız.
  const title = screen.getByText("Merhaba Dünya");

  // 3) Kontrol: Element ekranda mı?
  expect(title).toBeInTheDocument();
});

test("ana başlık doğru render edilir", () => {
  render(<App />);

  // getByRole erişilebilirlik rolüyle arar. h1-h6 elementlerinin rolü "heading"dir.
  // level: 1 -> yalnız h1'ler, name -> elementin metni
  const heading = screen.getByRole("heading", { level: 1, name: "Unit Test" });

  expect(heading).toBeInTheDocument();
});
