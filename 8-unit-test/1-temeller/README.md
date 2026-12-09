## Araçlar

| Araç                      | Görevi                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **Vitest**                | Test çalıştırıcı. Testleri bulur, çalıştırır, sonucu yazar. Vite ayarlarını kullanır. |
| **jsdom**                 | Node.js içinde sahte tarayıcı (document, window).                                     |
| **React Testing Library** | Bileşeni render eder, `screen` ile elementleri seçer.                                 |
| **jest-dom**              | DOM matcher'ları: `toBeInTheDocument`, `toHaveClass`, `toBeDisabled`...               |
| **user-event**            | Gerçek kullanıcı gibi tıklama ve yazma.                                               |

## Sıfırdan kurulum (bu projede yapılanlar)

```bash
npm create vite@latest .
npm i -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
```

1. `vite.config.js`: `defineConfig`'i `vitest/config`'ten import et, `test` alanını ekle (`environment: "jsdom"`, `globals: true`, `setupFiles`).
2. `src/setupTests.js`: `import "@testing-library/jest-dom/vitest";`
3. `package.json`: `"test": "vitest"`

## Jest'ten Vitest'e

| Jest                       | Vitest               |
| -------------------------- | -------------------- |
| `jest.fn()`                | `vi.fn()`            |
| `jest.mock("./api")`       | `vi.mock("./api")`   |
| `jest.clearAllMocks()`     | `vi.clearAllMocks()` |
| `describe / test / expect` | aynı                 |

## Dosyalama

- Testler `.test.js` / `.test.jsx` dosyalarına yazılır. Vitest bu uzantıları kendisi bulur.
- Bu projede testler `src/__tests__` klasöründe. Bileşenin yanına koymak da yaygındır.

## Unit test neden yazılır?

- Dinamik olan (state, prop, etkileşim içeren) her bileşenin testini yazarız.
- Kodda değişiklik yapınca her şeyi elle denemek yerine `npm test` ile saniyeler içinde neyin bozulduğunu görürüz.
- GitHub'a göndermeden önce hatayı yakalarız.

## Seçiciler (Queries)

- `screen` nesnesiyle erişilir, render edilen elementleri bulur.
- Öncelik sırası: `getByRole` > `getByLabelText` > `getByText` > `getByAltText` > `getByTestId`
- `getBy` (yoksa hata) · `queryBy` (yoksa null) · `findBy` (bekler, async)
- https://testing-library.com/docs/queries/about

## HTML rolleri

- Çoğu HTML elementinin bir rolü vardır: `button` → button, `h1` → heading, `a` → link, `img` → img
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles

## Matcher'lar

- `expect(...)` ile birlikte beklentimizi söyleriz.
- DOM matcher'ları: https://github.com/testing-library/jest-dom#custom-matchers
