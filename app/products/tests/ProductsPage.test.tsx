import { render, screen } from "@testing-library/react";
import ProductsPage from "../../products/page";
import userEvent from "@testing-library/user-event";
import products from "../../mock-data/products.json";
import "@testing-library/jest-dom";

describe("ProductsPage", () => {
  test("renders the main heading and description", () => {
    render(<ProductsPage />);

    expect(
      screen.getByRole("heading", { name: /all products/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/browse our complete smartphone collection/i)
    ).toBeInTheDocument();
  });

  test("displays all products initially", () => {
    render(<ProductsPage />);

    products.forEach((p) => {
      expect(screen.getByText(p.name)).toBeInTheDocument();
      expect(screen.getByText(`SKU: ${p.id}`)).toBeInTheDocument();
      expect(
        screen.getByText(`₹${p.price.toLocaleString("en-IN")}`)
      ).toBeInTheDocument();
    });
  });

  test("filters products when typing in the search bar", async () => {
    render(<ProductsPage />);

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "Pixel");

    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes("pixel")
    );

    filtered.forEach((p) => {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    });

    const remaining = products.filter(
      (p) => !p.name.toLowerCase().includes("pixel")
    );

    remaining.forEach((p) => {
      expect(screen.queryByText(p.name)).not.toBeInTheDocument();
    });
  });

  test("shows 'No products found' when search has no results", async () => {
    render(<ProductsPage />);

    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "NonExistingProduct");

    expect(screen.getByText(/no products found/i)).toBeInTheDocument();
  });
});
