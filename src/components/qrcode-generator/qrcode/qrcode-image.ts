import { toBlob, toPng } from "html-to-image";

const options = { pixelRatio: 4 };

const getQRCodeElement = () => {
  const el = document.getElementById("qrcode");
  if (!el) {
    throw new Error("QR Code is not rendered");
  }
  return el;
};

export const qrcodeToPng = () => toPng(getQRCodeElement(), options);

export const qrcodeToBlob = async () => {
  const blob = await toBlob(getQRCodeElement(), options);
  if (!blob) {
    throw new Error("Could not render the QR Code image");
  }
  return blob;
};
