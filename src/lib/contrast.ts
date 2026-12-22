// Relative luminance and contrast ratio as defined by WCAG 2.
const toLinear = (channel: number) => {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

export const luminance = (hex: string) => {
  let value = hex.replace("#", "");
  if (value.length === 3) {
    value = [...value].map((c) => c + c).join("");
  }
  const [r, g, b] = [0, 2, 4].map((i) =>
    toLinear(parseInt(value.slice(i, i + 2), 16)),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrastRatio = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};
