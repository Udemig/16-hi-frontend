import { screen, render } from "@testing-library/react";
import Counter from "../components/Counter";
import { beforeEach, expect, test } from "vitest";
import userEvent from "@testing-library/user-event";

/*
 ! beforeEach
 * describe içindeki her testten önce çalışır.
 * Her testte tekrar eden hazırlık kodunu (render, element seçme) buraya taşıyabiliriz.
 * Diğerleri: afterEach (her testten sonra), beforeAll / afterAll (hepsinden önce/sonra 1 kez)
 */

describe("Counter Bileşeni", () => {
  let user;

  beforeEach(() => {
    // kullanıcı oluştur
    user = userEvent.setup();

    // bileşeni renderla
    render(<Counter />);
  });

  test("sayaç 0'dan başlar ve 'Azalt' butonu pasiftir", () => {
    // Birden fazla buton olduğu için name ile hangisini istediğimizi belirtiyoruz
    const decBtn = screen.getByRole("button", { name: "Azalt" });

    // sayaç değeri 0 mı & buton inaktif mi
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(decBtn).toBeDisabled();
  });

  test("'Arttır'a tıklanınca sayaç artar ve 'Azalt' aktif olur", async () => {
    // butonları al
    const incBtn = screen.getByRole("button", { name: "Arttır" });
    const decBtn = screen.getByRole("button", { name: "Azalt" });

    // iki kere arttır
    await user.click(incBtn); // 1
    await user.click(incBtn); // 2

    // sayacın değeri 2 oldu mu & azalt butonu aktif oldu mu
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(decBtn).not.toBeDisabled();
  });

  test("'Azalt'a tıklanınca sayaç azalır, 0'a gelince buton tekrar pasif olur", async () => {
    // butonları al
    const incBtn = screen.getByRole("button", { name: "Arttır" });
    const decBtn = screen.getByRole("button", { name: "Azalt" });

    // arttır azalt
    await user.click(incBtn); // 1
    await user.click(decBtn); // 0

    // sayaç 0 mı ve buton inaktif mi?
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(decBtn).toBeDisabled();
  });
});
