import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { HexColorInput, HexColorPicker } from "react-colorful";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useId } from "react";

export interface ColorPickerProps {
  label: string;
  color: string;
  testIdPrefix: string;
  onChange: (color: string) => void;
}

export const ColorPicker = ({
  label,
  color,
  onChange,
  testIdPrefix,
}: ColorPickerProps) => {
  const id = useId();
  const handleChange = (value: string) => onChange(value.toLowerCase());

  return (
    <div className="flex flex-col items-stretch">
      <Label className="flex flex-col items-stretch" htmlFor={id}>
        {label}
      </Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            className="justify-start cursor-pointer"
            data-testid={`${testIdPrefix}-color`}
          >
            <div
              className="size-4 border"
              data-testid={`${testIdPrefix}-preview`}
              style={{ backgroundColor: color }}
            ></div>
            {color}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto flex flex-col gap-2">
          <HexColorPicker color={color} onChange={handleChange} />
          <HexColorInput
            className="border rounded-md px-2 py-1 uppercase"
            aria-label="hex"
            prefixed
            color={color}
            onChange={handleChange}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
