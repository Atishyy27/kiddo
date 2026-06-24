import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useCartStore } from '../../store/cartStore';

export const CartBadge: React.FC = React.memo(() => {
  const totalItems = useCartStore((state) => state.getTotalItems(state));
  
  if (__DEV__) {
    console.count('[Render] CartBadge');
  }

  if (totalItems === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{totalItems}</Text>
    </View>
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
    elevation: 5,
  },
  text: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  }
});
