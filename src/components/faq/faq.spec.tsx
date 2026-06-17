import { render, screen } from "@testing-library/react";
import { Faq } from "./faq";

describe("Faq", () => {
  test("should render section title", () => {
    render(<Faq />);

    expect(
      screen.queryByRole("heading", { name: "title" }),
    ).toBeInTheDocument();
  });

  test("should render titles and contents", () => {
    render(<Faq />);

    expect(screen.queryByText(/^free.title$/i)).toBeInTheDocument();
    expect(screen.queryByText("free.description")).toBeInTheDocument();

    expect(screen.queryByText(/^expiration.title$/i)).toBeInTheDocument();
    expect(screen.queryByText("expiration.description")).toBeInTheDocument();

    expect(screen.queryByText(/^open.title$/i)).toBeInTheDocument();
    expect(screen.queryByText("open.description")).toBeInTheDocument();
  });
});
