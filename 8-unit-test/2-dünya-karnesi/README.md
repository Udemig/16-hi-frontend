# Unit Test Kurulum

1. npm i -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
2. `vite.config.js`: `defineConfig`'i `vitest/config`'ten import et, `test` alanını ekle (`environment: "jsdom"`, `globals: true`, `setupFiles`).
3. `src/setupTests.js`: `import "@testing-library/jest-dom/vitest";`
4. `package.json`: `"test": "vitest"`

Jest'teki gibi Babel, `jest.config`, CSS/resim mock dosyaları gerekmez. Vitest bunları Vite ile zaten çözer.

## Kütüphaneler

- **Uygulama:** react-router-dom, axios, react-simple-maps, i18n-iso-countries, react-icons, millify, tailwindcss
- **Test:** vitest, jsdom, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, @vitest/coverage-v8
- npm i react-router-dom axios react-simple-maps i18n-iso-countries react-icons millify

## Test yazma zamanı: TDD

Test güdümlü geliştirme (Test Driven Development): test koddan önce yazılır. "Red to green":

1. **Test yaz:** İstenen davranışın testini yaz.
2. **Çalıştır:** Kod olmadığı için test kırmızı (başarısız).
3. **Kodu yaz:** Testi geçirecek en az kodu yaz.
4. **Çalıştır:** Test yeşil.
5. **Refactor:** Kodu iyileştir, testler hala yeşil mi kontrol et.
