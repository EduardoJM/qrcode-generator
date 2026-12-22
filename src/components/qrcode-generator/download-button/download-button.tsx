import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQRCode } from "@/context/qrcode-context";
import { qrcodeToPng } from "@/components/qrcode-generator/qrcode";
import { useActionStatus } from "@/components/qrcode-generator/use-action-status";

const labels = {
  idle: "Baixar",
  success: "Baixado!",
  error: "Erro ao baixar",
};

export const DownloadButton = () => {
  const { value } = useQRCode();
  const { status, run } = useActionStatus();

  const handleDownload = () =>
    run(async () => {
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = await qrcodeToPng();
      link.click();
    });

  return (
    <Button type="button" size="lg" onClick={handleDownload} disabled={!value}>
      <Download />
      {labels[status]}
    </Button>
  );
};
