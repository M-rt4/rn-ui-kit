import {
  createContext,
  createElement,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";
import { defaultDarkTheme, defaultLightTheme } from "./default-theme";
import type { DeepPartial, RnUiTheme } from "./types";

export type RnUiProviderProps = {
  children: ReactNode;
  /** Full theme override. When omitted, light/dark defaults follow system scheme. */
  theme?: RnUiTheme;
  /** Shallow-merged onto the active default theme. Ignored when `theme` is set. */
  themeOverride?: DeepPartial<RnUiTheme>;
  /**
   * Fired on button press / dismiss selection. Wire to expo-haptics or your
   * app's accessible haptics helper.
   */
  onSelectionHaptic?: () => void;
  /** Custom backdrop behind the dim overlay (e.g. expo-blur). */
  renderBackdrop?: (options: {
    intensity: number;
    fallbackOpacity: number;
  }) => ReactNode;
};

type RnUiContextValue = {
  theme: RnUiTheme;
  onSelectionHaptic?: () => void;
  renderBackdrop?: RnUiProviderProps["renderBackdrop"];
};

const RnUiContext = createContext<RnUiContextValue | null>(null);

const mergeTheme = (
  base: RnUiTheme,
  override?: DeepPartial<RnUiTheme>,
): RnUiTheme => {
  if (!override) {
    return base;
  }
  return {
    colors: { ...base.colors, ...override.colors },
    spacing: { ...base.spacing, ...override.spacing },
    radius: { ...base.radius, ...override.radius },
    typography: {
      title: { ...base.typography.title, ...override.typography?.title },
      message: { ...base.typography.message, ...override.typography?.message },
      button: { ...base.typography.button, ...override.typography?.button },
      buttonCancel: {
        ...base.typography.buttonCancel,
        ...override.typography?.buttonCancel,
      },
    },
  };
};

export const RnUiProvider = ({
  children,
  theme: themeProp,
  themeOverride,
  onSelectionHaptic,
  renderBackdrop,
}: RnUiProviderProps) => {
  const colorScheme = useColorScheme();
  const theme = useMemo(() => {
    if (themeProp) {
      return themeProp;
    }
    const base =
      colorScheme === "dark" ? defaultDarkTheme : defaultLightTheme;
    return mergeTheme(base, themeOverride);
  }, [themeProp, themeOverride, colorScheme]);

  const value = useMemo(
    () => ({ theme, onSelectionHaptic, renderBackdrop }),
    [theme, onSelectionHaptic, renderBackdrop],
  );

  return createElement(RnUiContext.Provider, { value }, children);
};

export const useRnUi = (): RnUiContextValue => {
  const ctx = useContext(RnUiContext);
  const colorScheme = useColorScheme();
  if (!ctx) {
    return {
      theme: colorScheme === "dark" ? defaultDarkTheme : defaultLightTheme,
    };
  }
  return ctx;
};

export const useRnUiTheme = (): RnUiTheme => useRnUi().theme;
