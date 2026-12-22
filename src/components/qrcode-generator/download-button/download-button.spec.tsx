import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QRCodeProvider } from "@/context/qrcode-context";
import { ValueInput } from "@/components/qrcode-generator/value-input";
import { DownloadButton } from "./download-button";

const renderButton = () =>
  render(
    <QRCodeProvider>
      <ValueInput />
      <DownloadButton />
    </QRCodeProvider>,
  );

describe("DownloadButton", () => {
  test("should be disabled while value is empty", async () => {
    renderButton();

    expect(screen.getByRole("button", { name: "Baixar" })).toBeDisabled();

    await userEvent.type(
      screen.getByLabelText("Link do Site / Texto do QRCode"),
      "abc",
    );

    expect(screen.getByRole("button", { name: "Baixar" })).toBeEnabled();
  });
});
