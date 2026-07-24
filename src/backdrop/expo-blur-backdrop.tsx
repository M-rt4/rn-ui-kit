import { BlurView, type BlurViewProps } from "expo-blur";
import { Platform, StyleSheet, useColorScheme, View } from "react-native";

export type ExpoBlurBackdropProps = BlurViewProps & {
  fallbackOpacity?: number;
};

/**
 * Optional expo-blur backdrop. Import from `@mertgulcann/rn-ui/expo`.
 * Requires `expo-blur` to be installed in the host app.
 */
export const ExpoBlurBackdrop = ({
  style,
  fallbackOpacity = 0.35,
  intensity,
  tint,
  ...props
}: ExpoBlurBackdropProps) => {
  const colorScheme = useColorScheme();
  const resolvedTint =
    tint ??
    (Platform.OS === "ios"
      ? "prominent"
      : colorScheme === "dark"
        ? "systemChromeMaterialDark"
        : "systemChromeMaterial");

  if (Platform.OS !== "ios" && !props.blurTarget) {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor:
              colorScheme === "dark"
                ? `rgba(0, 0, 0, ${fallbackOpacity})`
                : `rgba(255, 255, 255, ${fallbackOpacity})`,
          },
          style,
        ]}
        {...props}
      />
    );
  }

  return (
    <BlurView
      blurMethod="dimezisBlurViewSdk31Plus"
      intensity={intensity ?? 100}
      tint={resolvedTint}
      style={[StyleSheet.absoluteFill, style]}
      {...props}
    />
  );
};
