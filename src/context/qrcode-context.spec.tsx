import { render } from "@testing-library/react";
import { useQRCode } from "./qrcode-context";

const Consumer = () => {
  useQRCode();
  return null;
};

describe("useQRCode", () => {
  test("should throw when used outside QRCodeProvider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Consumer />)).toThrow(
      "useQRCode must be used within a QRCodeProvider",
    );
  });
});
