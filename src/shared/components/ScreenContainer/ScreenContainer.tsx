import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';
import type { ScreenContainerProps } from './ScreenContainer.types';

export function ScreenContainer({
  children,
  scrollable = false,
  padded = true,
  header,
  style,
}: ScreenContainerProps) {
  const { theme } = useTheme();

  const Container = scrollable ? ScrollView : View;
  
  const contentStyle = [
    styles.content,
    padded && { paddingHorizontal: theme.layout.screenPadding.paddingHorizontal },
    !scrollable && theme.layout.fill,
    style,
  ];

  return (
    <SafeAreaView 
      style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
      edges={['top', 'bottom']}
    >
      {header}
      <Container
        style={scrollable ? theme.layout.fill : undefined}
        contentContainerStyle={scrollable ? contentStyle : undefined}
        bounces={scrollable}
        showsVerticalScrollIndicator={false}
      >
        {!scrollable ? <View style={contentStyle}>{children}</View> : children}
      </Container>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
