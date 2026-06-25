import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore, getTotalItems } from '../../store/cartStore';
import { useTheme } from '../../theme/ThemeContext';

export const FloatingCart: React.FC = React.memo(() => {
  const totalItems = useCartStore(getTotalItems);
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const translateY = useRef(new Animated.Value(100)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const breathScale = useRef(new Animated.Value(1)).current;
  const isVisible = useRef(false);
  const prevTotal = useRef(totalItems);
  
  if (__DEV__) {
    console.log('[Render] FloatingCart');
  }

  useEffect(() => {
    // Idle breathing
    Animated.loop(
      Animated.sequence([
        Animated.timing(breathScale, { toValue: 1.01, duration: 2000, useNativeDriver: true }),
        Animated.timing(breathScale, { toValue: 1, duration: 2000, useNativeDriver: true })
      ])
    ).start();

    if (totalItems > 0 && !isVisible.current) {
      isVisible.current = true;
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        friction: 6,
        tension: 40,
      }).start();
    } else if (totalItems === 0 && isVisible.current) {
      isVisible.current = false;
      Animated.timing(translateY, {
        toValue: 100,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }

    if (isVisible.current && totalItems > prevTotal.current) {
      Animated.sequence([
        Animated.spring(scale, { toValue: 1.05, useNativeDriver: true, friction: 3 }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 5 })
      ]).start();
    }
    prevTotal.current = totalItems;
  }, [totalItems, translateY, scale, breathScale]);

  return (
    <Animated.View 
      style={[
        styles.container, 
        { 
          transform: [
            { translateY }, 
            { scale: Animated.multiply(scale, breathScale) }
          ],
          bottom: Math.max(insets.bottom + 16, 16)
        }
      ]}
      pointerEvents={totalItems > 0 ? 'auto' : 'none'}
    >
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: theme.primary }]}
        activeOpacity={0.8}
        onPress={() => console.log('View Cart')}
      >
        <View style={styles.leftContent}>
          <View style={styles.badge}>
            <Text style={[styles.badgeText, { color: theme.primary }]}>{totalItems}</Text>
          </View>
          <Text style={styles.itemText}>{totalItems === 1 ? 'Item' : 'Items'}</Text>
        </View>
        <View style={styles.rightContent}>
          <Text style={styles.viewCartText}>View Cart</Text>
          <Text style={styles.arrow}>→</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 999,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 100, // Pill shape
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15, // Cleaner, sharper shadow
    shadowRadius: 24,
    elevation: 3, // Shadow System: Elevation 3
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#FFF',
    borderRadius: 100, // Pill
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 10,
    minWidth: 28,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '800',
  },
  itemText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewCartText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
    marginRight: 6,
    letterSpacing: -0.2,
  },
  arrow: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },
});
