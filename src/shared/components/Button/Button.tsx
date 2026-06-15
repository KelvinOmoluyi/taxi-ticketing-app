import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/design-system/theme';
import { usePressAnimation } from '@/shared/animations/micro';
import type { ButtonProps } from './Button.types';

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  onPress,
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const { theme } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation();

  const handlePress = () => {
    if (disabled || loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const getContainerStyle = () => {
    const base: any[] = [styles.container, styles[size]];
    if (variant === 'secondary') base.push({ backgroundColor: theme.colors.surfaceElevated });
    if (variant === 'outline') base.push({ borderWidth: 1, borderColor: theme.colors.border });
    if (variant === 'ghost') base.push({ backgroundColor: theme.colors.transparent });
    if (variant === 'primary' && disabled) base.push({ backgroundColor: theme.colors.surfaceElevated });
    if (disabled) base.push({ opacity: 0.5 });
    return base;
  };

  const getTextStyle = () => {
    const base: any[] = [styles.text, { fontFamily: theme.typography.labelLarge.fontFamily }];
    if (size === 'sm') base.push({ fontSize: theme.typography.labelMedium.fontSize });
    if (size === 'md') base.push({ fontSize: theme.typography.labelLarge.fontSize });
    if (size === 'lg') base.push({ fontSize: theme.typography.titleMedium.fontSize });

    if (variant === 'primary' && !disabled) base.push({ color: theme.colors.textInverse });
    else base.push({ color: theme.colors.textPrimary });

    return base;
  };

  const content = (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' && !disabled ? theme.colors.textInverse : theme.colors.textPrimary} />
      ) : (
        <>
          {leftIcon}
          {label && variant !== 'icon-only' && <Text style={getTextStyle()}>{label}</Text>}
          {rightIcon}
        </>
      )}
    </View>
  );

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={handlePress}
        disabled={disabled || loading}
      >
        {variant === 'primary' && !disabled ? (
          <LinearGradient
            colors={theme.gradients.primary.colors}
            start={theme.gradients.primary.start}
            end={theme.gradients.primary.end}
            style={getContainerStyle()}
          >
            {content}
          </LinearGradient>
        ) : (
          <View style={getContainerStyle()}>
            {content}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 9999, // Pill shape
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    fontWeight: '600',
  },
  sm: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  md: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 48,
  },
  lg: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    minHeight: 56,
  },
});
