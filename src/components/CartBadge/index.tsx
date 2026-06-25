import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useCartStore, getTotalItems } from '../../store/cartStore';

export const CartBadge: React.FC = React.memo(() => {
  const totalItems = useCartStore(getTotalItems);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  
  if (__DEV__) {
    console.log('[Render] CartBadge');
  }

  useEffect(() => {
    if (totalItems > 0) {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.3, duration: 100, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true })
      ]).start();
    }
  }, [totalItems, scaleAnim]);

  if (totalItems === 0) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <Text style={styles.text}>{totalItems}</Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#EF476F',
    borderRadius: 12,
    height: 24,
    minWidth: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  text: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  }
});
