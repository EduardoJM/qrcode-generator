import { render } from "@testing-library/react";
import { Mail } from "./mail";

describe("Mail", () => {
  test("should paint the envelope with the QR Code foreground color", () => {
    const { container } = render(<Mail>content</Mail>);

    expect(container.querySelector("path")).toHaveStyle({
      fill: "var(--qrcode-foreground)",
    });
  });
});
