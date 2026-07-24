import { useCallback, useMemo, useState } from "react";
import {
  Alert as NativeAlert,
  type AlertButton as NativeAlertButton,
  Platform,
} from "react-native";
import { AlertView as AndroidAlertView } from "./android";
import { AlertView as IOSAlertView } from "./ios";
import type {
  AlertActionRole,
  AlertShowConfig,
  AlertViewProps,
} from "./types";

export type { AlertShowConfig };

const AlertView = Platform.OS === "ios" ? IOSAlertView : AndroidAlertView;

const toNativeAlertButtonStyle = (
  role: AlertActionRole | undefined,
): NativeAlertButton["style"] => {
  if (role === "cancel") {
    return "cancel";
  }
  if (role === "destructive") {
    return "destructive";
  }
  return "default";
};

const showNativeAlert = (config: AlertShowConfig) => {
  const buttons: NativeAlertButton[] | undefined =
    config.buttons.length === 0
      ? undefined
      : config.buttons.map((button) => ({
          text: button.label,
          style: toNativeAlertButtonStyle(button.role),
          onPress: button.onPress,
        }));

  NativeAlert.alert(config.title, config.message, buttons, {
    cancelable: config.dismissOnBackdropPress ?? false,
  });
};

export type UseAlertOptions = Pick<
  AlertViewProps,
  "onSelectionHaptic" | "renderBackdrop"
>;

/**
 * Imperative alert API (same shape as Pepapp's confirmation hook).
 * - iOS: native `Alert.alert`
 * - Android: custom iOS-like `AlertView` (`android.tsx`)
 *
 * Render `{modal}` once in the component tree (Android only; null on iOS).
 *
 * @example
 * ```tsx
 * const alert = useAlert();
 * alert.show({ title, message, buttons });
 * return <>{alert.modal}</>;
 * ```
 */
export const useAlert = (options: UseAlertOptions = {}) => {
  const [config, setConfig] = useState<AlertShowConfig | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const hide = useCallback(() => {
    setIsVisible(false);
  }, []);

  const show = useCallback((next: AlertShowConfig) => {
    if (Platform.OS === "ios") {
      showNativeAlert(next);
      return;
    }

    setConfig(next);
    setIsVisible(true);
  }, []);

  const modal = useMemo(() => {
    if (Platform.OS === "ios" || !config) {
      return null;
    }

    return (
      <AlertView
        isVisible={isVisible}
        title={config.title}
        message={config.message}
        layout={config.layout}
        dismissOnBackdropPress={config.dismissOnBackdropPress}
        onRequestClose={hide}
        onSelectionHaptic={options.onSelectionHaptic}
        renderBackdrop={options.renderBackdrop}
        buttons={config.buttons.map((button) => ({
          ...button,
          onPress: () => {
            hide();
            button.onPress();
          },
        }))}
      />
    );
  }, [
    config,
    hide,
    isVisible,
    options.onSelectionHaptic,
    options.renderBackdrop,
  ]);

  return { show, hide, modal };
};

/** @deprecated Use `useAlert`. Same API: `{ show, hide, modal }`. */
export const useConfirmationModal = useAlert;
/** @deprecated Use `UseAlertOptions`. */
export type UseConfirmationModalOptions = UseAlertOptions;
