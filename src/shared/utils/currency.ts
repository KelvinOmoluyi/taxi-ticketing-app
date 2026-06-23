export function formatCurrency(amount: number): string {
  // Format as Nigerian Naira (₦) since the checkout plan uses ₦
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
