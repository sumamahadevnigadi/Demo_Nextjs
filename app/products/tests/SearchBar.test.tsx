import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../../components/SearchBar";

describe("SearchBar Component", () => {
  test("renders input with placeholder", () => {
    render(<SearchBar value="" onChange={() => {}} />);

    expect(
      screen.getByPlaceholderText("Search your products here....")
    ).toBeInTheDocument();
  });

  test("shows the passed value", () => {
    render(<SearchBar value="Pixel" onChange={() => {}} />);

    expect(screen.getByDisplayValue("Pixel")).toBeInTheDocument();
  });

  test("calls onChange when typing", async () => {
    const user = userEvent.setup();
    const mockFn = jest.fn();

    render(<SearchBar value="" onChange={mockFn} />);

    const input = screen.getByPlaceholderText(
      "Search your products here...."
    );

    await user.type(input, "iPhone");

    // Should be called once for every character typed
    expect(mockFn).toHaveBeenCalledTimes(6);

    // Last call should be with final value
    expect(mockFn).toHaveBeenLastCalledWith("iPhone");
  });
});
