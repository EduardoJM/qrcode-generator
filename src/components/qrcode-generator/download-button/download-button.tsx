import { Download } from "lucide-react";
import { toPng } from "html-to-image";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

export const DownloadButton = () => {
  const { t } = useTranslation("generator");

  const handleDownload = async () => {
    const el = document.getElementById("qrcode");
    if (!el) {
      return;
    }

    const dataUrl = await toPng(el, {});

    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = dataUrl;
    link.click();
  };

  return (
    <Button type="button" size="lg" onClick={handleDownload}>
      <Download />
      {t("download")}
    </Button>
  );
};
