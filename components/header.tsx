"use client";

import { QrCode } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <QrCode className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl text-white">QR Studio</span>
        </div>
      </div>
    </header>
  );
};
