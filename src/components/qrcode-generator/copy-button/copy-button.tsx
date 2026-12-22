import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQRCode } from "@/context/qrcode-context";
import { qrcodeToBlob } from "@/components/qrcode-generator/qrcode";
import { useActionStatus } from "@/components/qrcode-generator/use-action-status";

const labels = {
  idle: "Copiar",
  success: "Copiado!",
  error: "Erro ao copiar",
};

export const CopyButton = () => {
  const { value } = useQRCode();
  const { status, run } = useActionStatus();

  // The blob promise goes straight into ClipboardItem: awaiting it before
  // clipboard.write makes Safari lose the user gesture.
  const handleCopy = () =>
    run(() =>
      navigator.clipboard.write([
        new ClipboardItem({ "image/png": qrcodeToBlob() }),
      ]),
    );

  return (
    <Button type="button" size="lg" onClick={handleCopy} disabled={!value}>
      <Copy />
      {labels[status]}
    </Button>
  );
};
