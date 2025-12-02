import { render, screen } from "@testing-library/react";
import Navbar from "../../components/Navbar";
import "@testing-library/jest-dom";

describe("Navbar", () => {
  test("renders the logo", () => {
    render(<Navbar />);
    const logo = screen.getByRole("img", { name: /logo/i });
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/favicon.ico");
  });

  test("renders navigation links", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /products/i })).toBeInTheDocument();
  });

  test("navigation links have correct hrefs", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /products/i })).toHaveAttribute("href", "/products");
  });
});
