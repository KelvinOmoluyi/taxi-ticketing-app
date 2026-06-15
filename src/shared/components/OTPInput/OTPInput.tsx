import React, { useRef, useState } from 'react';
import { StyleSheet, TextInput, View, Text, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import type { OTPInputProps } from './OTPInput.types';

export function OTPInput({
  length = 6,
  value = '',
  onChange,
  onComplete,
  error,
  disabled = false,
}: OTPInputProps) {
  const { theme } = useTheme();
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputRef = useRef<TextInput>(null);

  const internalValue = value.slice(0, length);
  const digits = Array.from({ length }, (_, i) => internalValue[i] || '');

  const handleChange = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    onChange?.(numericValue);
    
    if (numericValue.length === length) {
      onComplete?.(numericValue);
      inputRef.current?.blur();
    }
  };

  const handleFocus = () => {
    setFocusedIndex(internalValue.length < length ? internalValue.length : length - 1);
  };

  const handleBlur = () => {
    setFocusedIndex(null);
  };

  const handlePress = () => {
    inputRef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.boxesContainer} onPress={handlePress} disabled={disabled}>
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;
          
          let borderColor = theme.colors.inputBorder;
          if (error) borderColor = theme.colors.error;
          else if (isFocused) borderColor = theme.colors.inputFocusBorder;
          else if (digit) borderColor = theme.colors.inputFocusBorder; // Or keep border filled style

          return (
            <Animated.View
              key={index}
              style={[
                styles.box,
                {
                  backgroundColor: theme.colors.inputBackground,
                  borderColor,
                  borderRadius: theme.radii.lg,
                  opacity: disabled ? 0.5 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.digit,
                  {
                    color: theme.colors.textPrimary,
                    fontFamily: theme.typography.headlineLarge.fontFamily,
                  },
                ]}
              >
                {digit}
              </Text>
            </Animated.View>
          );
        })}
      </Pressable>
      
      <TextInput
        ref={inputRef}
        value={internalValue}
        onChangeText={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        keyboardType="number-pad"
        maxLength={length}
        caretHidden
        style={styles.hiddenInput}
        editable={!disabled}
        testID="otp-hidden-input"
      />

      {error && (
        <Text style={[styles.error, { color: theme.colors.error, fontFamily: theme.typography.caption.fontFamily }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  boxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  box: {
    flex: 1,
    aspectRatio: 0.85,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  digit: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  error: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});
