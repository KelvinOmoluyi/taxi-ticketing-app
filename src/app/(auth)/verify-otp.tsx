import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer, Button, OTPInput } from '@/shared/components';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { authService } from '@/features/auth/services/authService';

export default function VerifyOtpScreen() {
  const { theme } = useTheme();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [countdown, setCountdown] = useState(60);

  // Mask phone: +1234567890 -> ******7890
  const maskedPhone = phone ? phone.replace(/.(?=.{4})/g, '*') : 'your number';

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleComplete = async (code: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      await authService.mockVerifyOTP(phone || '', code);
      router.replace('/(tabs)');
    } catch (e: any) {
      setError(e.message || 'Invalid OTP. Try again.');
      setOtp('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setCountdown(60);
    await authService.mockSendOTP(phone || '');
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <AuthHeader 
          title="Verify your number" 
          subtitle={`We've sent a 6-digit code to\n${maskedPhone}`} 
        />

        <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.form}>
          <OTPInput
            length={6}
            value={otp}
            onChange={setOtp}
            onComplete={handleComplete}
            error={error}
            disabled={isLoading}
          />

          <View style={styles.resendContainer}>
            <Text style={{ color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }}>
              Didn't receive the code?{' '}
            </Text>
            <Pressable onPress={handleResend} disabled={countdown > 0}>
              <Text 
                style={{ 
                  color: countdown > 0 ? theme.colors.textTertiary : theme.colors.accent, 
                  fontWeight: '600' 
                }}
              >
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
              </Text>
            </Pressable>
          </View>

          <Button
            variant="primary"
            size="lg"
            label="Verify"
            onPress={() => handleComplete(otp)}
            loading={isLoading}
            disabled={otp.length !== 6}
            style={styles.submitBtn}
          />
        </Animated.View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 48,
  },
  form: {
    gap: 32,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtn: {
    marginTop: 16,
  },
});
