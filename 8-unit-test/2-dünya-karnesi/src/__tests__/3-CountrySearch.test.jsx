/*
 ! 3. ADIM: Kullanıcı etkileşimi (yazma) ve yönlendirme
 * user.type(input, "metin"): Kullanıcı gibi harf harf yazar.
 * Bileşen useNavigate kullandığı için Router içinde render etmeliyiz (renderWithRouter).
 */

import userEvent from "@testing-library/user-event";
import { describe, expect } from "vitest";
import CountrySearch from "../components/home/CountrySearch";
import { mockLifeExpectancyById } from "../test/mocks";
import { getCurrentPath, renderWithRouter } from "./../test/utils";
import { screen } from "@testing-library/react";

const countries = Object.values(mockLifeExpectancyById);

describe("CountrySearch Bileşeni", () => {
  test("yazılan metne uyan ülkeleri Türkçe adlarıyla listeler", async () => {
    // bileşeni renderla
    const user = userEvent.setup();
    renderWithRouter(<CountrySearch countries={countries} />);

    // inputa "alm" yaz
    await user.type(screen.getByRole("searchbox"), "alm");

    // sonuç listesinde almanya vardır türkiye yoktur
    expect(screen.getByRole("button", { name: "Almanya" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Türkiye" })).not.toBeInTheDocument();
  });

  test("bir sonuca tıklanınca o ülkenin detay sayfasına gider", async () => {
    // bileşeni renderla
    const user = userEvent.setup();
    renderWithRouter(<CountrySearch countries={countries} />);

    // türkiye arat
    await user.type(screen.getByRole("searchbox"), "turk");

    // türkiye butonuna tıkla
    await user.click(screen.getByRole("button", { name: "Türkiye" }));

    // kullanıcı doğru sayfaya gitmiştir
    expect(getCurrentPath()).toBe("/country/TUR");
  });
});
