import { useState } from 'react';
import { StyleSheet, Text, TextInput as RNTextInput, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import type { TextInputProps } from './TextInput.types';

export function TextInput({
  label,
  errorMessage,
  leftIcon,
  rightIcon,
  disabled,
  secureTextEntry,
  style,
  onFocus,
  onBlur,
  ...rest
}: TextInputProps) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const borderColor = errorMessage
    ? theme.colors.error
    : isFocused
    ? theme.colors.inputFocusBorder
    : theme.colors.inputBorder;

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.inputBackground,
            borderColor,
            opacity: disabled ? 0.5 : 1,
            borderRadius: theme.radii.lg,
          },
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <RNTextInput
          style={[
            styles.input,
            {
              color: theme.colors.textPrimary,
              fontFamily: theme.typography.bodyLarge.fontFamily,
              fontSize: theme.typography.bodyLarge.fontSize,
            },
            style,
          ]}
          placeholderTextColor={theme.colors.textTertiary}
          editable={!disabled}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
        {secureTextEntry ? (
          <Pressable onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.rightIcon}>
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ) : (
          rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>
        )}
      </View>
      {errorMessage && (
        <Text style={[styles.error, { color: theme.colors.error, fontFamily: theme.typography.caption.fontFamily }]}>
          {errorMessage}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    paddingLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
  },
  leftIcon: {
    marginRight: 12,
  },
  rightIcon: {
    marginLeft: 12,
  },
  error: {
    fontSize: 12,
    paddingLeft: 4,
  },
});
