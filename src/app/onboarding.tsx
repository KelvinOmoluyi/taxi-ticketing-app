import { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components';
import { DotIndicator } from '@/features/onboarding/components/DotIndicator';
import { OnboardingSlide } from '@/features/onboarding/components/OnboardingSlide';
import { useOnboardingStatus } from '@/features/onboarding/hooks/useOnboardingStatus';

const SLIDES = [
  {
    id: '1',
    headline: 'Travel far, discover who you are.',
    subtext: 'Book bus tickets in seconds. No queues, no hassle.',
    icon: 'bus-outline' as const,
  },
  {
    id: '2',
    headline: 'Pick your perfect seat.',
    subtext: 'Interactive seat maps. Choose exactly where you sit.',
    icon: 'apps-outline' as const,
  },
  {
    id: '3',
    headline: 'Track your ride in real-time.',
    subtext: 'Know exactly when your bus arrives. Every time.',
    icon: 'location-outline' as const,
  },
];

export default function OnboardingScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useOnboardingStatus();
  
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const currentIndex = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    setActiveIndex(currentIndex);
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleGetStarted = async () => {
    await completeOnboarding();
    router.replace('/(auth)/login');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { top: insets.top + 16 }]}>
        {activeIndex < SLIDES.length - 1 && (
          <Button 
            variant="ghost" 
            size="sm" 
            label="Skip" 
            onPress={handleSkip} 
          />
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <OnboardingSlide
            headline={item.headline}
            subtext={item.subtext}
            illustration={<Ionicons name={item.icon} size={80} color={theme.colors.accent} />}
          />
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.indicatorContainer}>
          <DotIndicator count={SLIDES.length} activeIndex={activeIndex} />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            variant="primary"
            size="lg"
            label={activeIndex === SLIDES.length - 1 ? "Get Started" : "Next"}
            onPress={handleNext}
            rightIcon={activeIndex !== SLIDES.length - 1 ? <Ionicons name="arrow-forward" size={20} color={theme.colors.textInverse} /> : undefined}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingHorizontal: 24,
    gap: 32,
  },
  indicatorContainer: {
    alignItems: 'center',
  },
  buttonContainer: {
    width: '100%',
  },
});
