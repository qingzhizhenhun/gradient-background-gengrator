import {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  hexToHsl,
  hslToHex,
  generateHarmonyColors,
  getRecommendedHarmony,
  generateGradientPalette,
  getHslFromPosition,
  getPositionFromHsl,
  ColorHarmony,
} from '../colorUtils';

describe('Color Utils', () => {
  describe('hexToRgb', () => {
    it('should convert hex to rgb correctly', () => {
      expect(hexToRgb('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
      expect(hexToRgb('#00FF00')).toEqual({ r: 0, g: 255, b: 0 });
      expect(hexToRgb('#0000FF')).toEqual({ r: 0, g: 0, b: 255 });
      expect(hexToRgb('#FFFFFF')).toEqual({ r: 255, g: 255, b: 255 });
      expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
    });
  });

  describe('rgbToHex', () => {
    it('should convert rgb to hex correctly', () => {
      expect(rgbToHex(255, 0, 0)).toBe('#ff0000');
      expect(rgbToHex(0, 255, 0)).toBe('#00ff00');
      expect(rgbToHex(0, 0, 255)).toBe('#0000ff');
      expect(rgbToHex(255, 255, 255)).toBe('#ffffff');
      expect(rgbToHex(0, 0, 0)).toBe('#000000');
    });
  });

  describe('rgbToHsl and hslToRgb', () => {
    it('should convert between rgb and hsl correctly', () => {
      const testCases = [
        { rgb: { r: 255, g: 0, b: 0 }, hsl: { h: 0, s: 100, l: 50 } },
        { rgb: { r: 0, g: 255, b: 0 }, hsl: { h: 120, s: 100, l: 50 } },
        { rgb: { r: 0, g: 0, b: 255 }, hsl: { h: 240, s: 100, l: 50 } },
        { rgb: { r: 255, g: 255, b: 255 }, hsl: { h: 0, s: 0, l: 100 } },
        { rgb: { r: 0, g: 0, b: 0 }, hsl: { h: 0, s: 0, l: 0 } },
      ];

      testCases.forEach(({ rgb, hsl }) => {
        const convertedHsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
        expect(convertedHsl.h).toBeCloseTo(hsl.h, -1);
        expect(convertedHsl.s).toBeCloseTo(hsl.s, -1);
        expect(convertedHsl.l).toBeCloseTo(hsl.l, -1);

        const convertedRgb = hslToRgb(hsl.h, hsl.s, hsl.l);
        expect(convertedRgb.r).toBeCloseTo(rgb.r, -1);
        expect(convertedRgb.g).toBeCloseTo(rgb.g, -1);
        expect(convertedRgb.b).toBeCloseTo(rgb.b, -1);
      });
    });
  });

  describe('hexToHsl and hslToHex', () => {
    it('should convert between hex and hsl correctly', () => {
      const testColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
      
      testColors.forEach((hex) => {
        const hsl = hexToHsl(hex);
        const convertedHex = hslToHex(hsl.h, hsl.s, hsl.l);
        expect(convertedHex.toLowerCase()).toBe(hex.toLowerCase());
      });
    });
  });

  describe('generateHarmonyColors', () => {
    it('should generate complementary colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'complementary');
      expect(colors).toHaveLength(2);
      expect(colors[0]).toBe('#ff0000');
    });

    it('should generate analogous colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'analogous');
      expect(colors).toHaveLength(3);
      expect(colors[0]).toBe('#ff0000');
    });

    it('should generate triadic colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'triadic');
      expect(colors).toHaveLength(3);
      expect(colors[0]).toBe('#ff0000');
    });

    it('should generate split-complementary colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'split-complementary');
      expect(colors).toHaveLength(3);
      expect(colors[0]).toBe('#ff0000');
    });

    it('should generate tetradic colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'tetradic');
      expect(colors).toHaveLength(4);
      expect(colors[0]).toBe('#ff0000');
    });

    it('should generate monochromatic colors', () => {
      const colors = generateHarmonyColors('#ff0000', 'monochromatic');
      expect(colors).toHaveLength(4);
      expect(colors[0]).toBe('#ff0000');
    });
  });

  describe('getRecommendedHarmony', () => {
    it('should return monochromatic for low saturation colors', () => {
      const grayColor = '#808080';
      expect(getRecommendedHarmony(grayColor)).toBe('monochromatic');
    });

    it('should return analogous for very dark or light colors', () => {
      const darkColor = '#0a0a0a';
      const lightColor = '#f5f5f5';
      expect(getRecommendedHarmony(darkColor)).toBe('analogous');
      expect(getRecommendedHarmony(lightColor)).toBe('analogous');
    });

    it('should return different harmonies based on hue', () => {
      const red = '#ff0000';
      const green = '#00ff00';
      const blue = '#0000ff';
      
      const redHarmony = getRecommendedHarmony(red);
      const greenHarmony = getRecommendedHarmony(green);
      const blueHarmony = getRecommendedHarmony(blue);
      
      expect(['complementary', 'split-complementary', 'triadic', 'analogous']).toContain(redHarmony);
      expect(['complementary', 'split-complementary', 'triadic', 'analogous']).toContain(greenHarmony);
      expect(['complementary', 'split-complementary', 'triadic', 'analogous']).toContain(blueHarmony);
    });
  });

  describe('generateGradientPalette', () => {
    it('should generate the correct number of colors', () => {
      const palette4 = generateGradientPalette('#ff0000', 4);
      const palette6 = generateGradientPalette('#00ff00', 6);
      
      expect(palette4).toHaveLength(4);
      expect(palette6).toHaveLength(6);
    });

    it('should include the base color variations', () => {
      const palette = generateGradientPalette('#5135FF', 4);
      expect(palette).toHaveLength(4);
      expect(palette.every(color => color.startsWith('#'))).toBe(true);
    });
  });

  describe('Position conversion', () => {
    it('should convert between position and HSL correctly', () => {
      const radius = 100;
      const centerX = radius;
      const centerY = radius;
      
      // Test center position (should have low saturation)
      const centerHsl = getHslFromPosition(centerX, centerY, radius);
      expect(centerHsl.s).toBe(0);
      
      // Test edge position
      const edgeX = centerX + radius;
      const edgeY = centerY;
      const edgeHsl = getHslFromPosition(edgeX, edgeY, radius);
      expect(edgeHsl.s).toBe(100);
    });

    it('should maintain consistency between conversions', () => {
      const radius = 100;
      const hsl = { h: 180, s: 50, l: 50 };
      
      const position = getPositionFromHsl(hsl, radius);
      const convertedHsl = getHslFromPosition(position.x, position.y, radius);
      
      expect(convertedHsl.h).toBeCloseTo(hsl.h, -1);
      expect(convertedHsl.s).toBeCloseTo(hsl.s, -1);
    });
  });
});
