import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { IconButton } from '@/shared/components/IconButton';
import { Button } from '@/shared/components/Button';
import { CheckoutSummaryCard } from '@/features/booking/components/CheckoutSummaryCard';
import { PaymentSuccessModal } from '@/features/booking/components/PaymentSuccessModal';
import { useAppSelector } from '@/shared/stores/hooks';

export default function CheckoutScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  
  const { selectedSeats, totalFare, passengerDetails } = useAppSelector((state) => state.booking);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // If we arrived here without data (e.g. deep link reload), bounce back
  if (!passengerDetails || selectedSeats.length === 0) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={{ color: theme.colors.textPrimary }}>Missing booking data.</Text>
          <Button label="Go Back" onPress={() => router.back()} style={{ marginTop: 20 }} />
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

  const header = (
    <View style={styles.header}>
      <IconButton 
        icon="arrow-left" 
        onPress={() => router.back()} 
        variant="ghost" 
        disabled={isProcessing}
      />
      <View style={styles.headerTitles}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Checkout</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  return (
    <ScreenContainer padded={false} header={header} scrollable={true}>
      <View style={styles.container}>
        <Text style={[styles.description, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
          Review your booking details below before proceeding to payment.
        </Text>
        
        <CheckoutSummaryCard 
          seats={selectedSeats}
          totalFare={totalFare}
          passenger={passengerDetails}
        />

        <View style={styles.paymentMethods}>
          <Text style={[styles.paymentTitle, { color: theme.colors.textPrimary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
            PAYMENT METHOD
          </Text>
          {/* We'll just put a dummy box for now */}
          <View style={[styles.dummyPaymentBox, { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }]}>
            <Text style={{ color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }}>
              Paystack (Card, Bank Transfer, USSD)
            </Text>
          </View>
        </View>

        <Button
          label="Pay Now"
          onPress={handlePayNow}
          loading={isProcessing}
          style={styles.payButton}
        />
      </View>

      <PaymentSuccessModal 
        visible={showSuccess} 
        onClose={() => setShowSuccess(false)} 
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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
  paymentMethods: {
    gap: 12,
    marginTop: 8,
  },
  paymentTitle: {
    fontSize: 12,
    letterSpacing: 1,
  },
  dummyPaymentBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  payButton: {
    marginTop: 12,
    marginBottom: 40, // extra padding for bottom scrolling
  },
});
