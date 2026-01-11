import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://qrstudio.dev'),
  title: "QR Studio - Professional QR Code Designer",
  description: "Create beautiful, branded QR codes with gradients, logos, and custom styling. Export high-resolution PNG and SVG files. Perfect for marketing, packaging, and print materials.",
  keywords: ["qr code", "qr generator", "custom qr", "branded qr", "qr design", "marketing", "qr with logo"],
  authors: [{ name: "QR Studio" }],
  openGraph: {
    title: "QR Studio - Professional QR Code Designer",
    description: "Design gorgeous QR codes that match your brand",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 text-foreground">
        {children}
      </body>
    </html>
  );
}
