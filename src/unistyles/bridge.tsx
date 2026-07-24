import { createElement, type ReactNode } from "react";
import { defaultLightTheme } from "../theme/default-theme";
import { RnUiProvider, type RnUiProviderProps, type RnUiTheme } from "../theme";

export type UnistylesLikeTheme = {
  fixedColors?: {
    backgroundEmphasis?: string;
    background?: string;
  };
  colors?: {
    error?: Record<number, string> | string;
    info?: Record<number, string> | string;
    neutral?: Record<number, string> | string;
    neutralAlpha?: Record<number, string> | string;
  };
  spacing?: Partial<RnUiTheme["spacing"]> & Record<number, number>;
  radius?: Record<number, number>;
  typography?: {
    size?: Record<number, number>;
    weight?: Record<string, string>;
  };
};

const pickScale = (
  scale: Record<number, string> | string | undefined,
  index: number,
  fallback: string,
): string => {
  if (!scale) {
    return fallback;
  }
  if (typeof scale === "string") {
    return scale;
  }
  return scale[index] ?? fallback;
};

/**
 * Maps a Unistyles / Pepapp-like theme object into `@mertgulcann/rn-ui` theme tokens.
 */
export const mapUnistylesThemeToRnUi = (
  source: UnistylesLikeTheme,
  base: RnUiTheme,
): RnUiTheme => {
  const spacing = {
    ...base.spacing,
    ...(source.spacing
      ? {
          1: source.spacing[1] ?? base.spacing[1],
          2: source.spacing[2] ?? base.spacing[2],
          4: source.spacing[4] ?? base.spacing[4],
          5: source.spacing[5] ?? base.spacing[5],
          6: source.spacing[6] ?? base.spacing[6],
        }
      : null),
  };

  const radiusCard =
    source.radius?.[7] ?? source.radius?.[6] ?? base.radius.card;

  const titleSize = source.typography?.size?.[5];
  const messageSize = source.typography?.size?.[3];
  const buttonSize = source.typography?.size?.[4];

  return {
    colors: {
      ...base.colors,
      backgroundEmphasis:
        source.fixedColors?.backgroundEmphasis ??
        source.fixedColors?.background ??
        base.colors.backgroundEmphasis,
      title: pickScale(source.colors?.neutral, 12, base.colors.title),
      message: pickScale(source.colors?.neutral, 11, base.colors.message),
      info: pickScale(source.colors?.info, 9, base.colors.info),
      error: pickScale(source.colors?.error, 9, base.colors.error),
      separator: pickScale(
        source.colors?.neutralAlpha,
        6,
        base.colors.separator,
      ),
      buttonPressed: pickScale(
        source.colors?.neutralAlpha,
        3,
        base.colors.buttonPressed,
      ),
    },
    spacing,
    radius: { card: radiusCard },
    typography: {
      title: {
        ...base.typography.title,
        ...(titleSize != null ? { fontSize: titleSize } : null),
        ...(source.typography?.weight?.semibold
          ? { fontFamily: source.typography.weight.semibold, fontWeight: "600" }
          : null),
      },
      message: {
        ...base.typography.message,
        ...(messageSize != null ? { fontSize: messageSize } : null),
        ...(source.typography?.weight?.regular
          ? { fontFamily: source.typography.weight.regular, fontWeight: "400" }
          : null),
      },
      button: {
        ...base.typography.button,
        ...(buttonSize != null ? { fontSize: buttonSize } : null),
        ...(source.typography?.weight?.medium
          ? { fontFamily: source.typography.weight.medium, fontWeight: "500" }
          : null),
      },
      buttonCancel: {
        ...base.typography.buttonCancel,
        ...(buttonSize != null ? { fontSize: buttonSize } : null),
        ...(source.typography?.weight?.semibold
          ? { fontFamily: source.typography.weight.semibold, fontWeight: "600" }
          : null),
      },
    },
  };
};

export type UnistylesThemeBridgeProps = Omit<RnUiProviderProps, "theme"> & {
  children: ReactNode;
  /** Result of `useUnistyles().theme` (or compatible object). */
  unistylesTheme: UnistylesLikeTheme;
  /** Defaults to light kit theme before mapping. */
  baseTheme?: RnUiTheme;
};

/**
 * Bridges a host Unistyles theme into `RnUiProvider`.
 * Does not import `react-native-unistyles` — pass `theme` from the host app.
 *
 * @example
 * ```tsx
 * const { theme } = useUnistyles();
 * <UnistylesThemeBridge unistylesTheme={theme} onSelectionHaptic={...}>
 *   {children}
 * </UnistylesThemeBridge>
 * ```
 */
export const UnistylesThemeBridge = ({
  children,
  unistylesTheme,
  baseTheme,
  ...providerProps
}: UnistylesThemeBridgeProps) => {
  const theme = mapUnistylesThemeToRnUi(
    unistylesTheme,
    baseTheme ?? defaultLightTheme,
  );
  return createElement(
    RnUiProvider,
    { ...providerProps, theme, children },
  );
};
