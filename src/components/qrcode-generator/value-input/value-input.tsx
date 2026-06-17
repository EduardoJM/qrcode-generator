import { useQRCode } from "@/context/qrcode-context";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { QrCode } from "lucide-react";
import { useTranslation } from "react-i18next";

export const ValueInput = () => {
  const { value, setValue } = useQRCode();
  const { t } = useTranslation("generator");

  return (
    <div>
      <Label htmlFor="value-input">{t("value.label")}</Label>
      <InputGroup>
        <InputGroupAddon>
          <QrCode data-testid="qrcode-icon" />
        </InputGroupAddon>
        <InputGroupInput
          value={value}
          id="value-input"
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          placeholder={t("value.placeholder")}
        />
      </InputGroup>
    </div>
  );
};
