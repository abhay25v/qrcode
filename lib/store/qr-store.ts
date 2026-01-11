import { create } from "zustand";

type ErrorLevel = "L" | "M" | "Q" | "H";
type DotStyle = "dots" | "rounded" | "square" | "extra-rounded";
type GradientType = "linear" | "radial";

type GradientConfig = {
  enabled: boolean;
  type: GradientType;
  rotation: number; // degrees
  color1: string;
  color2: string;
};

type QRState = {
  data: string;
  size: number;
  margin: number;
  dotStyle: DotStyle;
  primaryColor: string;
  backgroundColor: string;
  errorCorrection: ErrorLevel;
  logoDataUrl: string | null;
  logoSize: number; // ratio 0..1 relative to QR size
  gradient: GradientConfig;
};

type QRActions = {
  setData: (data: string) => void;
  setDotStyle: (style: DotStyle) => void;
  setPrimaryColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setErrorCorrection: (level: ErrorLevel) => void;
  setSize: (size: number) => void;
  setMargin: (margin: number) => void;
  setLogo: (dataUrl: string | null) => void;
  setLogoSize: (ratio: number) => void;
  setGradient: (partial: Partial<GradientConfig>) => void;
  reset: () => void;
};

const initialState: QRState = {
  data: "https://qrstudio.dev",
  size: 320,
  margin: 12,
  dotStyle: "rounded",
  primaryColor: "#a855f7",
  backgroundColor: "#0f172a",
  errorCorrection: "Q",
  logoDataUrl: null,
  logoSize: 0.2,
  gradient: {
    enabled: true,
    type: "linear",
    rotation: 45,
    color1: "#a855f7",
    color2: "#22d3ee"
  }
};

export const useQRStore = create<QRState & QRActions>((set) => ({
  ...initialState,
  setData: (data) => set({ data }),
  setDotStyle: (dotStyle) => set({ dotStyle }),
  setPrimaryColor: (primaryColor) => set({ primaryColor }),
  setBackgroundColor: (backgroundColor) => set({ backgroundColor }),
  setErrorCorrection: (errorCorrection) => set({ errorCorrection }),
  setSize: (size) => set({ size }),
  setMargin: (margin) => set({ margin }),
  setLogo: (logoDataUrl) => set({ logoDataUrl }),
  setLogoSize: (logoSize) => set({ logoSize }),
  setGradient: (partial) => set((state) => ({ gradient: { ...state.gradient, ...partial } })),
  reset: () => set(initialState)
}));
