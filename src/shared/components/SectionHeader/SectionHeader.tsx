import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

import { useTheme } from '@/design-system/theme';

export interface SectionHeaderProps {
  /** The title of the section */
  title: string;
  /** Optional label for an action button (e.g. 'See All') */
  actionLabel?: string;
  /** Optional callback when action button is pressed */
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, theme.layout.rowBetween, { marginBottom: theme.spacing.md }]}>
      <Text
        style={[
          styles.title,
          {
            color: theme.colors.textPrimary,
            fontFamily: theme.typography.titleMedium.fontFamily,
            fontSize: theme.typography.titleMedium.fontSize,
            fontWeight: theme.typography.titleMedium.fontWeight,
          },
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
      {actionLabel && onAction && (
        <Pressable 
          onPress={onAction} 
          accessibilityRole="button"
          hitSlop={8}
        >
          <Text
            style={{
              color: theme.colors.primary,
              fontFamily: theme.typography.labelMedium.fontFamily,
              fontSize: theme.typography.labelMedium.fontSize,
              fontWeight: theme.typography.labelMedium.fontWeight,
            }}
          >
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Layout.rowBetween applied via theme.layout.rowBetween
  },
  title: {
    flex: 1,
    marginRight: 16,
  },
});
