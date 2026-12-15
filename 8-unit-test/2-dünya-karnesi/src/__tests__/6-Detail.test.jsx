import { describe, expect } from "vitest";
import { renderWithRouter } from "./../test/utils";
import Detail from "../pages/Detail";
import { getCountryDetail } from "../api/worldBank";
import { mockTurkeyDetail } from "./../test/mocks";
import { findByRole, screen } from "@testing-library/dom";

// api isteği atan fonksiyonu mock'la
vi.mock("../api/worldBank");

// Detail sayası adresteki ülke kodunu useParams ile okur
// Bu yüzden MemoryRouter'a route ve path değererlerini veriyoruz
const renderDetail = (code = "TUR") =>
  renderWithRouter(<Detail />, { route: `/country/${code}`, path: "/country/:code" });

describe("Detail Sayfası", () => {
  test("yüklenirken iskelet görünümler ekrana gelir", () => {
    // api isteği atan fonksiyon çalışığında yanıt olarak promise döndürsün
    getCountryDetail.mockReturnValue(new Promise(() => {}));

    renderDetail();

    expect(screen.getByTestId("head-loader")).toBeInTheDocument();
    expect(screen.getByTestId("content-loader")).toBeInTheDocument();
  });

  test("hata olursa mesajı gösterir", async () => {
    // api isteği atan fonksiyon çalışığında yanıt olarak hata döndürsün
    getCountryDetail.mockRejectedValue(new Error("Sunucu çok yoğun"));

    renderDetail();

    expect(await screen.findByText(/sunucu çok yoğun/i)).toBeInTheDocument();
  });

  test("adresteki ülke koduyla API'a istek atar ve ülke karnesini gösterir", async () => {
    // api isteği atan fonksiyon çalışığında yanıt olarak veri döndürsün
    getCountryDetail.mockResolvedValue(mockTurkeyDetail);

    renderDetail();

    expect(await screen.findByRole("heading", { name: "Türkiye" })).toBeInTheDocument();
    expect(screen.getByText("85.878.556")).toBeInTheDocument();
    expect(screen.getByText("$18.599")).toBeInTheDocument();
    expect(screen.getByText("77,4 yıl")).toBeInTheDocument();
  });
});
