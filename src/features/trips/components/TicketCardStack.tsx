import React, { useCallback } from 'react';
import { View, StyleSheet, Text, Pressable, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
  Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';

import { useTheme } from '@/design-system/theme';
import type { TripRecord } from '../types/trip.types';

interface TicketCardStackProps {
  trips: TripRecord[];
}

const COLOR_SCHEMAS = {
  red: { bg: '#FF5A5F', text: '#FFFFFF', secondary: 'rgba(255,255,255,0.5)' },
  blue: { bg: '#5C54FF', text: '#FFFFFF', secondary: 'rgba(255,255,255,0.5)' },
  lime: { bg: '#D1E028', text: '#1E1E1E', secondary: 'rgba(30,30,30,0.4)' },
  darkGreen: { bg: '#0A3B2C', text: '#FFFFFF', secondary: 'rgba(255,255,255,0.5)' },
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 48;
const CARD_HEIGHT = 200;

// Dismiss: swipe down past this to send the card away
const DISMISS_THRESHOLD = 80;
// Restore: swipe up past this (short!) to bring the previous card back
const RESTORE_THRESHOLD = 40;

const DISMISS_DISTANCE = 600;
const STACK_OFFSET_Y = -40;
const STACK_SCALE_STEP = 0.05;

const SMOOTH = { duration: 280, easing: Easing.out(Easing.quad) };

export function TicketCardStack({ trips }: TicketCardStackProps) {
  const { theme } = useTheme();
  const router = useRouter();

  const activeIndex = useSharedValue(0);
  // Translation of the ACTIVE (front) card while dragging
  const translateY = useSharedValue(0);
  // Separate value for the "restoring" card sliding in from below
  const restoreTranslateY = useSharedValue(0);
  // Which card index is currently being restored (-1 = none)
  const restoringIndex = useSharedValue(-1);
  const isAnimating = useSharedValue(false);

  const navigateToTicket = useCallback((tripId: string) => {
    router.push(`/ticket/${tripId}`);
  }, [router]);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (isAnimating.value) return;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (isAnimating.value) return;

      // --- SWIPE DOWN: dismiss front card ---
      if (event.translationY > DISMISS_THRESHOLD && activeIndex.value < trips.length - 1) {
        isAnimating.value = true;
        translateY.value = withTiming(DISMISS_DISTANCE, SMOOTH, () => {
          activeIndex.value = activeIndex.value + 1;
          translateY.value = 0;
          isAnimating.value = false;
        });
      }
      // --- SWIPE UP: restore previous card ---
      else if (event.translationY < -RESTORE_THRESHOLD && activeIndex.value > 0) {
        isAnimating.value = true;

        // 1. Smoothly slide the current front card back to its resting position
        translateY.value = withTiming(0, SMOOTH);

        // 2. Mark the card that is about to be restored
        const newIndex = activeIndex.value - 1;
        restoringIndex.value = newIndex;
        restoreTranslateY.value = DISMISS_DISTANCE; // Start from below the screen

        // 3. Immediately update active index so the restored card becomes "active"
        activeIndex.value = newIndex;

        // 4. Animate the restored card sliding up from below
        restoreTranslateY.value = withTiming(0, SMOOTH, () => {
          restoringIndex.value = -1;
          isAnimating.value = false;
        });
      }
      // --- NOT ENOUGH: snap back ---
      else {
        translateY.value = withTiming(0, SMOOTH);
      }
    });

  const maxVisible = 3;

  return (
    <View style={styles.container}>
      <View style={styles.dotsRow}>
        {trips.map((_, i) => (
          <DotIndicator key={i} index={i} activeIndex={activeIndex} theme={theme} />
        ))}
      </View>

      <GestureDetector gesture={panGesture}>
        <View style={styles.stackContainer}>
          {/* Render in reverse so the active card's View is last (on top visually) */}
          {trips.map((trip, index) => (
            <StackCard
              key={trip.id}
              trip={trip}
              index={index}
              activeIndex={activeIndex}
              translateY={translateY}
              restoreTranslateY={restoreTranslateY}
              restoringIndex={restoringIndex}
              maxVisible={maxVisible}
              onTap={navigateToTicket}
              theme={theme}
            />
          )).reverse()}
        </View>
      </GestureDetector>
    </View>
  );
}

interface StackCardProps {
  trip: TripRecord;
  index: number;
  activeIndex: Animated.SharedValue<number>;
  translateY: Animated.SharedValue<number>;
  restoreTranslateY: Animated.SharedValue<number>;
  restoringIndex: Animated.SharedValue<number>;
  maxVisible: number;
  onTap: (id: string) => void;
  theme: ReturnType<typeof useTheme>['theme'];
}

