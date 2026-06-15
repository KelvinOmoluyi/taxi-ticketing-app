import { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer, Button, TextInput } from '@/shared/components';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { authService } from '@/features/auth/services/authService';

export default function ForgotPasswordScreen() {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!email || !email.includes('@')) return; // Basic validation
    setIsLoading(true);
    try {
      await authService.mockForgotPassword(email);
      setIsSuccess(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <ScreenContainer>
        <View style={styles.successContainer}>
          <Animated.View entering={ZoomIn.springify()} style={[styles.successIcon, { backgroundColor: theme.colors.surfaceElevated }]}>
            <Ionicons name="mail-open" size={48} color={theme.colors.accent} />
          </Animated.View>
          
          <Animated.Text entering={FadeInUp.delay(100).springify()} style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineLarge.fontFamily }]}>
            Check your email
          </Animated.Text>
          
          <Animated.Text entering={FadeInUp.delay(200).springify()} style={[styles.subtitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            We've sent password reset instructions to {email}
          </Animated.Text>

          <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.fullWidth}>
            <Button
              variant="primary"
              size="lg"
              label="Back to Sign In"
              onPress={() => router.back()}
              style={styles.backBtn}
            />
          </Animated.View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <AuthHeader 
          title="Reset Password" 
          subtitle="Enter your email and we'll send a reset link" 
        />

        <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.form}>
          <TextInput
            label="Email"
            placeholder="Enter your registered email"
            value={email}
            onChangeText={setEmail}
            leftIcon={<Ionicons name="mail-outline" size={20} color={theme.colors.textSecondary} />}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Button
            variant="primary"
            size="lg"
            label="Send Reset Link"
            onPress={handleSubmit}
            loading={isLoading}
            disabled={!email}
            style={styles.submitBtn}
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.footer}>
          <Pressable onPress={() => router.back()} style={styles.backLink}>
            <Ionicons name="arrow-back" size={16} color={theme.colors.textSecondary} style={{ marginRight: 4 }} />
            <Text style={{ color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }}>
              Back to Sign In
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 48,
    paddingBottom: 24,
  },
  form: {
    gap: 24,
  },
  submitBtn: {
    marginTop: 8,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  successIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
  },
  fullWidth: {
    width: '100%',
  },
  backBtn: {
    width: '100%',
  },
});
