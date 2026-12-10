import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";

// Link, useNavigate, useParams gibi router özelliklerini kullanan bileşenler
// bir Router içinde render edilmek zorunda. Testte BrowserRouter yerine MemoryRouter kullanırız:
// adres çubuğu yerine adresi hafızada tutar ve başlangıç adresini biz seçeriz.
//
// Ekranda o anki adresi gösteren küçük bir bileşen de ekliyoruz.
// Böylece "tıklayınca doğru sayfaya gitti mi?" sorusunu test edebiliyoruz.
const LocationDisplay = () => {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
};

export const renderWithRouter = (ui, { route = "/", path = "*" } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path={path} element={ui} />
      </Routes>
      <LocationDisplay />
    </MemoryRouter>,
  );
};

// O anki adresi döndürür: expect(getCurrentPath()).toBe("/country/TR")
export const getCurrentPath = () => screen.getByTestId("location").textContent;
