export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export type ColorHarmony = 'complementary' | 'analogous' | 'triadic' | 'split-complementary' | 'tetradic' | 'monochromatic';

export function hexToRgb(hex: string): RGB {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return { r, g, b };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl(r: number, g: number, b: number): HSL {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export function hslToRgb(h: number, s: number, l: number): RGB {
  h /= 360;
  s /= 100;
  l /= 100;

  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

export function hexToHsl(hex: string): HSL {
  const rgb = hexToRgb(hex);
  return rgbToHsl(rgb.r, rgb.g, rgb.b);
}

export function hslToHex(h: number, s: number, l: number): string {
  const rgb = hslToRgb(h, s, l);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

export function getPositionFromHsl(hsl: HSL, radius: number): { x: number; y: number } {
  const angle = (hsl.h - 90) * (Math.PI / 180);
  const distance = (hsl.s / 100) * radius;
  return {
    x: radius + distance * Math.cos(angle),
    y: radius + distance * Math.sin(angle)
  };
}

export function getHslFromPosition(x: number, y: number, radius: number): { h: number; s: number } {
  const dx = x - radius;
  const dy = y - radius;
  let angle = Math.atan2(dy, dx) * (180 / Math.PI);
  angle = (angle + 90 + 360) % 360;
  const distance = Math.min(Math.sqrt(dx * dx + dy * dy), radius);
  const saturation = (distance / radius) * 100;
  return { h: Math.round(angle), s: Math.round(saturation) };
}

export function generateHarmonyColors(baseColor: string, harmony: ColorHarmony): string[] {
  const baseHsl = hexToHsl(baseColor);
  const colors: string[] = [baseColor];

  switch (harmony) {
    case 'complementary':
      colors.push(hslToHex((baseHsl.h + 180) % 360, baseHsl.s, baseHsl.l));
      break;

    case 'analogous':
      colors.push(hslToHex((baseHsl.h - 30 + 360) % 360, baseHsl.s, baseHsl.l));
      colors.push(hslToHex((baseHsl.h + 30) % 360, baseHsl.s, baseHsl.l));
      break;

    case 'triadic':
      colors.push(hslToHex((baseHsl.h + 120) % 360, baseHsl.s, baseHsl.l));
      colors.push(hslToHex((baseHsl.h + 240) % 360, baseHsl.s, baseHsl.l));
      break;

    case 'split-complementary':
      colors.push(hslToHex((baseHsl.h + 150) % 360, baseHsl.s, baseHsl.l));
      colors.push(hslToHex((baseHsl.h + 210) % 360, baseHsl.s, baseHsl.l));
      break;

    case 'tetradic':
      colors.push(hslToHex((baseHsl.h + 90) % 360, baseHsl.s, baseHsl.l));
      colors.push(hslToHex((baseHsl.h + 180) % 360, baseHsl.s, baseHsl.l));
      colors.push(hslToHex((baseHsl.h + 270) % 360, baseHsl.s, baseHsl.l));
      break;

    case 'monochromatic':
      colors.push(hslToHex(baseHsl.h, baseHsl.s, Math.max(20, baseHsl.l - 30)));
      colors.push(hslToHex(baseHsl.h, baseHsl.s, Math.min(80, baseHsl.l + 30)));
      colors.push(hslToHex(baseHsl.h, Math.max(20, baseHsl.s - 30), baseHsl.l));
      break;
  }

  return colors;
}

export function getRecommendedHarmony(baseColor: string): ColorHarmony {
  const hsl = hexToHsl(baseColor);

  if (hsl.s < 20) {
    return 'monochromatic';
  }

  if (hsl.l < 20 || hsl.l > 80) {
    return 'analogous';
  }

  const hueRanges: { range: [number, number]; harmony: ColorHarmony }[] = [
    { range: [0, 30], harmony: 'complementary' },
    { range: [30, 60], harmony: 'split-complementary' },
    { range: [60, 180], harmony: 'triadic' },
    { range: [180, 270], harmony: 'analogous' },
    { range: [270, 360], harmony: 'split-complementary' },
  ];

  for (const { range, harmony } of hueRanges) {
    if (hsl.h >= range[0] && hsl.h < range[1]) {
      return harmony;
    }
  }

  return 'analogous';
}

export function generateGradientPalette(baseColor: string, count: number = 4): string[] {
  const hsl = hexToHsl(baseColor);
  const colors: string[] = [];
  
  for (let i = 0; i < count; i++) {
    const hueShift = (i / (count - 1)) * 30 - 15;
    const lightnessVariation = (i % 2 === 0 ? 1 : -1) * Math.floor(i / 2) * 10;
    const newL = Math.max(20, Math.min(80, hsl.l + lightnessVariation));
    colors.push(hslToHex((hsl.h + hueShift + 360) % 360, hsl.s, newL));
  }
  
  return colors;
}
