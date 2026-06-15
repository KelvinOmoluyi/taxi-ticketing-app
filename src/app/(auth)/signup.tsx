import { useState } from 'react';
import { StyleSheet, View, Text, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer, Button, TextInput } from '@/shared/components';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { TermsCheckbox } from '@/features/auth/components/TermsCheckbox';
import { signupSchema, type SignupFormData } from '@/features/auth/utils/validators';
import { authService } from '@/features/auth/services/authService';

export default function SignupScreen() {
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: '', email: '', phone: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: SignupFormData) => {
    if (!termsAccepted) return;
    setIsLoading(true);
    try {
      await authService.mockSignup(data);
      router.push({ pathname: '/(auth)/verify-otp', params: { phone: data.phone } });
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
            title="Create Account" 
            subtitle="Join thousands of happy travelers" 
          />

          <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.form}>
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Full Name"
                  placeholder="John Doe"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.fullName?.message}
                  leftIcon={<Ionicons name="person-outline" size={20} color={theme.colors.textSecondary} />}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Email"
                  placeholder="john@example.com"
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
              name="phone"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Phone Number"
                  placeholder="+1 234 567 8900"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.phone?.message}
                  leftIcon={<Ionicons name="call-outline" size={20} color={theme.colors.textSecondary} />}
                  keyboardType="phone-pad"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Password"
                  placeholder="Create a strong password"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.password?.message}
                  leftIcon={<Ionicons name="lock-closed-outline" size={20} color={theme.colors.textSecondary} />}
                  secureTextEntry
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  label="Confirm Password"
                  placeholder="Repeat your password"
                  value={value}
                  onChangeText={onChange}
                  errorMessage={errors.confirmPassword?.message}
                  leftIcon={<Ionicons name="shield-checkmark-outline" size={20} color={theme.colors.textSecondary} />}
                  secureTextEntry
                />
              )}
            />

            <View style={styles.terms}>
              <TermsCheckbox checked={termsAccepted} onToggle={() => setTermsAccepted(!termsAccepted)} />
            </View>

            <Button
              variant="primary"
              size="lg"
              label="Create Account"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              disabled={!termsAccepted}
              style={styles.submitBtn}
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.footer}>
            <Pressable onPress={() => router.back()} style={styles.loginLink}>
              <Text style={{ color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }}>
                Already have an account? <Text style={{ color: theme.colors.accent, fontWeight: '600' }}>Sign In</Text>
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
  terms: {
    marginTop: 8,
    marginBottom: 16,
  },
  submitBtn: {
    marginTop: 8,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  loginLink: {
    padding: 8,
  },
});
