# QR Studio – Professional QR Code Designer

A production-ready, professional QR code generator built with **Next.js 14**, **Tailwind CSS**, **shadcn/ui**, and **Zustand**. 

## Features

- 🎨 **Gradients & custom colors** – Blend two hues with adjustable angles, or use solid fills
- 🖼️ **Logo overlays** – Upload your brand assets with automatic background removal for transparent logos
- 🔧 **Full controls** – Choose dot shapes, error correction levels, margins, and export sizes
- 📦 **Export PNG & SVG** – High-resolution output (2× for PNG)
- 📱 **Responsive & accessible** – Professional UI with smooth navigation
- ⚡ **Live preview** – Updates in real time using `qr-code-styling`
- 🎯 **Production-ready** – Clean code, SEO optimized, with header and footer

## Tech Stack

- [Next.js 14](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://radix-ui.com)
- [Zustand](https://github.com/pmndrs/zustand) (state management)
- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) (QR rendering engine)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the dev server**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Project Structure

```
qrcode/
├── app/
│   ├── globals.css       # Tailwind, custom variables, dark theme
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Landing + builder page
├── components/
│   ├── qr/
│   │   ├── qr-controls.tsx   # Design sidebar controls
│   │   └── qr-renderer.tsx   # Live preview panel with export buttons
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── store/
│   │   └── qr-store.ts   # Zustand store for QR state
│   └── utils.ts          # Tailwind merge helper
└── package.json
```

## Deployment

Deploy on [Vercel](https://vercel.com):

```bash
npm run build
```

The `qr-code-styling` library is dynamically imported to avoid SSR issues.

## License

MIT – feel free to use in personal or commercial projects.

---

Built with ❤️ using Next.js 14
