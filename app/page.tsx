"use client";

import { ArrowRight, Layers, ShieldCheck, Sparkles, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QRControls } from "@/components/qr/qr-controls";
import { QRPreview } from "@/components/qr/qr-renderer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const features = [
  {
    title: "On-brand gradients",
    description: "Blend two hues, tweak angles, and preview in real time.",
    icon: <Sparkles className="h-5 w-5" />
  },
  {
    title: "Logo overlays",
    description: "Drop in your mark with smart sizing and padding.",
    icon: <Layers className="h-5 w-5" />
  },
  {
    title: "Resilient codes",
    description: "Tune error correction for print, packaging, or screens.",
    icon: <ShieldCheck className="h-5 w-5" />
  }
];

export default function Page() {
  const scrollToBuilder = () => {
    document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main className="relative isolate">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.18),transparent_35%),radial-gradient(circle_at_60%_70%,rgba(59,130,246,0.12),transparent_35%)]" />
      <section className="container grid gap-6 md:gap-10 pb-8 md:pb-10 pt-12 md:pt-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Craft gorgeous QR codes that match your brand.
            </h1>
            <p className="max-w-2xl text-base md:text-lg text-muted-foreground">
              Blend gradients, upload your logo, adjust dot styles, and export crisp PNG or SVG assets. Built for marketers, creators, and product teams who care about the details.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3">
            <Button onClick={scrollToBuilder} className="gap-2" size="lg">
              Start designing <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div id="features" className="grid gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="flex items-start gap-3 bg-white/5 backdrop-blur">
                <div className="rounded-lg bg-primary/15 p-2 text-primary">{feature.icon}</div>
                <div>
                  <p className="font-semibold text-white">{feature.title}</p>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center mt-8 lg:mt-0">
          <div className="w-full space-y-3 md:space-y-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl md:rounded-2xl border border-white/10 bg-slate-900/50 shadow-2xl">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              >
                <source src="/videos/demo.mp4" type="video/mp4" />
                <source src="/videos/demo.webm" type="video/webm" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>
            <div className="text-center space-y-1 md:space-y-2">
              <p className="text-base md:text-lg font-semibold text-white">See it in action</p>
              <p className="text-xs md:text-sm text-muted-foreground max-w-md mx-auto">
                Watch how easy it is to create professional QR codes
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="builder" className="container grid gap-4 md:gap-6 pb-12 md:pb-16 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-2 md:space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Builder</p>
          <h2 className="font-display text-2xl md:text-3xl text-white">Design and export</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
            Adjust shapes, palettes, gradients, and branding. Every tweak instantly updates the canvas so you always know how your QR will look on print, packaging, or screens.
          </p>
        </div>
        <div className="hidden lg:block" />
        <div className="order-2 lg:order-1">
          <QRControls />
        </div>
        <div className="order-1 lg:order-2 w-full">
          <div className="lg:sticky lg:top-20">
            <QRPreview />
          </div>
        </div>
      </section>
      <Footer />
    </main>
    </>
  );
}
