import { useState } from 'react';
import { StyleSheet, View, Text, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer, Button, TextInput, Divider } from '@/shared/components';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { SocialButton } from '@/features/auth/components/SocialButton';
import { loginSchema, type LoginFormData } from '@/features/auth/utils/validators';
import { authService } from '@/features/auth/services/authService';

export default function LoginScreen() {
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await authService.mockLogin(data.email, data.password);
      router.replace('/(tabs)');
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <View style={styles.container}>
          <AuthHeader 
            title="Welcome back" 
            subtitle="Sign in to continue your journey" 
          />

          <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Email"
                  placeholder="Enter your email"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.email?.message}
                  leftIcon={<Ionicons name="mail-outline" size={20} color={theme.colors.textSecondary} />}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Password"
                  placeholder="Enter your password"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.password?.message}
                  leftIcon={<Ionicons name="lock-closed-outline" size={20} color={theme.colors.textSecondary} />}
                  secureTextEntry
                />
              )}
            />

            <Pressable onPress={() => router.push('/(auth)/forgot-password')} style={styles.forgotPassword}>
              <Text style={{ color: theme.colors.accent, fontFamily: theme.typography.labelMedium.fontFamily }}>
                Forgot password?
              </Text>
            </Pressable>

            <Button
              variant="primary"
              size="lg"
              label="Sign In"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              style={styles.submitBtn}
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(400).springify()} style={styles.footer}>
            <View style={styles.dividerContainer}>
              <Divider direction="horizontal" />
              <Text style={[styles.dividerText, { color: theme.colors.textTertiary, backgroundColor: theme.colors.background }]}>
                or continue with
              </Text>
            </View>

            <SocialButton provider="google" onPress={() => {}} />

            <Pressable onPress={() => router.push('/(auth)/signup')} style={styles.signupLink}>
              <Text style={{ color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }}>
                Don't have an account? <Text style={{ color: theme.colors.accent, fontWeight: '600' }}>Sign Up</Text>
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingTop: 48,
    paddingBottom: 24,
  },
  form: {
    gap: 16,
    marginBottom: 32,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  submitBtn: {
    marginTop: 8,
  },
  footer: {
    gap: 24,
    marginTop: 'auto',
  },
  dividerContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dividerText: {
    position: 'absolute',
    paddingHorizontal: 16,
    fontSize: 14,
  },
  signupLink: {
    alignItems: 'center',
    marginTop: 8,
  },
});
