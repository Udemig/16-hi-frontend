import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import tailwindcss from "@tailwindcss/vite";

// Proxy: Vekil Sunucu
// Dünya Bankası API'ı bazı cevaplarda CORS başlığını göndermiyor ve önbelleği bu eksik cevabı
// saatlerce aynen dağıtıyor. Tarayıcı da o cevabı engelliyor (ör. "Detay verisi CORS hatası veriyor).
// Çözüm: tarayıcı API'a değil kendi sunucumuza (/wb) istek atar, Vite isteği Dünya Bankası'na iletir.
// Sunucudan sunucuya istekte CORS kontrolü yoktur.
const worldBankProxy = {
  "/wb": {
    target: "https://api.worldbank.org",
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/wb/, ""),
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // npm run dev  yönlendirme
  server: { proxy: worldBankProxy },

  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setupTests.js",
  },
});
