import { useCallback, useMemo, useState } from "react";
import { Alert, type AlertButton, Platform } from "react-native";
import { ConfirmationModal } from "./confirmation-modal";
import type {
  ConfirmationModalButtonRole,
  ConfirmationModalProps,
  ConfirmationModalShowConfig,
} from "./types";

export type { ConfirmationModalShowConfig };

const toAlertButtonStyle = (
  role: ConfirmationModalButtonRole | undefined,
): AlertButton["style"] => {
  if (role === "cancel") {
    return "cancel";
  }
  if (role === "destructive") {
    return "destructive";
  }
  return "default";
};

const showNativeAlert = (config: ConfirmationModalShowConfig) => {
  const buttons: AlertButton[] | undefined =
    config.buttons.length === 0
      ? undefined
      : config.buttons.map((button) => ({
          text: button.label,
          style: toAlertButtonStyle(button.role),
          onPress: button.onPress,
        }));

  Alert.alert(config.title, config.message, buttons, {
    cancelable: config.dismissOnBackdropPress ?? false,
  });
};

export type UseConfirmationModalOptions = Pick<
  ConfirmationModalProps,
  "onSelectionHaptic" | "renderBackdrop"
>;

/**
 * Imperative confirmation API.
 * - iOS: native `Alert.alert`
 * - Android: custom `ConfirmationModal` (iOS-like UI)
 *
 * Render `{modal}` once in the component tree (Android only; null on iOS).
 */
export const useConfirmationModal = (
  options: UseConfirmationModalOptions = {},
) => {
  const [config, setConfig] = useState<ConfirmationModalShowConfig | null>(
    null,
  );
  const [isVisible, setIsVisible] = useState(false);

  const hide = useCallback(() => {
    setIsVisible(false);
  }, []);

  const show = useCallback((next: ConfirmationModalShowConfig) => {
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
      <ConfirmationModal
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
