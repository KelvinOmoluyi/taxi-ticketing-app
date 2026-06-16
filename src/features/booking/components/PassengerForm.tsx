import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { TextInput } from '@/shared/components/TextInput';
import { Button } from '@/shared/components/Button';
import type { PassengerDetails } from '../stores/bookingSlice';

const passengerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  nextOfKinPhone: z.string().min(10, 'Emergency contact is required'),
  nin: z.string().optional(),
});

type PassengerFormValues = z.infer<typeof passengerSchema>;

interface PassengerFormProps {
  initialValues?: Partial<PassengerDetails>;
  onSubmit: (data: PassengerDetails) => void;
  isSubmitting?: boolean;
}

export function PassengerForm({ initialValues, onSubmit, isSubmitting }: PassengerFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<PassengerFormValues>({
    resolver: zodResolver(passengerSchema),
    defaultValues: {
      fullName: initialValues?.fullName || '',
      email: initialValues?.email || '',
      phone: initialValues?.phone || '',
      nextOfKinPhone: initialValues?.nextOfKinPhone || '',
      nin: initialValues?.nin || '',
    },
  });

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Full Name"
            placeholder="John Doe"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.fullName?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Email Address"
            placeholder="john@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Phone Number"
            placeholder="+234 800 000 0000"
            keyboardType="phone-pad"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.phone?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="nextOfKinPhone"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Emergency Contact (Next of Kin)"
            placeholder="+234 800 000 0000"
            keyboardType="phone-pad"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.nextOfKinPhone?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="nin"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="NIN (Optional)"
            placeholder="11 Digit National ID"
            keyboardType="number-pad"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.nin?.message}
          />
        )}
      />

      <Button
        label="Continue to Payment"
        onPress={handleSubmit(onSubmit as any)}
        loading={isSubmitting}
        style={styles.submitButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  submitButton: {
    marginTop: 12,
  },
});
