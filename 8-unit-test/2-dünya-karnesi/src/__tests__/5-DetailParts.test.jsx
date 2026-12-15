import { render, screen } from "@testing-library/react";
import Head from "../components/detail/Head";
import { mockTurkeyDetail } from "../test/mocks";
import { describe, expect } from "vitest";
import Highlights from "../components/detail/Highlights";
import Content from "../components/detail/Content";
import { INDICATORS } from "../utils/indicators";
import { formatValue } from "../utils/format";

describe("Head Bileşeni", () => {
  test("bayrak, ad, bölge, gelir gurubu ve başkenti gösterir", () => {
    render(<Head details={mockTurkeyDetail} />);

    // başlık ekranda mı
    expect(screen.getByRole("heading", { name: "Türkiye" }));

    // resmin src'si doğru mu
    expect(screen.getByAltText("Türkiye flag")).toHaveAttribute("src", mockTurkeyDetail.flag);

    // başkent / gelir / kıta yazıları ekrandam ı
    expect(screen.getByText(/üst-orta/i)).toHaveTextContent(/ankara/i);
  });
});

describe("Highlight Bileşeni", () => {
  test("değerleri ve dünya karşılaştırmasını gösterir", () => {
    render(<Highlights highlights={mockTurkeyDetail.highlights} />);

    expect(screen.getByText("85.878.556")).toBeInTheDocument();
    expect(screen.getByText("$18.599")).toBeInTheDocument();
    expect(screen.getByText("77,4 yıl")).toBeInTheDocument();
    expect(screen.getByText("Dünya: $14.406 · ▲ %29 üstünde")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });
});

describe("Content Bileşeni", () => {
  test("gelen göstergeleri başlık, yıl ve değerler göster", () => {
    render(<Content stats={mockTurkeyDetail.stats} />);

    mockTurkeyDetail.stats.forEach(({ key, value }) => {
      const { label } = INDICATORS[key];

      // başlık
      expect(screen.getByText(label));

      // değer
      expect(screen.getByText(formatValue(key, value)));
    });
  });
});
