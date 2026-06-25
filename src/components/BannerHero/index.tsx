import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SDUIBannerHero } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { dispatchAction } from '../../actions/dispatcher';
import { SDUIImage } from '../sdui/SDUIImage';

interface Props {
  component: SDUIBannerHero;
}

export const BannerHero: React.FC<Props> = React.memo(({ component }) => {
  const theme = useTheme();
  const imageFade = useRef(new Animated.Value(0)).current;
  const contentFade = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Ambient float
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -3, duration: 4000, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 4000, useNativeDriver: true })
      ])
    ).start();
    
    // Sequential fade
    Animated.sequence([
      Animated.timing(imageFade, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(contentFade, { toValue: 1, duration: 300, useNativeDriver: true })
    ]).start();
  }, [imageFade, contentFade, floatAnim]);

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => {
        if (component.action) {
          dispatchAction(component.action);
        }
      }}
    >
      <Animated.View style={[styles.container, { backgroundColor: theme.background, transform: [{ translateY: floatAnim }] }]}>
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: imageFade }]}>
          <SDUIImage uri={component.imageUrl} />
          {/* Maximum 1 gradient in the app, placed here for hero readability */}
          <View style={styles.gradientOverlay} />
        </Animated.View>
        <Animated.View style={[styles.content, { opacity: contentFade }]}>
          <Text style={[styles.title, { color: theme.text }]}>{component.title}</Text>
          <Text style={[styles.subtitle, { color: theme.secondary }]}>{component.subtitle}</Text>
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 16,
    height: 240, // Increased height
    borderRadius: 24, // Increased radius
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 4, // Shadow system: Elevation 4 for Hero
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // Simulating a top-down gradient with a single flat overlay to avoid new dependencies, but acting as the sole deep overlay
  },
  content: {
    padding: 24, // Increased padding
    justifyContent: 'flex-end',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 32,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
