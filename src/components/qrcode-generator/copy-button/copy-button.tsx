import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import { useQRCode } from "@/context/qrcode-context";

function dataURLtoBlob(dataURL: string) {
  const byteString = atob(dataURL.split(",")[1]);
  const arrayBuffer = new ArrayBuffer(byteString.length);
  const intArray = new Uint8Array(arrayBuffer);

  for (let i = 0; i < byteString.length; i++) {
    intArray[i] = byteString.charCodeAt(i);
  }

  return new Blob([arrayBuffer], { type: "image/png" });
}

export const CopyButton = () => {
  const { value } = useQRCode();

  const handleCopy = async () => {
    const el = document.getElementById("qrcode");
    if (!el) {
      return;
    }
    const dataUrl = await toPng(el, { pixelRatio: 4 });

    navigator.clipboard.write([
      new ClipboardItem({
        "image/png": dataURLtoBlob(dataUrl),
      }),
    ]);
  };

  return (
    <Button type="button" size="lg" onClick={handleCopy} disabled={!value}>
      <Copy />
      Copiar
    </Button>
  );
};
