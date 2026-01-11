"use client";

import { QrCode } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-xl">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
              <QrCode className="h-5 w-5 text-primary" />
            </div>
            <span className="font-display text-lg text-white">QR Studio</span>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © {currentYear} QR Studio. Built with precision.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-white"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
