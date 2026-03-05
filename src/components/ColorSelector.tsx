'use client';

import { useState, useCallback } from 'react';
import { ColorWheel } from './ColorWheel';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  ColorHarmony, 
  generateHarmonyColors, 
  getRecommendedHarmony,
  generateGradientPalette,
  hexToHsl,
  hslToHex
} from '@/lib/colorUtils';
import { cn } from '@/lib/utils';
import { 
  Palette, 
  Sparkles, 
  Wand2, 
  RefreshCw,
  Check,
  Trash2,
  Plus,
  Lightbulb
} from 'lucide-react';

type SelectionMode = 'free' | 'recommended';

interface ColorSelectorProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
  maxColors?: number;
}

const harmonyLabels: Record<ColorHarmony, { name: string; description: string }> = {
  complementary: { name: '互补色', description: '色轮上相对的两种颜色，对比强烈' },
  analogous: { name: '类似色', description: '色轮上相邻的颜色，和谐统一' },
  triadic: { name: '三色组', description: '色轮上等距的三种颜色，平衡丰富' },
  'split-complementary': { name: '分裂互补', description: '一种颜色与其互补色两侧的颜色' },
  tetradic: { name: '四色组', description: '色轮上两组互补色，丰富多彩' },
  monochromatic: { name: '单色', description: '同一色相的不同明度变化' },
};

export function ColorSelector({ colors, onColorsChange, maxColors = 8 }: ColorSelectorProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [baseColor, setBaseColor] = useState(colors[0] || '#5135FF');
  const [selectedHarmony, setSelectedHarmony] = useState<ColorHarmony>('analogous');
  const [lightness, setLightness] = useState(50);

  const handleBaseColorChange = useCallback((color: string) => {
    setBaseColor(color);
    const hsl = hexToHsl(color);
    setLightness(hsl.l);
    
    if (mode === 'recommended') {
      const recommended = getRecommendedHarmony(color);
      setSelectedHarmony(recommended);
      const harmonyColors = generateHarmonyColors(color, recommended);
      onColorsChange(harmonyColors.slice(0, maxColors));
    }
  }, [mode, maxColors, onColorsChange]);

  const handleLightnessChange = (value: number) => {
    setLightness(value);
    const hsl = hexToHsl(baseColor);
    const newColor = hslToHex(hsl.h, hsl.s, value);
    setBaseColor(newColor);
    
    if (mode === 'recommended') {
      const harmonyColors = generateHarmonyColors(newColor, selectedHarmony);
      onColorsChange(harmonyColors.slice(0, maxColors));
    }
  };

  const applyHarmony = (harmony: ColorHarmony) => {
    setSelectedHarmony(harmony);
    const harmonyColors = generateHarmonyColors(baseColor, harmony);
    onColorsChange(harmonyColors.slice(0, maxColors));
  };

  const generateRecommended = () => {
    const recommended = getRecommendedHarmony(baseColor);
    setSelectedHarmony(recommended);
    const harmonyColors = generateHarmonyColors(baseColor, recommended);
    onColorsChange(harmonyColors.slice(0, maxColors));
  };

  const addColor = () => {
    if (colors.length < maxColors) {
      const newColors = [...colors, baseColor];
      onColorsChange(newColors);
    }
  };

  const removeColor = (index: number) => {
    if (colors.length > 2) {
      const newColors = colors.filter((_, i) => i !== index);
      onColorsChange(newColors);
    }
  };

  const updateColor = (index: number, color: string) => {
    const newColors = [...colors];
    newColors[index] = color;
    onColorsChange(newColors);
    if (index === 0) {
      setBaseColor(color);
    }
  };

  const generateRandomPalette = () => {
    const randomHue = Math.floor(Math.random() * 360);
    const randomSat = Math.floor(Math.random() * 40) + 60;
    const randomColor = hslToHex(randomHue, randomSat, lightness);
    setBaseColor(randomColor);
    
    if (mode === 'recommended') {
      const recommended = getRecommendedHarmony(randomColor);
      setSelectedHarmony(recommended);
      const harmonyColors = generateHarmonyColors(randomColor, recommended);
      onColorsChange(harmonyColors.slice(0, maxColors));
    } else {
      const palette = generateGradientPalette(randomColor, 4);
      onColorsChange(palette);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="flex gap-2 p-1 bg-muted rounded-lg">
        <button
          onClick={() => setMode('free')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
            mode === 'free' 
              ? "bg-background text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Palette className="w-4 h-4" />
          自由选择
        </button>
        <button
          onClick={() => setMode('recommended')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
            mode === 'recommended' 
              ? "bg-background text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="w-4 h-4" />
          推荐选择
        </button>
      </div>

      {/* Color Wheel Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-lg flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-primary" />
            色轮选择
          </h3>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={generateRandomPalette}
            className="text-muted-foreground"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            随机
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <ColorWheel 
            color={baseColor} 
            onChange={handleBaseColorChange}
            size={180}
          />
          
          <div className="flex-1 space-y-4 w-full">
            {/* Base Color Display */}
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-xl border-2 border-border shadow-sm"
                style={{ backgroundColor: baseColor }}
              />
              <div className="flex-1">
                <label className="text-sm font-medium text-muted-foreground">基础颜色</label>
                <Input
                  type="text"
                  value={baseColor.toUpperCase()}
                  onChange={(e) => handleBaseColorChange(e.target.value)}
                  className="font-mono text-sm uppercase mt-1"
                />
              </div>
            </div>

            {/* Lightness Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">明度</span>
                <span className="font-mono">{lightness}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={lightness}
                onChange={(e) => handleLightnessChange(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>暗</span>
                <span>亮</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Mode - Harmony Selection */}
      {mode === 'recommended' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-chart-2" />
              配色方案
            </h3>
            <Button 
              size="sm" 
              variant="secondary"
              onClick={generateRecommended}
              className="text-xs"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              智能推荐
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(harmonyLabels) as ColorHarmony[]).map((harmony) => (
              <button
                key={harmony}
                onClick={() => applyHarmony(harmony)}
                className={cn(
                  "p-3 rounded-lg border text-left transition-all",
                  selectedHarmony === harmony
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground/50"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{harmonyLabels[harmony].name}</span>
                  {selectedHarmony === harmony && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {harmonyLabels[harmony].description}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Colors */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold flex items-center gap-2">
            <Palette className="w-4 h-4 text-primary" />
            已选颜色
            <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-muted-foreground">
              {colors.length}/{maxColors}
            </span>
          </h3>
          {mode === 'free' && colors.length < maxColors && (
            <Button size="sm" variant="ghost" onClick={addColor}>
              <Plus className="w-4 h-4 mr-1" />
              添加
            </Button>
          )}
        </div>

        <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
          {colors.map((color, index) => (
            <div key={index} className="flex items-center gap-3 group">
              <div className="relative flex-shrink-0">
                <Input
                  type="color"
                  value={color}
                  onChange={(e) => updateColor(index, e.target.value)}
                  className="w-10 h-10 p-1 rounded-lg cursor-pointer"
                />
              </div>
              <div 
                className="flex-1 h-10 rounded-lg border border-border"
                style={{ backgroundColor: color }}
              />
              <Input
                type="text"
                value={color.toUpperCase()}
                onChange={(e) => updateColor(index, e.target.value)}
                className="w-24 font-mono text-xs uppercase"
              />
              {colors.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeColor(index)}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Color Preview Strip */}
        <div className="flex h-8 rounded-lg overflow-hidden border border-border">
          {colors.map((color, index) => (
            <div
              key={index}
              className="flex-1"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
