import { useColorScheme, View, type StyleProp, type ViewStyle } from "react-native";
import { StyleSheet } from "react-native";
import { useRnUiTheme } from "../theme";

export type DefaultBackdropProps = {
  fallbackOpacity?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Solid dim substitute when expo-blur is not used.
 * Matches the Android / no-blurTarget path of Pepapp's AdaptiveBlurView.
 */
export const DefaultBackdrop = ({
  fallbackOpacity = 0.35,
  style,
}: DefaultBackdropProps) => {
  const theme = useRnUiTheme();
  const colorScheme = useColorScheme();
  const backgroundColor =
    colorScheme === "dark"
      ? `rgba(0, 0, 0, ${fallbackOpacity})`
      : theme.colors.blurFallback.includes("255")
        ? `rgba(255, 255, 255, ${fallbackOpacity})`
        : `rgba(0, 0, 0, ${fallbackOpacity})`;

  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { backgroundColor }, style]}
    />
  );
};
