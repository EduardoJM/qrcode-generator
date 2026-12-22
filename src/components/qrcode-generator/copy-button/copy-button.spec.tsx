import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toBlob } from "html-to-image";
import { QRCodeProvider } from "@/context/qrcode-context";
import { ValueInput } from "@/components/qrcode-generator/value-input";
import { QRCode } from "@/components/qrcode-generator/qrcode";
import { CopyButton } from "./copy-button";

vi.mock("html-to-image", () => ({ toBlob: vi.fn() }));

const write = vi.fn();

class ClipboardItemMock {
  items: Record<string, Promise<Blob>>;

  constructor(items: Record<string, Promise<Blob>>) {
    this.items = items;
  }
}

const renderButton = () =>
  render(
    <QRCodeProvider>
      <ValueInput />
      <QRCode />
      <CopyButton />
    </QRCodeProvider>,
  );

const typeValue = () =>
  userEvent.type(
    screen.getByLabelText("Link do Site / Texto do QRCode"),
    "abc",
  );

describe("CopyButton", () => {
  beforeEach(() => {
    vi.stubGlobal("ClipboardItem", ClipboardItemMock);
    vi.stubGlobal("navigator", { clipboard: { write } });
    write.mockReset().mockResolvedValue(undefined);
    vi.mocked(toBlob).mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("should be disabled while value is empty", async () => {
    renderButton();

    expect(screen.getByRole("button", { name: "Copiar" })).toBeDisabled();

    await typeValue();

    expect(screen.getByRole("button", { name: "Copiar" })).toBeEnabled();
  });

  test("should copy the QR Code image to the clipboard", async () => {
    const blob = new Blob(["png"], { type: "image/png" });
    vi.mocked(toBlob).mockResolvedValue(blob);
    renderButton();
    await typeValue();

    await userEvent.click(screen.getByRole("button", { name: "Copiar" }));

    expect(toBlob).toHaveBeenCalledWith(document.getElementById("qrcode"), {
      pixelRatio: 4,
    });
    const [[items]] = write.mock.calls;
    await expect(items[0].items["image/png"]).resolves.toBe(blob);
    expect(
      await screen.findByRole("button", { name: "Copiado!" }),
    ).toBeInTheDocument();
  });

  test("should show an error when copying fails", async () => {
    vi.mocked(toBlob).mockResolvedValue(new Blob());
    write.mockRejectedValue(new Error("NotAllowedError"));
    renderButton();
    await typeValue();

    await userEvent.click(screen.getByRole("button", { name: "Copiar" }));

    expect(
      await screen.findByRole("button", { name: "Erro ao copiar" }),
    ).toBeInTheDocument();
  });
});
