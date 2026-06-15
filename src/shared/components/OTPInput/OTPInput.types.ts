export interface OTPInputProps {
  readonly length?: number;
  readonly value?: string;
  readonly onChange?: (value: string) => void;
  readonly onComplete?: (value: string) => void;
  readonly error?: string;
  readonly disabled?: boolean;
}
