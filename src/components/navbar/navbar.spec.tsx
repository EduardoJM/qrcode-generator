import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NavBar } from "./navbar";

describe("NavBar", () => {
  test("should render a navigation", () => {
    render(<NavBar />);

    expect(screen.queryByRole("navigation")).toBeInTheDocument();
  });

  test("should render a home anchor link", () => {
    render(<NavBar />);

    expect(screen.queryByRole("link", { name: "home" })).toBeInTheDocument();
  });

  test("should change anchor to # when click on home", async () => {
    render(<NavBar />);

    const link = screen.getByRole("link", { name: "home" });
    await userEvent.click(link);

    expect(location.hash).toEqual("");
  });

  test("should render a new qrcode anchor link", () => {
    render(<NavBar />);

    expect(
      screen.queryByRole("link", { name: "new-qrcode" }),
    ).toBeInTheDocument();
  });

  test("should change anchor to #gerar-qrcode when click on new qrcode", async () => {
    render(<NavBar />);

    const link = screen.getByRole("link", { name: "new-qrcode" });
    await userEvent.click(link);

    expect(location.hash).toEqual("#gerar-qrcode");
  });

  test("should render a faq anchor link", () => {
    render(<NavBar />);

    expect(screen.queryByRole("link", { name: "faq" })).toBeInTheDocument();
  });

  test("should change anchor to #faq when click on faq", async () => {
    render(<NavBar />);

    const link = screen.getByRole("link", { name: "faq" });
    await userEvent.click(link);

    expect(location.hash).toEqual("#faq");
  });
});
