import { fireEvent, render, screen } from "@testing-library/react";
import { QRCodeProvider } from "@/context/qrcode-context";
import { ValueInput } from "@/components/qrcode-generator/value-input";
import { QRCode } from "./qrcode";

const renderGenerator = () =>
  render(
    <QRCodeProvider>
      <ValueInput />
      <QRCode />
    </QRCodeProvider>,
  );

describe("QRCode", () => {
  test("should show an error message when value exceeds QR Code capacity", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderGenerator();

    const input = screen.getByLabelText("Link do Site / Texto do QRCode");
    // each "é" takes 2 bytes, so this exceeds capacity within maxLength
    fireEvent.change(input, { target: { value: "é".repeat(2000) } });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Texto muito longo para gerar um QR Code.",
    );
    expect(document.getElementById("qrcode")).not.toBeInTheDocument();

    fireEvent.change(input, { target: { value: "ok" } });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(document.getElementById("qrcode")).toBeInTheDocument();
  });

  test("should render the QR Code with a 4-module quiet zone", () => {
    renderGenerator();

    fireEvent.change(screen.getByLabelText("Link do Site / Texto do QRCode"), {
      target: { value: "hi" },
    });

    // version 1 has 21 modules, plus 4 modules of margin on each side
    expect(document.querySelector("#qrcode svg")).toHaveAttribute(
      "viewBox",
      "0 0 29 29",
    );
  });
});
