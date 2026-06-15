import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { wp, hp } from '@/design-system/responsive';

interface OnboardingSlideProps {
  illustration: React.ReactNode;
  headline: string;
  subtext: string;
}

export function OnboardingSlide({ illustration, headline, subtext }: OnboardingSlideProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Animated.View 
        entering={FadeInUp.delay(100).springify()} 
        style={styles.illustrationContainer}
      >
        <View style={[styles.circle, { backgroundColor: theme.colors.surfaceElevated }]}>
          {illustration}
        </View>
      </Animated.View>

      <View style={styles.textContainer}>
        <Animated.Text 
          entering={FadeInUp.delay(200).springify()}
          style={[
            styles.headline,
            { color: theme.colors.textPrimary, fontFamily: theme.typography.displaySmall.fontFamily }
          ]}
        >
          {headline}
        </Animated.Text>
        <Animated.Text 
          entering={FadeInUp.delay(300).springify()}
          style={[
            styles.subtext,
            { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyLarge.fontFamily }
          ]}
        >
          {subtext}
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: wp(100),
    height: hp(100),
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  illustrationContainer: {
    flex: 0.55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: wp(60),
    height: wp(60),
    borderRadius: wp(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 0.45,
    alignItems: 'center',
    width: '100%',
  },
  headline: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtext: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
