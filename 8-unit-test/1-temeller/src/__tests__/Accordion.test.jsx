import { render, screen } from "@testing-library/react";
import Accordion from "../components/Accordion";
import userEvent from "@testing-library/user-event";

/*
 ! Seçici (query) türleri
 * getBy...   -> Element yoksa testi HATA ile durdurur. "Kesin olmalı" dediğimiz yerlerde.
 * queryBy... -> Element yoksa null döner. "Olmamalı" kontrolü için kullanılır.
 * findBy...  -> Element gelene kadar bekler (async). API'dan gelen veriler için.
*/

describe("Accordion Bileşeni", () => {
  test("gönderilen propları ekrana basar", () => {
    // Testte uygulamadakiyle aynı propları göndermek zorunda değiliz
    render(
      <Accordion
        title="Firebase Nedir?"
        content="Firebase, Google tarafından geliştirilmiş bir bulut platformudur."
      />,
    );

    // başlık göndeirlen propa göre mi yazıyor
    expect(screen.getByRole("heading")).toHaveTextContent("Firebase Nedir?");

    // açıklama gönderilen propa göre mi yazıyor
    // Rolü olmayan elementleri data-testid ile seçebiliriz (son çare olarak)
    expect(screen.getByTestId("paragraph")).toHaveTextContent(/google tarafından/i);
  });

  test("butona tıklandıkça içerik gizlenir / gösterilir", async () => {
    const user = userEvent.setup();
    render(<Accordion title="Başlık" content="İçerik" />);

    const button = screen.getByRole("button", { name: /gizle/i });
    const paragraph = screen.getByTestId("paragraph");

    // başlangıçta kapalı
    expect(paragraph).toHaveClass("hidden");

    // butona tıkla ve açıldı mı?
    await user.click(button);
    expect(paragraph).toHaveClass("block");
    expect(paragraph).not.toHaveClass("hidden");

    // butona biadaha tıkla ve kapandı mı?
    await user.click(button);
    expect(paragraph).toHaveClass("hidden");
  });
});
