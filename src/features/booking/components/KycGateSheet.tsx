import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components/Button';
import type { User } from '@/features/auth/types/auth.types';

interface KycGateSheetProps {
  visible: boolean;
  onClose: () => void;
  user: User | null;
}

export function KycGateSheet({ visible, onClose, user }: KycGateSheetProps) {
  const { theme, mode } = useTheme();
  const router = useRouter();
  const { bottom } = useSafeAreaInsets();

  const handleCompleteProfile = () => {
    onClose();
    // Navigate to profile screen in the future
    router.push('/(tabs)/profile');
  };

  const missingNin = !user?.nin;
  const missingNextOfKin = !user?.nextOfKinPhone;

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} zIndex={9999} elevation={9999}>
      <View style={styles.container}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
          <BlurView 
            intensity={40} 
            tint={mode} 
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill} 
          />
        </Pressable>
        
        <Animated.View 
          entering={SlideInDown.duration(300)} 
          style={[
            styles.content,
            { 
              backgroundColor: theme.colors.surfaceElevated, 
              borderTopLeftRadius: theme.radii['2xl'], 
              borderTopRightRadius: theme.radii['2xl'],
              paddingBottom: Math.max(bottom, 24)
            }
          ]}
        >
          <View style={[styles.dragIndicator, { backgroundColor: theme.colors.border }]} />

          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={48} color={theme.colors.accent} />
          </View>

          <Text style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleLarge.fontFamily }]}>
            Action Required
          </Text>
          <Text style={[styles.message, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            Before you can book a ticket, we need a few more details to comply with safety regulations and secure your account.
          </Text>

          <View style={styles.checklist}>
            <View style={styles.checkItem}>
              <Ionicons 
                name={missingNextOfKin ? "square-outline" : "checkbox"} 
                size={24} 
                color={missingNextOfKin ? theme.colors.textSecondary : theme.colors.success} 
              />
              <Text style={[styles.checkText, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
                Emergency Contact
              </Text>
            </View>
            <View style={styles.checkItem}>
              <Ionicons 
                name={missingNin ? "square-outline" : "checkbox"} 
                size={24} 
                color={missingNin ? theme.colors.textSecondary : theme.colors.success} 
              />
              <Text style={[styles.checkText, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
                NIN Linkage
              </Text>
            </View>
          </View>

          <Button 
            label="Complete Profile" 
            onPress={handleCompleteProfile} 
            style={styles.button}
          />
          <Pressable onPress={onClose} style={styles.secondaryButton}>
            <Text style={[styles.secondaryButtonText, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
              Maybe Later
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
    justifyContent: 'flex-end',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    alignItems: 'center',
    boxShadow: '0px -8px 24px rgba(0, 0, 0, 0.1)',
  },
  dragIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 24,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  checklist: {
    width: '100%',
    gap: 16,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkText: {
    fontSize: 16,
  },
  button: {
    width: '100%',
    marginBottom: 12,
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
