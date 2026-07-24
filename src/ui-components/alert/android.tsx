import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  type LayoutChangeEvent,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { DefaultBackdrop } from "../../backdrop/default-backdrop";
import { useRnUi } from "../../theme";
import type { AlertActionRole, AlertViewProps } from "./types";

const CARD_MAX_WIDTH = 270;
const CENTER_PADDING = 32;
const BUTTON_H_PADDING = 16;
const BACKDROP_INTENSITY = 25;
const BACKDROP_FALLBACK_OPACITY = 0.35;

const getButtonTypographyKey = (
  role: AlertActionRole,
): "button" | "buttonCancel" =>
  role === "cancel" ? "buttonCancel" : "button";

/**
 * Android: iOS-like alert UI (custom modal).
 * Edit this file when changing Android alert visuals/behavior.
 */
export const AlertView = ({
  isVisible,
  title,
  message,
  buttons,
  layout,
  dismissOnBackdropPress = false,
  onRequestClose,
  onSelectionHaptic: onSelectionHapticProp,
  renderBackdrop: renderBackdropProp,
}: AlertViewProps) => {
  const {
    theme,
    onSelectionHaptic: onSelectionHapticCtx,
    renderBackdrop: renderBackdropCtx,
  } = useRnUi();
  const onSelectionHaptic = onSelectionHapticProp ?? onSelectionHapticCtx;
  const renderBackdrop = renderBackdropProp ?? renderBackdropCtx;

  const { width: windowWidth } = useWindowDimensions();
  const [isRendered, setIsRendered] = useState(isVisible);
  const [labelWidths, setLabelWidths] = useState<Record<string, number>>({});
  const isVisibleRef = useRef(isVisible);

  useEffect(() => {
    if (isVisible) {
      setIsRendered(true);
    }
  }, [isVisible]);

  const scale = useSharedValue(0.94);
  const opacity = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);
  const isVisibleSV = useSharedValue(isVisible);

  useEffect(() => {
    isVisibleRef.current = isVisible;
    isVisibleSV.set(isVisible);
  }, [isVisible, isVisibleSV]);

  useAnimatedReaction(
    () => isVisibleSV.value,
    (visible, prevVisible) => {
      if (prevVisible == null || visible || !prevVisible) {
        return;
      }
      scale.set(withTiming(0.94, { duration: 150 }));
      opacity.set(withTiming(0, { duration: 150 }));
      backdropOpacity.set(
        withTiming(0, { duration: 180 }, (finished) => {
          if (finished) {
            scheduleOnRN(setIsRendered, false);
          }
        }),
      );
    },
  );

  const handleModalShow = useCallback(() => {
    if (!isVisibleRef.current) {
      return;
    }
    scale.set(0.94);
    opacity.set(0);
    backdropOpacity.set(0);
    scale.set(
      withSpring(1, {
        damping: 20,
        stiffness: 160,
        mass: 0.65,
        overshootClamping: true,
      }),
    );
    opacity.set(withTiming(1, { duration: 200 }));
    backdropOpacity.set(withTiming(1, { duration: 220 }));
  }, [scale, opacity, backdropOpacity]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const fireHaptic = useCallback(() => {
    onSelectionHaptic?.();
  }, [onSelectionHaptic]);

  const handleDismissRequest = () => {
    if (!dismissOnBackdropPress) {
      return;
    }
    const cancelButton =
      buttons.find((button) => button.role === "cancel") ?? undefined;
    fireHaptic();
    if (onRequestClose) {
      onRequestClose();
    } else if (cancelButton) {
      cancelButton.onPress();
    }
  };

  const cardWidth = Math.min(CARD_MAX_WIDTH, windowWidth - CENTER_PADDING * 2);
  const horizontalSlotWidth =
    (cardWidth - StyleSheet.hairlineWidth) / 2 - BUTTON_H_PADDING * 2;

  const isHorizontalCandidate = buttons.length === 2 && layout !== "vertical";

  const handleMeasureLabel = (label: string) => (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    setLabelWidths((prev) =>
      prev[label] === width ? prev : { ...prev, [label]: width },
    );
  };

  const isMeasured =
    !isHorizontalCandidate ||
    buttons.every((button) => labelWidths[button.label] !== undefined);

  const fitsHorizontally = buttons.every(
    (button) => (labelWidths[button.label] ?? Infinity) <= horizontalSlotWidth,
  );

  const resolvedLayout: "horizontal" | "vertical" = !isHorizontalCandidate
    ? "vertical"
    : !isMeasured
      ? "horizontal"
      : fitsHorizontally
        ? "horizontal"
        : "vertical";

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
        },
        backdropOverlay: {
          flex: 1,
          backgroundColor: theme.colors.backdropDim,
        },
        centerWrapper: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: theme.spacing[6],
        },
        card: {
          width: "100%",
          maxWidth: CARD_MAX_WIDTH,
          borderRadius: theme.radius.card,
          borderCurve: "continuous",
          overflow: "hidden",
          backgroundColor: theme.colors.backgroundEmphasis,
        },
        header: {
          paddingHorizontal: theme.spacing[5],
          paddingTop: theme.spacing[5],
          paddingBottom: theme.spacing[4],
          gap: theme.spacing[2],
        },
        title: {
          ...theme.typography.title,
          color: theme.colors.title,
          textAlign: "center",
        },
        message: {
          ...theme.typography.message,
          color: theme.colors.message,
          textAlign: "center",
          marginTop: theme.spacing[1],
        },
        measureRow: {
          position: "absolute",
          top: 0,
          left: 0,
          flexDirection: "row",
          opacity: 0,
        },
        actions: {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.separator,
        },
        actionsMeasuring: {
          opacity: 0,
        },
        actionsHorizontal: {
          flexDirection: "row",
          alignItems: "stretch",
        },
        actionsVertical: {
          flexDirection: "column",
        },
        button: {
          minHeight: 52,
          paddingHorizontal: theme.spacing[4],
          alignItems: "center",
          justifyContent: "center",
        },
        buttonFill: {
          flex: 1,
        },
        buttonPressed: {
          backgroundColor: theme.colors.buttonPressed,
        },
        buttonDisabled: {
          opacity: 0.4,
        },
        separatorHorizontal: {
          height: StyleSheet.hairlineWidth,
          backgroundColor: theme.colors.separator,
        },
        separatorVertical: {
          width: StyleSheet.hairlineWidth,
          backgroundColor: theme.colors.separator,
        },
      }),
    [theme],
  );

  if (!isRendered) {
    return null;
  }

  return (
    <Modal
      visible={isRendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onShow={handleModalShow}
      onRequestClose={handleDismissRequest}
    >
      <View style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
          {renderBackdrop ? (
            renderBackdrop({
              intensity: BACKDROP_INTENSITY,
              fallbackOpacity: BACKDROP_FALLBACK_OPACITY,
            })
          ) : (
            <DefaultBackdrop fallbackOpacity={BACKDROP_FALLBACK_OPACITY} />
          )}
          <Pressable
            style={styles.backdropOverlay}
            onPress={dismissOnBackdropPress ? handleDismissRequest : undefined}
          />
        </Animated.View>

        <View style={styles.centerWrapper} pointerEvents="box-none">
          <Animated.View style={[styles.card, cardStyle]}>
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              {message ? <Text style={styles.message}>{message}</Text> : null}
            </View>

            {isHorizontalCandidate ? (
              <View
                style={styles.measureRow}
                pointerEvents="none"
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {buttons.map((button, index) => {
                  const role = button.role ?? "default";
                  return (
                    <Text
                      key={`measure-${button.label}-${index}`}
                      style={theme.typography[getButtonTypographyKey(role)]}
                      onLayout={handleMeasureLabel(button.label)}
                    >
                      {button.label}
                    </Text>
                  );
                })}
              </View>
            ) : null}

            {buttons.length > 0 ? (
              <View
                style={[
                  styles.actions,
                  resolvedLayout === "horizontal"
                    ? styles.actionsHorizontal
                    : styles.actionsVertical,
                  isMeasured ? null : styles.actionsMeasuring,
                ]}
              >
                {buttons.map((button, index) => {
                  const role = button.role ?? "default";
                  const isDisabled = button.disabled || button.loading;
                  const labelColor =
                    role === "destructive"
                      ? theme.colors.error
                      : theme.colors.info;

                  return (
                    <Fragment key={`${button.label}-${index}`}>
                      {index > 0 ? (
                        <View
                          style={
                            resolvedLayout === "horizontal"
                              ? styles.separatorVertical
                              : styles.separatorHorizontal
                          }
                        />
                      ) : null}
                      <Pressable
                        style={({ pressed }) => [
                          styles.button,
                          resolvedLayout === "horizontal" && styles.buttonFill,
                          pressed && !isDisabled ? styles.buttonPressed : null,
                          isDisabled ? styles.buttonDisabled : null,
                        ]}
                        disabled={isDisabled}
                        onPress={() => {
                          fireHaptic();
                          button.onPress();
                        }}
                      >
                        {button.loading ? (
                          <ActivityIndicator
                            size="small"
                            color={labelColor}
                          />
                        ) : (
                          <Text
                            style={[
                              theme.typography[getButtonTypographyKey(role)],
                              { color: labelColor, textAlign: "center" },
                            ]}
                          >
                            {button.label}
                          </Text>
                        )}
                      </Pressable>
                    </Fragment>
                  );
                })}
              </View>
            ) : null}
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
};
