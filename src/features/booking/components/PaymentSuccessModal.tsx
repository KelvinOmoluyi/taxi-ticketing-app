import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn, SlideInDown, ZoomIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components/Button';
import { useAppDispatch } from '@/shared/stores/hooks';
import { clearBooking } from '../stores/bookingSlice';

interface PaymentSuccessModalProps {
  visible: boolean;
  onClose: () => void;
}

export function PaymentSuccessModal({ visible, onClose }: PaymentSuccessModalProps) {
  const { theme, mode } = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleDone = () => {
    onClose();
    dispatch(clearBooking());
    router.replace('/(tabs)');
  };

  const handleViewTicket = () => {
    onClose();
    dispatch(clearBooking());
    // In a real app we'd get the newly created booking ID from the API response
    // For now, we route to the first mock trip 'trip-1'
    router.replace('/(booking)/ticket/trip-1');
  };

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} zIndex={9999} elevation={9999}>
      <View style={styles.container}>
        <BlurView 
          intensity={60} 
          tint={mode} 
          experimentalBlurMethod="dimezisBlurView"
          style={StyleSheet.absoluteFill} 
        />
        
        <Animated.View 
          entering={SlideInDown.duration(300)} 
          style={[
            styles.content,
            { backgroundColor: theme.colors.surfaceElevated, borderRadius: theme.radii['2xl'] }
          ]}
        >
          <Animated.View entering={ZoomIn.delay(300).springify()} style={styles.iconContainer}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.success + '20' }]}>
              <Ionicons name="checkmark-circle" size={80} color={theme.colors.success} />
            </View>
          </Animated.View>

          <Text style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineSmall.fontFamily }]}>
            Payment Successful!
          </Text>
          <Text style={[styles.message, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            Your booking is confirmed. Your e-ticket has been sent to your email and is available in your Wallet.
          </Text>

          <Button 
            label="View Ticket" 
            onPress={handleViewTicket} 
            style={styles.button}
          />
          <Pressable onPress={handleDone} style={styles.secondaryButton}>
            <Text style={[styles.secondaryButtonText, { color: theme.colors.accent, fontFamily: theme.typography.labelLarge.fontFamily }]}>
              Back to Home
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    padding: 32,
    alignItems: 'center',
    // We add a subtle CSS-style shadow
    boxShadow: '0px 16px 48px rgba(0, 0, 0, 0.2)',
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  button: {
    width: '100%',
    marginBottom: 16,
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
