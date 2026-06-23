import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';

interface PaymentMethodSheetProps {
  visible: boolean;
  onClose: () => void;
  selectedMethod: string;
  onSelectMethod: (method: string) => void;
}

export function PaymentMethodSheet({
  visible,
  onClose,
  selectedMethod,
  onSelectMethod,
}: PaymentMethodSheetProps) {
  const { theme, mode } = useTheme();
  const { bottom } = useSafeAreaInsets();

  const methods = [
    {
      id: 'paystack',
      title: 'Paystack',
      description: 'Pay instantly via Card, Bank Transfer, or USSD',
      icon: 'card-outline' as const,
    },
  ];

  const handleSelect = (methodId: string) => {
    onSelectMethod(methodId);
    onClose();
  };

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

          <Text style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleLarge.fontFamily }]}>
            Select Payment Method
          </Text>

          <View style={styles.list}>
            {methods.map((method) => {
              const isSelected = selectedMethod === method.id;
              return (
                <Pressable
                  key={method.id}
                  onPress={() => handleSelect(method.id)}
                  style={[
                    styles.methodItem,
                    {
                      borderColor: isSelected ? theme.colors.accent : theme.colors.border,
                      backgroundColor: isSelected ? `${theme.colors.accent}10` : theme.colors.transparent,
                    }
                  ]}
                >
                  <View style={[styles.iconContainer, { backgroundColor: isSelected ? theme.colors.accent : theme.colors.border }]}>
                    <Ionicons 
                      name={method.icon} 
                      size={24} 
                      color={isSelected ? theme.colors.textInverse : theme.colors.textSecondary} 
                    />
                  </View>
                  <View style={styles.methodInfo}>
                    <Text style={[styles.methodTitle, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
                      {method.title}
                    </Text>
                    <Text style={[styles.methodDesc, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodySmall.fontFamily }]}>
                      {method.description}
                    </Text>
                  </View>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.colors.accent} />
                  )}
                </Pressable>
              );
            })}
          </View>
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
    boxShadow: '0px -8px 24px rgba(0, 0, 0, 0.1)',
  },
  dragIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
  },
  list: {
    gap: 16,
  },
  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  methodDesc: {
    fontSize: 12,
  },
});
