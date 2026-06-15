import type { ReactNode } from 'react';
import type { TextInputProps as RNTextInputProps } from 'react-native';

export interface TextInputProps extends Omit<RNTextInputProps, 'placeholderTextColor'> {
  readonly label?: string;
  readonly errorMessage?: string;
  readonly leftIcon?: ReactNode;
  readonly rightIcon?: ReactNode;
  readonly disabled?: boolean;
}
