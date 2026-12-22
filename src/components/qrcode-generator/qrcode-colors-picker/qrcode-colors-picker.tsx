import { useQRCode } from "@/context/qrcode-context";
import { ColorPicker } from "@/components/color-picker";
import { contrastRatio, luminance } from "@/lib/contrast";

const MIN_CONTRAST = 4;

const getWarning = (background: string, foreground: string) => {
  if (luminance(background) < luminance(foreground)) {
    return "O fundo está mais escuro que o QR Code. Muitos leitores não conseguem ler QR Codes invertidos.";
  }
  if (contrastRatio(background, foreground) < MIN_CONTRAST) {
    return "O contraste entre as cores está baixo. O QR Code pode não ser lido.";
  }
  return null;
};

export const QRCodeColorsPicker = () => {
  const { background, foreground, setBackground, setForeground } = useQRCode();
  const warning = getWarning(background, foreground);

  return (
    <div className="flex flex-col items-stretch gap-8">
      <ColorPicker
        label="Cor de Fundo"
        testIdPrefix="bg"
        color={background}
        onChange={(color) => setBackground(color)}
      />
      <ColorPicker
        label="Cor do QRCode"
        testIdPrefix="fg"
        color={foreground}
        onChange={(color) => setForeground(color)}
      />
      {warning && (
        <p className="text-sm text-destructive" role="status">
          {warning}
        </p>
      )}
    </div>
  );
};
