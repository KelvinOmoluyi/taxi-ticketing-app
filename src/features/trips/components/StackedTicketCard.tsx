import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, { 
  SharedValue, 
  useAnimatedStyle, 
  interpolate, 
  Extrapolation 
} from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import type { TripRecord } from '../types/trip.types';

interface StackedTicketCardProps {
  trip: TripRecord;
  index: number;
  scrollY: SharedValue<number>;
}

// Map color schemas to actual hex/rgb values for the cards
const COLOR_SCHEMAS = {
  red: { bg: '#FF5A5F', text: '#FFFFFF', secondary: '#FFD3D4' },
  blue: { bg: '#5C54FF', text: '#FFFFFF', secondary: '#D6D5FF' },
  lime: { bg: '#D1E028', text: '#1E1E1E', secondary: '#7A840B' },
  darkGreen: { bg: '#0A3B2C', text: '#FFFFFF', secondary: '#89AFA3' },
};

const CARD_HEIGHT = 180;
const STACK_SPACING = 30; // How much space between stacked cards

export function StackedTicketCard({ trip, index, scrollY }: StackedTicketCardProps) {
  const { theme } = useTheme();
  const router = useRouter();
  const colors = COLOR_SCHEMAS[trip.colorScheme];

  // The animated style to create the stack effect
  const animatedStyle = useAnimatedStyle(() => {
    // Determine the position of this card relative to the scroll
    const itemPosition = index * CARD_HEIGHT;
    const distanceToTop = itemPosition - scrollY.value;

    // We want cards to stack at the top when scrolling down
    // The top-most stacked position increases slightly with index to show edges
    const stackedPosition = index * STACK_SPACING;

    // If the card is above its stacked position, we lock it there
    const translateY = interpolate(
      distanceToTop,
      [-CARD_HEIGHT, stackedPosition], // input range
      [stackedPosition - distanceToTop, 0], // output range (offset to keep it at stackedPosition)
      Extrapolation.CLAMP
    );

    // Fade out cards that are buried too deep (e.g. 4+ cards deep)
    const opacity = interpolate(
      distanceToTop,
      [stackedPosition - (CARD_HEIGHT * 1.5), stackedPosition],
      [0, 1],
      Extrapolation.CLAMP
    );

    // Scale slightly down when stacked to give depth
    const scale = interpolate(
      distanceToTop,
      [stackedPosition - CARD_HEIGHT, stackedPosition],
      [0.9, 1],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateY },
        { scale }
      ],
      opacity,
      zIndex: 100 - index, // Ensure earlier items render on top when stacked
    };
  });

  const handlePress = () => {
    router.push(`/ticket/${trip.id}`);
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable onPress={handlePress} style={[styles.card, { backgroundColor: colors.bg }]}>
        
        {/* Top Section */}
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

        {/* Separator Line with Cutouts */}
        <View style={styles.separatorContainer}>
          <View style={[styles.cutout, styles.cutoutLeft, { backgroundColor: theme.colors.background }]} />
          <View style={[styles.dashedLine, { borderColor: colors.secondary }]} />
          <View style={[styles.cutout, styles.cutoutRight, { backgroundColor: theme.colors.background }]} />
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <Text style={[styles.bottomText, { color: colors.text, fontFamily: theme.typography.labelMedium.fontFamily }]}>
            Terminal: {trip.ticketDetails.terminal}   Seat: {trip.ticketDetails.seatNumber}   Gate: {trip.ticketDetails.gate}
          </Text>
        </View>

      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: CARD_HEIGHT,
    marginBottom: 16,
  },
  card: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    // Realistic shadow
    boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.15)',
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
