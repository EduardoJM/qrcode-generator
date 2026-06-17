import { useQRCode } from "@/context/qrcode-context";
import { ColorPicker } from "@/components/color-picker";
import { useTranslation } from "react-i18next";

export const QRCodeColorsPicker = () => {
  const { background, foreground, setBackground, setForeground } = useQRCode();
  const { t } = useTranslation("generator");

  return (
    <div className="flex flex-col items-stretch gap-8">
      <ColorPicker
        label={t("color.bg")}
        testIdPrefix="bg"
        color={background}
        onChange={(color) => setBackground(color)}
      />
      <ColorPicker
        label={t("color.fg")}
        testIdPrefix="fg"
        color={foreground}
        onChange={(color) => setForeground(color)}
      />
    </div>
  );
};
