import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, DimensionValue } from 'react-native';
import { SDUIProduct, SDUIDynamicCollectionItem } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { dispatchAction } from '../../actions/dispatcher';
import { SDUIImage } from '../sdui/SDUIImage';

interface Props {
  product: SDUIProduct | SDUIDynamicCollectionItem;
  width?: DimensionValue;
}

export const ProductCard: React.FC<Props> = React.memo(({ product, width = '100%' }) => {
  const theme = useTheme();
  
  if (__DEV__) {
    console.count('[Render] ProductCard');
  }
  
  // Strict TS check using the 'in' operator instead of casting
  const hasOriginalPrice = 'originalPrice' in product;
  const originalPrice = hasOriginalPrice ? product.originalPrice : undefined;

  return (
    <TouchableOpacity 
      style={[styles.container, { width, backgroundColor: theme.background }]}
      onPress={() => {
        if (product.action) {
          dispatchAction(product.action);
        }
      }}
    >
      <View style={styles.imageContainer}>
        <SDUIImage uri={product.imageUrl} />
      </View>
      <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>
        {product.name}
      </Text>
      <View style={styles.priceContainer}>
        <Text style={[styles.price, { color: theme.primary }]}>${product.price}</Text>
        {!!originalPrice && (
          <Text style={[styles.originalPrice, { color: theme.secondary }]}>
            ${originalPrice}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 8,
    overflow: 'hidden',
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
});
