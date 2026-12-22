import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toPng } from "html-to-image";
import { QRCodeProvider } from "@/context/qrcode-context";
import { ValueInput } from "@/components/qrcode-generator/value-input";
import { QRCode } from "@/components/qrcode-generator/qrcode";
import { DownloadButton } from "./download-button";

vi.mock("html-to-image", () => ({ toPng: vi.fn() }));

const renderButton = () =>
  render(
    <QRCodeProvider>
      <ValueInput />
      <QRCode />
      <DownloadButton />
    </QRCodeProvider>,
  );

const typeValue = () =>
  userEvent.type(
    screen.getByLabelText("Link do Site / Texto do QRCode"),
    "abc",
  );

describe("DownloadButton", () => {
  beforeEach(() => {
    vi.mocked(toPng).mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("should be disabled while value is empty", async () => {
    renderButton();

    expect(screen.getByRole("button", { name: "Baixar" })).toBeDisabled();

    await typeValue();

    expect(screen.getByRole("button", { name: "Baixar" })).toBeEnabled();
  });

  test("should download the QR Code image as PNG", async () => {
    const dataUrl = "data:image/png;base64,AAAA";
    vi.mocked(toPng).mockResolvedValue(dataUrl);
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        expect(this.download).toBe("qrcode.png");
        expect(this.href).toBe(dataUrl);
      });
    renderButton();
    await typeValue();

    await userEvent.click(screen.getByRole("button", { name: "Baixar" }));

    expect(toPng).toHaveBeenCalledWith(document.getElementById("qrcode"), {
      pixelRatio: 4,
    });
    expect(click).toHaveBeenCalledOnce();
    expect(
      await screen.findByRole("button", { name: "Baixado!" }),
    ).toBeInTheDocument();
  });

  test("should show an error when rendering the image fails", async () => {
    vi.mocked(toPng).mockRejectedValue(new Error("render failed"));
    renderButton();
    await typeValue();

    await userEvent.click(screen.getByRole("button", { name: "Baixar" }));

    expect(
      await screen.findByRole("button", { name: "Erro ao baixar" }),
    ).toBeInTheDocument();
  });
});
