import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import IndicatorTabs from "../components/home/IndicatorTabs";
import { expect, test } from "vitest";
import WorldMap from "../components/home/WorldMap";
import { MAP_INDICATORS } from "../utils/indicators";
import { renderWithRouter } from "./../test/utils";
import { mockCountriesById } from "../test/mocks";

describe("IndicatorTabs Bileşeni", () => {
  test("bir sekmeye tıklanınca onChange o göstergenin key'ile çağırlır", async () => {
    // vi.fn(): içi boş, ama kaç kez ve hangi parametreyle çağrıldığını kaydeden sahte fonksiyon.
    // Bileşenin "üst bileşene haber veriyor mu?" sorusunu böyle test ederiz.
    const handleChange = vi.fn();
    const user = userEvent.setup();

    // bileşeni renderla
    render(<IndicatorTabs active="lifeExpectancy" onChange={handleChange} />);

    // yaşam süresi butonu aktif mi ve Kişi Başı Gelir inaktif mi?
    expect(screen.getByRole("tab", { name: "Yaşam Süresi" })).toHaveClass("tab-chip-on");
    expect(screen.getByRole("tab", { name: "Kişi Başı Gelir" })).not.toHaveClass("tab-chip-on");

    // butona tıkla
    await user.click(screen.getByRole("tab", { name: "Kişi Başı Gelir" }));

    // fonksiyon çalıştı mı ve doğru parametreyi aldı mı
    expect(handleChange).toHaveBeenCalledWith("gdpPerCapita");
  });
});

describe("WorlMap Bileşeni", () => {
  test("Ülkenin üzerine gelince bilgi kartı çıkar, ayrılınca kaybolur", async () => {
    const user = userEvent.setup();
    renderWithRouter(<WorldMap indicator={MAP_INDICATORS[0]} countriesById={mockCountriesById} />);

    // mouse'u bir ülkenin üzerine getir
    await user.hover(await screen.findByLabelText("Turkey"));

    // ekrana önizleme kartı geldi mi
    const card = screen.getByTestId("hover-card");
    expect(card).toHaveTextContent("Türkiye");
    expect(card).toHaveTextContent("77,4 yıl");

    // mouse'u ülkeinin üzerinden çek
    await user.unhover(screen.getByLabelText("Turkey"));

    // önzileme kartı ekrandan gitti mi
    expect(screen.queryByTestId("hover-card")).not.toBeInTheDocument();
  });
});