function StackCard({
  trip, index, activeIndex, translateY, restoreTranslateY, restoringIndex,
  maxVisible, onTap, theme,
}: StackCardProps) {
  const colors = COLOR_SCHEMAS[trip.colorScheme];

  const animatedStyle = useAnimatedStyle(() => {
    const relativeIndex = index - activeIndex.value;

    // Off-screen: already dismissed or too deep in stack
    if (relativeIndex < 0 || relativeIndex >= maxVisible) {
      return {
        opacity: 0,
        transform: [{ translateY: 0 }, { scale: 0.8 }],
        zIndex: 0,
        pointerEvents: 'none' as const,
      };
    }

    const isActive = relativeIndex === 0;
    const isBeingRestored = restoringIndex.value === index;

    // --- TRANSLATION ---
    let finalTranslateY = relativeIndex * STACK_OFFSET_Y;

    if (isActive) {
      if (isBeingRestored) {
        // This card is being restored: use the restore animation value
        finalTranslateY = restoreTranslateY.value;
      } else {
        // Normal active card: follows the pan gesture
        finalTranslateY += translateY.value;
      }
    } else {
      // Cards behind: when the front card is dragged down, pull these forward
      const pullForward = interpolate(
        translateY.value,
        [0, DISMISS_THRESHOLD * 2],
        [0, -STACK_OFFSET_Y],
        Extrapolation.CLAMP
      );
      finalTranslateY += pullForward;
    }

    // --- SCALE ---
    const baseScale = 1 - relativeIndex * STACK_SCALE_STEP;
    const scaleBoost = isActive
      ? 0
      : interpolate(
          translateY.value,
          [0, DISMISS_THRESHOLD * 2],
          [0, STACK_SCALE_STEP],
          Extrapolation.CLAMP
        );
    const finalScale = Math.min(baseScale + scaleBoost, 1);

    // --- OPACITY ---
    const baseOpacity = interpolate(relativeIndex, [0, maxVisible - 1], [1, 0.6]);
    let finalOpacity = baseOpacity;
    if (isActive && !isBeingRestored) {
      finalOpacity = interpolate(
        Math.abs(translateY.value),
        [0, DISMISS_DISTANCE * 0.4],
        [1, 0.2],
        Extrapolation.CLAMP
      );
    }

    return {
      opacity: finalOpacity,
      transform: [{ translateY: finalTranslateY }, { scale: finalScale }],
      zIndex: 100 - relativeIndex,
      pointerEvents: (isActive ? 'auto' : 'none') as 'auto' | 'none',
    };
  });

  return (
    <Animated.View style={[styles.cardWrapper, animatedStyle]}>
      <Pressable onPress={() => onTap(trip.id)} style={[styles.card, { backgroundColor: colors.bg }]}>
        <View style={styles.topSection}>
          <View style={styles.routeHeader}>
            <View style={styles.cityCol}>
              <Text style={[styles.cityCode, { color: colors.text, fontFamily: theme.typography.headlineMedium.fontFamily }]}>
                {trip.origin.code}
              </Text>
              <Text style={[styles.time, { color: colors.secondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
                {trip.origin.time}
              </Text>
            </View>

            <View style={styles.durationCol}>
              <View style={styles.durationLine}>
                <View style={[styles.dot, { backgroundColor: colors.text }]} />
                <View style={[styles.line, { backgroundColor: colors.secondary }]} />
                <View style={[styles.durationBadge, { borderColor: colors.secondary }]}>
                  <Text style={[styles.durationText, { color: colors.text, fontFamily: theme.typography.labelSmall.fontFamily }]}>
                    {trip.duration}
                  </Text>
                </View>
                <View style={[styles.line, { backgroundColor: colors.secondary }]} />
                <View style={[styles.dot, { backgroundColor: colors.text }]} />
              </View>
              <Text style={[styles.date, { color: colors.secondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>
                {trip.origin.date}
              </Text>
            </View>

            <View style={[styles.cityCol, { alignItems: 'flex-end' }]}>
              <Text style={[styles.cityCode, { color: colors.text, fontFamily: theme.typography.headlineMedium.fontFamily }]}>
                {trip.destination.code}
              </Text>
              <Text style={[styles.time, { color: colors.secondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
                {trip.destination.time}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.separatorContainer}>
          <View style={[styles.cutout, styles.cutoutLeft, { backgroundColor: theme.colors.background }]} />
          <View style={[styles.dashedLine, { borderColor: colors.secondary }]} />
          <View style={[styles.cutout, styles.cutoutRight, { backgroundColor: theme.colors.background }]} />
        </View>

        <View style={styles.bottomSection}>
          <Text style={[styles.bottomText, { color: colors.text, fontFamily: theme.typography.labelMedium.fontFamily }]}>
            Terminal: {trip.ticketDetails.terminal}   Seat: {trip.ticketDetails.seatNumber}   Gate: {trip.ticketDetails.gate}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

interface DotIndicatorProps {
  index: number;
  activeIndex: Animated.SharedValue<number>;
  theme: ReturnType<typeof useTheme>['theme'];
}

function DotIndicator({ index, activeIndex, theme }: DotIndicatorProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const isActive = Math.round(activeIndex.value) === index;
    return {
      width: withTiming(isActive ? 24 : 8, { duration: 200 }),
      backgroundColor: withTiming(
        isActive ? theme.colors.accent : theme.colors.border,
        { duration: 200 }
      ),
    };
  });

  return <Animated.View style={[styles.dotIndicator, animatedStyle]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 24,
    alignItems: 'center',
  },
  dotIndicator: {
    height: 8,
    borderRadius: 4,
  },
  stackContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT + (Math.abs(STACK_OFFSET_Y) * 3),
    position: 'relative',
    justifyContent: 'flex-end',
  },
  cardWrapper: {
    position: 'absolute',
    width: '100%',
    height: CARD_HEIGHT,
    bottom: 0,
    left: 0,
  },
  card: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.2)',
  },
  topSection: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityCol: {
    flex: 1,
  },
  cityCode: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  time: {
    fontSize: 14,
  },
  durationCol: {
    flex: 1.5,
    alignItems: 'center',
  },
  durationLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  line: {
    flex: 1,
    height: 1,
  },
  durationBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: 4,
  },
  durationText: {
    fontSize: 10,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    marginTop: 4,
  },
  separatorContainer: {
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    zIndex: 10,
  },
  dashedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 1,
  },
  cutout: {
    width: 24,
    height: 24,
    borderRadius: 12,
    position: 'absolute',
  },
  cutoutLeft: {
    left: -12,
  },
  cutoutRight: {
    right: -12,
  },
  bottomSection: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  bottomText: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
