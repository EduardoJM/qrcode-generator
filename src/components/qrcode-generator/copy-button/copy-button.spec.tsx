import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QRCodeProvider } from "@/context/qrcode-context";
import { ValueInput } from "@/components/qrcode-generator/value-input";
import { CopyButton } from "./copy-button";

const renderButton = () =>
  render(
    <QRCodeProvider>
      <ValueInput />
      <CopyButton />
    </QRCodeProvider>,
  );

describe("CopyButton", () => {
  test("should be disabled while value is empty", async () => {
    renderButton();

    expect(screen.getByRole("button", { name: "Copiar" })).toBeDisabled();

    await userEvent.type(
      screen.getByLabelText("Link do Site / Texto do QRCode"),
      "abc",
    );

    expect(screen.getByRole("button", { name: "Copiar" })).toBeEnabled();
  });
});
