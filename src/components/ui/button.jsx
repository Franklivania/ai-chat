import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { colors } from "@/constants/colors";
import * as Haptics from "expo-haptics";

const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  fullWidth: {
    width: "100%",
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.8,
  },
});

const variantStyles = {
  default: {
    backgroundColor: colors.black,
  },
  secondary: {
    backgroundColor: colors.peach.primary,
  },
  ghost: {
    backgroundColor: "transparent",
  },
  dark: {
    backgroundColor: colors.peach.dark,
  },
  outline: {
    borderWidth: 1,
    backgroundColor: "transparent",
    borderColor: colors.black,
  },
};

const sizeStyles = {
  default: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sm: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  lg: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  icon: {
    padding: 8,
  },
};

const textVariantStyles = {
  default: {
    color: colors.white,
  },
  secondary: {
    color: colors.black,
  },
  outline: {
    color: colors.black,
  },
  ghost: {
    color: colors.black,
  },
  destructive: {
    color: colors.white,
  },
  accent: {
    color: colors.black,
  },
};

export function Button({
  children,
  onPress,
  style,
  textStyle,
  variant = "default",
  size = "default",
  fullWidth = false,
  disabled = false,
  haptic = false,
  hapticType = "medium",
  ...props
}) {
  // Resolve styles
  const buttonCombinedStyles = [
    buttonStyles.base,
    variantStyles[variant] || variantStyles.default,
    sizeStyles[size] || sizeStyles.default,
    fullWidth && buttonStyles.fullWidth,
    disabled && buttonStyles.disabled,
    style,
  ];

  const textCombinedStyles = [
    textVariantStyles[variant] || textVariantStyles.default,
    textStyle,
  ];

  // Handle haptic feedback
  const handlePress = (event) => {
    if (haptic && !disabled) {
      if (hapticType === "light") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      else if (hapticType === "heavy") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    if (onPress && !disabled) {
      onPress(event);
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        ...buttonCombinedStyles,
        pressed && !disabled && buttonStyles.pressed,
      ]}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      {...props}
      hitSlop={18}
    >
      {typeof children === "string" ? (
        <Text style={textCombinedStyles}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}