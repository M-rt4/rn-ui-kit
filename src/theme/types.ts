import type { TextStyle } from "react-native";

export type RnUiSpacing = {
  1: number;
  2: number;
  4: number;
  5: number;
  6: number;
};

export type RnUiRadius = {
  card: number;
};

export type RnUiTypographyStyle = Pick<
  TextStyle,
  "fontSize" | "fontWeight" | "fontFamily" | "lineHeight" | "letterSpacing"
>;

export type RnUiTypography = {
  title: RnUiTypographyStyle;
  message: RnUiTypographyStyle;
  button: RnUiTypographyStyle;
  buttonCancel: RnUiTypographyStyle;
};

export type RnUiColors = {
  /** Card background (iOS alert material). */
  backgroundEmphasis: string;
  /** Primary title text. */
  title: string;
  /** Secondary message text. */
  message: string;
  /** Default / info action label (iOS blue-ish). */
  info: string;
  /** Destructive action label. */
  error: string;
  /** Hairline separators. */
  separator: string;
  /** Pressed button highlight. */
  buttonPressed: string;
  /** Dim layer above blur / behind card. */
  backdropDim: string;
  /** Fallback solid blur substitute (Android / no expo-blur). */
  blurFallback: string;
};

export type RnUiTheme = {
  colors: RnUiColors;
  spacing: RnUiSpacing;
  radius: RnUiRadius;
  typography: RnUiTypography;
};

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
