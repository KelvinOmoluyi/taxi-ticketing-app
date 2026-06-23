import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

import { useTheme } from '@/design-system/theme';
import { TabBarItem } from './TabBarItem';
import type { CustomTabBarProps } from './TabBar.types';

function getIconName(routeName: string): string {
  switch (routeName) {
    case 'index': return 'home';
    case 'search': return 'search';
    case 'bookings': return 'list';
    case 'wallet': return 'credit-card';
    case 'profile': return 'user';
    default: return 'circle';
  }
}

export function TabBar({ state, descriptors, navigation, style }: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  return (
    <View 
      style={[
        styles.container, 
        { paddingBottom: Math.max(insets.bottom, 20) },
        style
      ]}
    >
      <View style={styles.blurContainer}>
        {/* BlurView for Android (Glassmorphism effect) */}
        <BlurView 
          intensity={60} 
          tint={isDark ? 'dark' : 'light'}
          experimentalBlurMethod="dimezisBlurView"
          style={StyleSheet.absoluteFill} 
        />
        
        {/* We need an extra semi-transparent overlay to ensure icons are readable over the blur */}
        <View style={[styles.content, { backgroundColor: isDark ? 'rgba(28, 32, 28, 0.6)' : 'rgba(255, 255, 255, 0.6)' }]}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                ? options.title
                : route.name;

            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const iconName = getIconName(route.name);

            return (
              <TabBarItem
                key={route.key}
                isFocused={isFocused}
                onPress={onPress}
                onLongPress={onLongPress}
                iconName={iconName}
                label={label as string}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  blurContainer: {
    height: 72,
    borderRadius: 36,
    overflow: 'hidden', // Make sure blur is contained within border radius
    boxShadow: '0px 16px 32px rgba(0, 0, 0, 0.15)',
    // Optional: a subtle border to enhance the glass look on Android
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
});
