import { Redirect } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useOnboardingStatus } from '@/features/onboarding/hooks/useOnboardingStatus';
import { useTheme } from '@/design-system/theme';

export default function Index() {
  const { hasOnboarded, isLoading } = useOnboardingStatus();
  const { theme } = useTheme();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (!hasOnboarded) {
    return <Redirect href="/onboarding" />;
  }

  // If onboarded, redirect to login for now until tabs are ready and global auth state is implemented
  return <Redirect href="/(auth)/login" />;
}
