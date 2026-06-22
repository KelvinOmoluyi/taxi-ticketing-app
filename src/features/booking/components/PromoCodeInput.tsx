import React, { useState } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { TextInput } from '@/shared/components/TextInput';
import { Button } from '@/shared/components/Button';
import { useAppDispatch, useAppSelector } from '@/shared/stores/hooks';
import { applyPromoCode, removePromoCode } from '../stores/bookingSlice';

export function PromoCodeInput() {
  const { theme } = useTheme();
  const dispatch = useAppDispatch();
  const { promoCode, discountAmount } = useAppSelector((state) => state.booking);
  
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleApply = async () => {
    if (!code.trim()) return;
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    // Simulate API call to validate promo code
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const uppercaseCode = code.toUpperCase();
    if (uppercaseCode === 'BRUZO50') {
      dispatch(applyPromoCode({ code: uppercaseCode, discount: 500 }));
      setSuccess(true);
      setCode('');
    } else if (uppercaseCode === 'WELCOME10') {
      dispatch(applyPromoCode({ code: uppercaseCode, discount: 1000 }));
      setSuccess(true);
      setCode('');
    } else {
      setError('Invalid promo code. Try BRUZO50 or WELCOME10');
    }
    setIsLoading(false);
  };

  const handleRemove = () => {
    dispatch(removePromoCode());
    setSuccess(false);
    setError(null);
  };

  return (
    <View style={styles.container}>
      {promoCode ? (
        <Animated.View 
          entering={FadeIn} 
          exiting={FadeOut}
          style={[styles.appliedContainer, { borderColor: theme.colors.success, backgroundColor: `${theme.colors.success}10` }]}
        >
          <View style={styles.appliedInfo}>
            <Ionicons name="pricetag" size={20} color={theme.colors.success} />
            <View style={styles.appliedTextContainer}>
              <Text style={[styles.appliedTitle, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
                {promoCode} Applied
              </Text>
              <Text style={[styles.appliedDesc, { color: theme.colors.success, fontFamily: theme.typography.bodySmall.fontFamily }]}>
                Saved ₦{discountAmount.toLocaleString()} on this trip
              </Text>
            </View>
          </View>
          <Pressable onPress={handleRemove} style={styles.removeBtn}>
            <Ionicons name="close-circle" size={24} color={theme.colors.textSecondary} />
          </Pressable>
        </Animated.View>
      ) : (
        <View style={styles.inputRow}>
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter promo code"
              value={code}
              onChangeText={(val) => {
                setCode(val);
                setError(null);
              }}
              errorMessage={error || undefined}
              autoCapitalize="characters"
              leftIcon={<Ionicons name="pricetag-outline" size={20} color={theme.colors.textSecondary} />}
            />
          </View>
          <Button
            label="Apply"
            onPress={handleApply}
            loading={isLoading}
            disabled={!code.trim()}
            style={styles.applyBtn}
          />
        </View>
      )}
      {success && !promoCode && (
        <Text style={[styles.successText, { color: theme.colors.success, fontFamily: theme.typography.bodySmall.fontFamily }]}>
          Promo code applied!
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
  },
  applyBtn: {
    height: 56,
    justifyContent: 'center',
  },
  appliedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  appliedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  appliedTextContainer: {
    flexDirection: 'column',
  },
  appliedTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  appliedDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  removeBtn: {
    padding: 4,
  },
  successText: {
    fontSize: 12,
    marginTop: 4,
    paddingLeft: 4,
  },
});
