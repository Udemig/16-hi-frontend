/*
 ! Kullanıcı Etkileşimi: fireEvent ve userEvent
 * fireEvent.click(el): Tek bir "click" olayını tetikler. Senkrondur, await gerekmez.
 * userEvent.click(el): Gerçek kullanıcı gibi davranır (hover, mousedown, mouseup, click...).
 * Asenkrondur, bu yüzden test fonksiyonu "async" olmalı ve "await" kullanılmalı.
 * Önerilen: userEvent. Gerçek kullanıcıya daha yakın olduğu için daha güvenilir test sağlar.
 */

import { screen, render, fireEvent } from "@testing-library/react";
import ColorButton from "../components/ColorButton";
import userEvent from "@testing-library/user-event";

describe("ColorButton Bileşeni", () => {
  test("başlanıçta kırmızıdır ve 'Maviye Çevir' yazar", () => {
    render(<ColorButton />);

    // selector
    const button = screen.getByRole("button");

    // matcher
    expect(button).toHaveStyle({ background: "red" });

    // /maviye/i bir regex'tir: "i" büyük/küçük harf farkını önemsemez
    expect(button).toHaveTextContent(/maviye/i);
  });

  // v1:  fireEvent
  test("fireEvent: tıklanınca renk ve yazı değişir", () => {
    // bileşeni renderla
    render(<ColorButton />);

    // buton elementini al
    const button = screen.getByRole("button");

    // butona tıkla
    fireEvent.click(button);

    // renk ve yazı doğru değişti mi kontrol ettim
    expect(button).toHaveStyle({ background: "blue" });
    expect(button).toHaveTextContent("Kırmızıya Çevir");

    // butona tıkla
    fireEvent.click(button);

    // renk ve yazı doğru değişti mi kontrol ettim
    expect(button).toHaveStyle({ background: "red" });
    expect(button).toHaveTextContent("Maviye Çevir");
  });

  // v2:  userEvent
  test("userEvent: tıklanınca renk ve yazı değişir", async () => {
    // setup ile bir "kullanıcı" oluştur
    const user = userEvent.setup();

    // bileşeni renderla
    render(<ColorButton />);

    // buton elementini al
    const button = screen.getByRole("button");

    // butona tıkla
    await user.click(button);

    // renk ve yazı doğru değişti mi kontrol ettim
    expect(button).toHaveStyle({ background: "blue" });
    expect(button).toHaveTextContent("Kırmızıya Çevir");

    // butona tıkla
    await user.click(button);

    // renk ve yazı doğru değişti mi kontrol ettim
    expect(button).toHaveStyle({ background: "red" });
    expect(button).toHaveTextContent("Maviye Çevir");
  });
});
