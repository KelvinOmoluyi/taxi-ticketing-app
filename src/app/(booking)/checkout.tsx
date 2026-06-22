import React, { useState } from 'react';
import { View, StyleSheet, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { IconButton } from '@/shared/components/IconButton';
import { CheckoutSummaryCard } from '@/features/booking/components/CheckoutSummaryCard';
import { PaymentSuccessModal } from '@/features/booking/components/PaymentSuccessModal';
import { StickyPayButton } from '@/features/booking/components/StickyPayButton';
import { PaymentMethodSheet } from '@/features/booking/components/PaymentMethodSheet';
import { PromoCodeInput } from '@/features/booking/components/PromoCodeInput';
import { useAppSelector } from '@/shared/stores/hooks';

export default function CheckoutScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const { selectedSeats, totalFare, discountAmount } = useAppSelector((state) => state.booking);
  const user = useAppSelector((state) => state.auth.user);

  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('paystack');

  // If we arrived here without data (e.g. deep link reload), bounce back
  if (selectedSeats.length === 0) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={{ color: theme.colors.textPrimary }}>Missing booking data.</Text>
          <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.colors.accent }}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  const handlePayNow = async () => {
    setIsProcessing(true);
    // Simulate network request / payment gateway
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setShowSuccess(true);
  };

  const finalTotal = Math.max(0, totalFare + (totalFare * 0.05) - discountAmount);

  const header = (
    <View style={styles.header}>
      <IconButton 
        icon="arrow-back" 
        onPress={() => router.back()} 
        variant="ghost" 
        disabled={isProcessing}
      />
      <View style={styles.headerTitles}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Confirm & Pay</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  return (
    <>
      <ScreenContainer padded={false} header={header} scrollable={false}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text style={[styles.description, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
              Verify your booking details and promo codes below before making payment.
            </Text>
            
            <CheckoutSummaryCard 
              seats={selectedSeats}
              totalFare={totalFare}
              discountAmount={discountAmount}
              user={user}
              onEditPassenger={() => router.push('/(tabs)/profile')}
            />

            <View style={styles.paymentSection}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
                  PAYMENT METHOD
                </Text>
                <Pressable onPress={() => setShowPaymentSheet(true)} style={styles.changeBtn}>
                  <Text style={[styles.changeBtnText, { color: theme.colors.accent, fontFamily: theme.typography.labelMedium.fontFamily }]}>
                    Change
                  </Text>
                </Pressable>
              </View>

              <Pressable 
                onPress={() => setShowPaymentSheet(true)}
                style={[styles.paymentBox, { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }]}
              >
                <View style={styles.paymentBoxLeft}>
                  <Ionicons name="card-outline" size={24} color={theme.colors.accent} />
                  <View style={styles.paymentBoxText}>
                    <Text style={[styles.paymentMethodTitle, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
                      Paystack
                    </Text>
                    <Text style={[styles.paymentMethodDesc, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodySmall.fontFamily }]}>
                      Card, Bank Transfer, or USSD
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.promoSection}>
              <Text style={[styles.sectionLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily, marginBottom: 12 }]}>
                PROMO CODE
              </Text>
              <PromoCodeInput />
            </View>
          </View>
        </ScrollView>

        <StickyPayButton 
          amount={finalTotal}
          onPress={handlePayNow}
          loading={isProcessing}
        />
      </ScreenContainer>

      <PaymentMethodSheet 
        visible={showPaymentSheet}
        onClose={() => setShowPaymentSheet(false)}
        selectedMethod={paymentMethod}
        onSelectMethod={setPaymentMethod}
      />

      <PaymentSuccessModal 
        visible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 24,
  },
  container: {
    padding: 24,
    paddingTop: 8,
    gap: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitles: {
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerRight: {
    width: 44,
  },
  paymentSection: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: {
    fontSize: 12,
    letterSpacing: 1,
  },
  changeBtn: {
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  changeBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  paymentBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  paymentBoxLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  paymentBoxText: {
    flexDirection: 'column',
  },
  paymentMethodTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  paymentMethodDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  promoSection: {
    width: '100%',
  },
});
