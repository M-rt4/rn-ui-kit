declare module "expo-blur" {
  import type { ComponentType } from "react";
  import type { ViewProps } from "react-native";

  export type BlurTint =
    | "light"
    | "dark"
    | "default"
    | "prominent"
    | "systemChromeMaterial"
    | "systemChromeMaterialDark"
    | string;

  export type BlurViewProps = ViewProps & {
    intensity?: number;
    tint?: BlurTint;
    blurMethod?: string;
    blurTarget?: unknown;
  };

  export const BlurView: ComponentType<BlurViewProps>;
}
