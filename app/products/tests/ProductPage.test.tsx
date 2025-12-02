import { render, screen } from "@testing-library/react";
import ProductPage from "../../products/[id]/page";
import products from "../../mock-data/products.json";
import { notFound } from "next/navigation";

jest.mock("next/navigation");

describe("Product Details Page", () => {

  test("renders product details correctly", async () => {
    const product = products[0];

    const ui = await ProductPage({
      params: { id: String(product.id) }
    });

    render(ui);

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(product.description)).toBeInTheDocument();
    expect(
      screen.getByText(`Price: ₹${product.price.toLocaleString("en-IN")}`)
    ).toBeInTheDocument();
  });

  test("calls notFound() for invalid product", async () => {
    await ProductPage({ params: { id: "999999" } });

    expect(notFound).toHaveBeenCalled();
  });

});
