import { QRCodeSVG } from "qrcode.react";
import type { CSSProperties } from "react";
import { useQRCode } from "@/context/qrcode-context";
import { QRCodeErrorBoundary } from "./qrcode-error-boundary";

export const QRCode = () => {
  const { foreground, background, frame: Frame, value } = useQRCode();

  return (
    <div
      style={
        {
          "--qrcode-foreground": foreground,
          "--qrcode-background": background,
        } as CSSProperties
      }
      className="flex flex-col items-center"
    >
      {/* key resets the boundary when the value changes */}
      <QRCodeErrorBoundary key={value}>
        <div id="qrcode">
          <Frame>
            <QRCodeSVG
              value={value}
              bgColor={background}
              fgColor={foreground}
              marginSize={4}
            />
          </Frame>
        </div>
      </QRCodeErrorBoundary>
    </div>
  );
};
