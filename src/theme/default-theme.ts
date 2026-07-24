import type { RnUiTheme } from "./types";

/** iOS-alert inspired defaults (light). */
export const defaultLightTheme: RnUiTheme = {
  colors: {
    backgroundEmphasis: "rgba(242, 242, 247, 0.92)",
    title: "#000000",
    message: "rgba(60, 60, 67, 0.85)",
    info: "#007AFF",
    error: "#FF3B30",
    separator: "rgba(60, 60, 67, 0.29)",
    buttonPressed: "rgba(120, 120, 128, 0.16)",
    backdropDim: "rgba(0, 0, 0, 0.28)",
    blurFallback: "rgba(0, 0, 0, 0.35)",
  },
  spacing: {
    1: 4,
    2: 8,
    4: 16,
    5: 20,
    6: 32,
  },
  radius: {
    card: 14,
  },
  typography: {
    title: {
      fontSize: 17,
      fontWeight: "600",
      lineHeight: 22,
    },
    message: {
      fontSize: 13,
      fontWeight: "400",
      lineHeight: 18,
    },
    button: {
      fontSize: 17,
      fontWeight: "500",
      lineHeight: 22,
    },
    buttonCancel: {
      fontSize: 17,
      fontWeight: "600",
      lineHeight: 22,
    },
  },
};

/** iOS-alert inspired defaults (dark). */
export const defaultDarkTheme: RnUiTheme = {
  colors: {
    backgroundEmphasis: "rgba(44, 44, 46, 0.92)",
    title: "#FFFFFF",
    message: "rgba(235, 235, 245, 0.7)",
    info: "#0A84FF",
    error: "#FF453A",
    separator: "rgba(84, 84, 88, 0.65)",
    buttonPressed: "rgba(120, 120, 128, 0.24)",
    backdropDim: "rgba(0, 0, 0, 0.28)",
    blurFallback: "rgba(0, 0, 0, 0.45)",
  },
  spacing: defaultLightTheme.spacing,
  radius: defaultLightTheme.radius,
  typography: defaultLightTheme.typography,
};
