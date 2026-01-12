"use client";

import React from "react";
import { ImageIcon, Palette, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useQRStore } from "@/lib/store/qr-store";

export const QRControls: React.FC = () => {
  const {
    data,
    setData,
    dotStyle,
    setDotStyle,
    primaryColor,
    setPrimaryColor,
    backgroundColor,
    setBackgroundColor,
    errorCorrection,
    setErrorCorrection,
    size,
    setSize,
    margin,
    setMargin,
    logoDataUrl,
    setLogo,
    logoSize,
    setLogoSize,
    gradient,
    setGradient,
    reset
  } = useQRStore();

  const handleLogoUpload = (file?: File) => {
    if (!file) {
      setLogo(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid gap-3 md:gap-4">
      <Card className="bg-card/90">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Design</p>
            <h3 className="font-display text-lg sm:text-xl">QR parameters</h3>
          </div>
          <Button variant="ghost" size="sm" className="gap-2 whitespace-nowrap" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
        <div className="mt-3 md:mt-4 space-y-3 md:space-y-4">
          <div className="space-y-2">
            <Label htmlFor="data">Content</Label>
            <Input
              id="data"
              value={data}
              onChange={(e) => setData(e.target.value)}
              placeholder="Paste URL or text"
              className="text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Dot style</Label>
              <Select value={dotStyle} onValueChange={(v) => setDotStyle(v as any)}>
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rounded">Rounded</SelectItem>
                  <SelectItem value="dots">Dots</SelectItem>
                  <SelectItem value="square">Square</SelectItem>
                  <SelectItem value="extra-rounded">Extra rounded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Error correction</Label>
              <Select value={errorCorrection} onValueChange={(v) => setErrorCorrection(v as any)}>
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Error level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L">L (smallest)</SelectItem>
                  <SelectItem value="M">M</SelectItem>
                  <SelectItem value="Q">Q</SelectItem>
                  <SelectItem value="H">H (largest)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Size ({size}px)</Label>
              <Slider value={[size]} min={180} max={520} step={10} onValueChange={(v: number[]) => setSize(v[0])} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Margin ({margin}px)</Label>
              <Slider value={[margin]} min={0} max={32} step={2} onValueChange={(v: number[]) => setMargin(v[0])} />
            </div>
          </div>
        </div>
      </Card>

      <Card className="bg-card/90">
        <div className="flex items-center gap-2 text-muted-foreground flex-wrap">
          <Palette className="h-4 w-4" />
          <div>
            <p className="text-xs uppercase tracking-[0.25em]">Palette</p>
            <h3 className="font-display text-lg sm:text-xl text-foreground">Colors & Gradient</h3>
          </div>
        </div>
        <div className="mt-3 md:mt-4 space-y-3 md:space-y-4">
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Background</Label>
              <Input type="color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs md:text-sm">Primary</Label>
              <Input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-lg border border-border bg-background/60 px-3 sm:px-4 py-3">
            <div>
              <p className="text-sm font-medium">Gradient fill</p>
              <p className="text-xs text-muted-foreground">Blend two colors for the dots</p>
            </div>
            <input
              type="checkbox"
              className="h-5 w-5 accent-primary flex-shrink-0"
              checked={gradient.enabled}
              onChange={(e) => setGradient({ enabled: e.target.checked })}
            />
          </div>
          {gradient.enabled && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div className="space-y-2">
                  <Label className="text-xs md:text-sm">Color A</Label>
                  <Input type="color" value={gradient.color1} onChange={(e) => setGradient({ color1: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs md:text-sm">Color B</Label>
                  <Input type="color" value={gradient.color2} onChange={(e) => setGradient({ color2: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div className="space-y-2">
                  <Label className="text-xs md:text-sm">Type</Label>
                  <Select value={gradient.type} onValueChange={(v) => setGradient({ type: v as any })}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Gradient type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="linear">Linear</SelectItem>
                      <SelectItem value="radial">Radial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs md:text-sm">Angle ({gradient.rotation}°)</Label>
                  <Slider
                    value={[gradient.rotation]}
                    min={0}
                    max={360}
                    step={5}
                    onValueChange={(v: number[]) => setGradient({ rotation: v[0] })}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card className="bg-card/90">
        <div className="flex items-center gap-2 text-muted-foreground flex-wrap">
          <ImageIcon className="h-4 w-4 flex-shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-[0.25em]">Branding</p>
            <h3 className="font-display text-lg sm:text-xl text-foreground">Logo overlay</h3>
          </div>
        </div>
        <div className="mt-3 md:mt-4 space-y-3 md:space-y-4">
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-2 md:p-3">
            <p className="text-xs md:text-sm font-medium text-accent mb-1">💡 Best Results</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Upload a logo with a <span className="font-semibold text-foreground">transparent/clear background</span> (PNG format recommended). This ensures your logo blends seamlessly with the QR code.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo" className="text-xs md:text-sm">Logo file</Label>
            <Input
              id="logo"
              type="file"
              accept="image/*"
              onChange={(e) => handleLogoUpload(e.target.files?.[0])}
              className="text-sm cursor-pointer"
            />
            {logoDataUrl && (
              <div className="flex items-center gap-2 text-xs text-green-400">
                <div className="h-2 w-2 rounded-full bg-green-400 flex-shrink-0" />
                Logo loaded successfully
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label className="text-xs md:text-sm">Logo size ({Math.round(logoSize * 100)}%)</Label>
            <Slider value={[logoSize]} min={0.1} max={0.35} step={0.01} onValueChange={(v: number[]) => setLogoSize(v[0])} />
          </div>
        </div>
      </Card>
    </div>
  );
};
