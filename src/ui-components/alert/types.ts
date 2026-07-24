export type AlertActionRole = "default" | "cancel" | "destructive";

export type AlertAction = {
  label: string;
  onPress: () => void;
  role?: AlertActionRole;
  disabled?: boolean;
  loading?: boolean;
};

export type AlertViewProps = {
  isVisible: boolean;
  title: string;
  message?: string;
  buttons: AlertAction[];
  /**
   * Button placement preference (native iOS alert convention):
   * - "vertical": always stacked.
   * - "horizontal" / undefined: horizontal only when there are exactly two
   *   buttons AND both labels fit on a single line in their half-width slot;
   *   otherwise it falls back to vertical. Labels are never truncated.
   */
  layout?: "horizontal" | "vertical";
  /**
   * When true, tapping the backdrop (and Android hardware back) dismisses the
   * alert. Defaults to false: the user can only interact through the buttons,
   * so tapping outside does nothing.
   */
  dismissOnBackdropPress?: boolean;
  /**
   * Fired when a dismissal is requested via backdrop tap / Android back. Only
   * invoked when `dismissOnBackdropPress` is true. Falls back to the cancel
   * button when omitted.
   */
  onRequestClose?: () => void;
  /** Overrides `RnUiProvider` haptic callback for this instance. */
  onSelectionHaptic?: () => void;
  /** Overrides `RnUiProvider` backdrop renderer for this instance. */
  renderBackdrop?: (options: {
    intensity: number;
    fallbackOpacity: number;
  }) => React.ReactNode;
};

export type AlertShowConfig = {
  title: string;
  message?: string;
  buttons: AlertAction[];
  layout?: AlertViewProps["layout"];
  dismissOnBackdropPress?: boolean;
};

/** @deprecated Use `AlertActionRole`. */
export type ConfirmationModalButtonRole = AlertActionRole;
/** @deprecated Use `AlertAction`. */
export type ConfirmationModalButton = AlertAction;
/** @deprecated Use `AlertViewProps`. */
export type ConfirmationModalProps = AlertViewProps;
/** @deprecated Use `AlertShowConfig`. */
export type ConfirmationModalShowConfig = AlertShowConfig;
