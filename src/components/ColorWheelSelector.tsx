'use client';

import React, { useState, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, Palette } from 'lucide-react';

interface ColorWheelSelectorProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
}

export function ColorWheelSelector({ colors, onColorsChange }: ColorWheelSelectorProps) {
  const [mode, setMode] = useState<'free' | 'recommended'>('free');
  const [selectedColor, setSelectedColor] = useState(colors[0] || '#5135FF');
  const [recommendedColors, setRecommendedColors] = useState<string[]>([]);

  // 生成推荐颜色
  const generateRecommendedColors = (baseColor: string) => {
    // 转换为HSL
    const hsl = hexToHSL(baseColor);
    if (!hsl) return [];

    const { h, s, l } = hsl;
    const recommendations: string[] = [];

    // 互补色
    const complementaryHue = (h + 180) % 360;
    recommendations.push(hslToHex(complementaryHue, s, l));

    // 分裂互补色
    const splitComplementary1 = (h + 150) % 360;
    const splitComplementary2 = (h + 210) % 360;
    recommendations.push(hslToHex(splitComplementary1, s, l));
    recommendations.push(hslToHex(splitComplementary2, s, l));

    // 类比色
    const analogous1 = (h + 30) % 360;
    const analogous2 = (h - 30 + 360) % 360;
    recommendations.push(hslToHex(analogous1, s, l));
    recommendations.push(hslToHex(analogous2, s, l));

    // 三元色
    const triadic1 = (h + 120) % 360;
    const triadic2 = (h + 240) % 360;
    recommendations.push(hslToHex(triadic1, s, l));
    recommendations.push(hslToHex(triadic2, s, l));

    return recommendations;
  };

  // 当选择的颜色改变时，生成推荐颜色
  useEffect(() => {
    if (mode === 'recommended') {
      const recs = generateRecommendedColors(selectedColor);
      setRecommendedColors(recs);
    }
  }, [selectedColor, mode]);

  // 当模式改变时，更新颜色
  useEffect(() => {
    if (mode === 'recommended' && recommendedColors.length > 0) {
      onColorsChange([selectedColor, recommendedColors[0]]);
    }
  }, [mode, selectedColor, recommendedColors, onColorsChange]);

  // 选择推荐颜色
  const selectRecommendedColor = (color: string) => {
    onColorsChange([selectedColor, color]);
  };

  // 自由模式下的颜色改变
  const handleColorChange = (color: string, index: number) => {
    if (mode === 'free') {
      const newColors = [...colors];
      newColors[index] = color;
      onColorsChange(newColors);
    }
  };

  // 添加颜色
  const addColor = () => {
    if (colors.length < 8) {
      onColorsChange([...colors, '#000000']);
    }
  };

  // 移除颜色
  const removeColor = (index: number) => {
    if (colors.length > 1) {
      const newColors = colors.filter((_, i) => i !== index);
      onColorsChange(newColors);
    }
  };

  return (
    <Card className="p-6 space-y-6">
      {/* 模式选择 */}
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          Color Wheel
        </h3>
        <div className="flex gap-2">
          <Button
            variant={mode === 'free' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('free')}
          >
            Free
          </Button>
          <Button
            variant={mode === 'recommended' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('recommended')}
          >
            <Sparkles className="w-4 h-4 mr-1" />
            Recommended
          </Button>
        </div>
      </div>

      {mode === 'free' ? (
        // 自由选择模式
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {colors.map((color, index) => (
              <div key={index} className="space-y-3">
                <div className="text-sm font-medium text-muted-foreground">
                  Color {index + 1}
                </div>
                <div className="bg-muted rounded-xl p-4">
                  <HexColorPicker
                    color={color}
                    onChange={(newColor) => handleColorChange(newColor, index)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 font-mono text-sm py-2 px-3 bg-card border border-border rounded-lg">
                    {color.toUpperCase()}
                  </div>
                  {colors.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeColor(index)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      ×
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {colors.length < 8 && (
            <Button
              onClick={addColor}
              className="w-full mt-4"
            >
              + Add Color
            </Button>
          )}
        </div>
      ) : (
        // 推荐选择模式
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="text-sm font-medium text-muted-foreground">
              Base Color
            </div>
            <div className="bg-muted rounded-xl p-4">
              <HexColorPicker
                color={selectedColor}
                onChange={setSelectedColor}
              />
            </div>
            <div className="font-mono text-sm py-2 px-3 bg-card border border-border rounded-lg">
              {selectedColor.toUpperCase()}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-medium text-muted-foreground">
              Recommended Colors
            </div>
            <div className="grid grid-cols-3 gap-3">
              {recommendedColors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => selectRecommendedColor(color)}
                  className="group relative aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-primary transition-all"
                  style={{ background: color }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/50 to-transparent">
                    <span className="text-xs font-medium text-white drop-shadow-sm">
                      {color.toUpperCase()}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

// 辅助函数：Hex转HSL
function hexToHSL(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return null;

  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

// 辅助函数：HSL转Hex
function hslToHex(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;

  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };

  return `#${f(0)}${f(8)}${f(4)}`;
}