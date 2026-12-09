/*
 ! 1. ADIM: Prop alan basit bir bileşen
 * Bileşeni farklı proplarla render edip ekrana doğru yansıyor mu bakarız.
 */

import { render, screen } from "@testing-library/react";
import { FaUsers } from "react-icons/fa";
import StatItem from "../components/home/StatItem";

test("gönderilen propları ekrana basar", () => {
  render(<StatItem icon={FaUsers} label="Mars · Nüfus" value="10,4Mr" note="2030" />);

  expect(screen.getByText("Mars · Nüfus")).toBeInTheDocument();
  expect(screen.getByText("10,4Mr")).toBeInTheDocument();
  expect(screen.getByText("2030")).toBeInTheDocument();
  expect(screen.getByTestId("stat-icon")).toBeInTheDocument();
});

test("note verilmezse yıl satırı çıkmaz", () => {
  render(<StatItem icon={FaUsers} label="Mars · Nüfus" value="10,4Mr" />);

  expect(screen.queryByText("2030")).toBe(null);
});
