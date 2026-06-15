import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components';

interface SocialButtonProps {
  provider: 'google' | 'apple';
  onPress: () => void;
}

export function SocialButton({ provider, onPress }: SocialButtonProps) {
  const { theme } = useTheme();
  const isGoogle = provider === 'google';
  
  return (
    <Button
      variant="outline"
      size="lg"
      label={`Continue with ${isGoogle ? 'Google' : 'Apple'}`}
      onPress={onPress}
      leftIcon={<Ionicons name={isGoogle ? 'logo-google' : 'logo-apple'} size={24} color={theme.colors.textPrimary} />}
      style={styles.button}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
  },
});
