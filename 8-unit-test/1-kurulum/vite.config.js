import react from "@vitejs/plugin-react";
// "vite" yerine "vitest/config" içinden import ediyoruz.
// Böylece aynı dosyada hem Vite ayarlarını hem de test ayarlarını yazabiliyoruz.
import { defineConfig } from "vitest/config";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  test: {
    // Testler Node.js'te çalışır, Node'da tarayıcı (document, window) yoktur.
    // jsdom, Node içinde sahte bir tarayıcı ortamı oluşturur.
    environment: "jsdom",

    // describe / test / expect / vi'yi her dosyada import etmeden kullanabilmek için.
    globals: true,

    // Her test dosyasından önce 1 kez çalışacak kurulum dosyası.
    setupFiles: "./src/setupTests.js",
  },
});
