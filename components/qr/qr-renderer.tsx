"use client";

import React from "react";

import { Download, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useQRStore } from "@/lib/store/qr-store";

export const QRPreview: React.FC = () => {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const qrInstanceRef = React.useRef<any>(null);

  const {
    data,
    size,
    margin,
    dotStyle,
    primaryColor,
    backgroundColor,
    errorCorrection,
    logoDataUrl,
    logoSize,
    gradient
  } = useQRStore();

  const updateQR = React.useCallback(async () => {
    const QRModule = await import("qr-code-styling");
    const QR = QRModule.default;
    const options = {
      data,
      width: size,
      height: size,
      margin,
      type: "svg" as const,
      qrOptions: {
        errorCorrectionLevel: errorCorrection
      },
      backgroundOptions: {
        color: backgroundColor
      },
      image: logoDataUrl ?? undefined,
      imageOptions: {
        crossOrigin: "anonymous" as const,
        hideBackgroundDots: true,
        imageSize: logoSize,
        margin: 0
      },
      dotsOptions: gradient.enabled
        ? {
            type: dotStyle,
            gradient: {
              type: gradient.type,
              rotation: (gradient.rotation * Math.PI) / 180,
              colorStops: [
                { offset: 0, color: gradient.color1 },
                { offset: 1, color: gradient.color2 }
              ]
            }
          }
        : {
            type: dotStyle,
            color: primaryColor
          },
      cornersSquareOptions: {
        type: "extra-rounded" as const,
        color: gradient.enabled ? gradient.color1 : primaryColor
      },
      cornersDotOptions: {
        type: "dot" as const,
        color: gradient.enabled ? gradient.color2 : primaryColor
      }
    } satisfies ConstructorParameters<typeof QR>[0];

    if (!qrInstanceRef.current) {
      qrInstanceRef.current = new QR(options);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
        qrInstanceRef.current.append(containerRef.current);
      }
    } else {
      qrInstanceRef.current.update(options);
    }
  }, [
    backgroundColor,
    data,
    dotStyle,
    errorCorrection,
    gradient.color1,
    gradient.color2,
    gradient.enabled,
    gradient.rotation,
    gradient.type,
    logoDataUrl,
    logoSize,
    margin,
    primaryColor,
    size
  ]);

  React.useEffect(() => {
    updateQR();
  }, [updateQR]);

  const handleDownload = async (ext: "png" | "svg") => {
    if (!qrInstanceRef.current) return;
    const pixelRatio = ext === "png" ? 2 : 1;
    qrInstanceRef.current.download({ extension: ext, name: "qr-studio", size: size * pixelRatio });
  };

  const handleRefresh = () => updateQR();

  return (
    <Card className="flex flex-col gap-3 md:gap-4 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Live preview</p>
          <h3 className="font-display text-lg sm:text-xl">High-fidelity QR</h3>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="ghost" size="icon" onClick={handleRefresh} title="Refresh rendering" className="h-9 w-9 sm:h-10 sm:w-10">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button onClick={() => handleDownload("png")} className="gap-2 text-xs sm:text-sm" size="sm">
            <Download className="h-4 w-4" /> PNG
          </Button>
          <Button variant="secondary" onClick={() => handleDownload("svg")} className="gap-2 text-xs sm:text-sm" size="sm">
            <Download className="h-4 w-4" /> SVG
          </Button>
        </div>
      </div>
      <div className="flex min-h-[280px] sm:min-h-[360px] items-center justify-center rounded-lg border border-border bg-slate-950/60 p-3 md:p-6 overflow-hidden">
        <div ref={containerRef} className="flex items-center justify-center w-full h-full max-w-full"></div>
      </div>
    </Card>
  );
};
