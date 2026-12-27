/** Përzierje ngjyrash në OKLab/OKLCH, që tonet e Android-it të dalin nga një ngjyrë e vetme bazë. */
type Lab = [number, number, number];

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.length === 4 ? hex.replace(/[0-9a-f]/gi, '$&$&') : hex;
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
}

function hexToLab(hex: string): Lab {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7825495645 * m - 0.808675766 * s,
  ];
}

function labToRgb([L, a, b]: Lab): number[] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const inGamut = (rgb: number[]) => rgb.every((v) => v >= -0.0005 && v <= 1.0005);
const rgbToHex = (rgb: number[]) =>
  '#' + rgb.map((v) => Math.round(Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, v))))) * 255).toString(16).padStart(2, '0')).join('');

/** E njëjta nuancë (hue) si `seed`, me ndriçim dhe ngopje të caktuar. */
export function tone(seed: string, lightness: number, chroma: number): string {
  const [, a, b] = hexToLab(seed);
  const seedChroma = Math.hypot(a, b) || 1;
  let c = chroma;
  let rgb = labToRgb([lightness, (a / seedChroma) * c, (b / seedChroma) * c]);
  while (!inGamut(rgb) && c > 0) {
    c -= 0.004;
    rgb = labToRgb([lightness, (a / seedChroma) * c, (b / seedChroma) * c]);
  }
  return rgbToHex(rgb);
}

/** Ngopja (chroma) e një ngjyre. */
export function chromaOf(hex: string): number {
  const [, a, b] = hexToLab(hex);
  return Math.hypot(a, b);
}

/** `amount` = pjesa e ngjyrës së parë (0…1). */
export function mix(first: string, second: string, amount: number): string {
  const x = hexToLab(first);
  const y = hexToLab(second);
  return rgbToHex(labToRgb(x.map((v, i) => v * amount + y[i] * (1 - amount)) as Lab));
}

export function alpha(hex: string, opacity: number): string {
  const [r, g, b] = hexToRgb(hex).map((v) => Math.round(v * 255));
  return `rgba(${r},${g},${b},${opacity})`;
}
