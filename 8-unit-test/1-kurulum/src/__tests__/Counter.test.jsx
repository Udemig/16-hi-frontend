import { screen, render } from "@testing-library/react";
import Counter from "../components/Counter";
import { expect } from "vitest";
import userEvent from "@testing-library/user-event";

describe("Counter Bileşeni", () => {
  test("sayaç 0'dan başlar ve 'Azalt' butonu pasiftir", () => {
    // bileşeni renderla
    render(<Counter />);

    // Birden fazla buton olduğu için name ile hangisini istediğimizi belirtiyoruz
    const decBtn = screen.getByRole("button", { name: "Azalt" });

    // sayaç değeri 0 mı & buton inaktif mi
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(decBtn).toBeDisabled();
  });

  test("'Arttır'a tıklanınca sayaç artar ve 'Azalt' aktif olur", async () => {
    // kullanıcı oluştur
    const user = userEvent.setup();

    // bileşeni renderla
    render(<Counter />);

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

  // todo: azalt butonu
});
