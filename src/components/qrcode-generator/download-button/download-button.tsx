import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import { useQRCode } from "@/context/qrcode-context";

export const DownloadButton = () => {
  const { value } = useQRCode();

  const handleDownload = async () => {
    const el = document.getElementById("qrcode");
    if (!el) {
      return;
    }

    const dataUrl = await toPng(el, { pixelRatio: 4 });

    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = dataUrl;
    link.click();
  };

  return (
    <Button type="button" size="lg" onClick={handleDownload} disabled={!value}>
      <Download />
      Baixar
    </Button>
  );
};
