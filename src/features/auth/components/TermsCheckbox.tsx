import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import * as Haptics from 'expo-haptics';

interface TermsCheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

export function TermsCheckbox({ checked, onToggle }: TermsCheckboxProps) {
  const { theme } = useTheme();

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle();
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withSpring(checked ? theme.colors.accent : 'transparent'),
      borderColor: withSpring(checked ? theme.colors.accent : theme.colors.border),
    };
  }, [checked]);

  return (
    <Pressable style={styles.container} onPress={handleToggle}>
      <Animated.View style={[styles.checkbox, animatedStyle]}>
        {checked && <Ionicons name="checkmark" size={16} color={theme.colors.textInverse} />}
      </Animated.View>
      <Text style={[styles.text, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
        I agree to the <Text style={{ color: theme.colors.accent }}>Terms & Conditions</Text> and <Text style={{ color: theme.colors.accent }}>Privacy Policy</Text>
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    flex: 1,
    lineHeight: 20,
  },
});
