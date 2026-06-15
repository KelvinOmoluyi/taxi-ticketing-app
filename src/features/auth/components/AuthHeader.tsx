import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
}

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.delay(100).springify()} style={[styles.iconContainer, { backgroundColor: theme.colors.accentMuted }]}>
        <Ionicons name="bus" size={32} color={theme.colors.accent} />
      </Animated.View>
      
      <Animated.Text entering={FadeInUp.delay(200).springify()} style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineLarge.fontFamily }]}>
        {title}
      </Animated.Text>
      
      {subtitle && (
        <Animated.Text entering={FadeInUp.delay(300).springify()} style={[styles.subtitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
          {subtitle}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
});
