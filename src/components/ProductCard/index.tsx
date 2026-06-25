import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, DimensionValue, Animated } from 'react-native';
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
  const scaleAnim = useRef(new Animated.Value(1)).current;
  
  if (__DEV__) {
    console.log('[Render] ProductCard');
  }
  
  const hasOriginalPrice = 'originalPrice' in product;
  const originalPrice = hasOriginalPrice ? (product as SDUIProduct).originalPrice : undefined;
  const discountText = 'discountText' in product ? (product as SDUIProduct).discountText : undefined;
  const campaignTag = 'campaignTag' in product ? (product as SDUIProduct).campaignTag : undefined;

  const handlePress = React.useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 150, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 40, useNativeDriver: true })
    ]).start();

    if (product.action) {
      dispatchAction(product.action);
    }
  }, [product.action, scaleAnim]);

  return (
    <Animated.View style={[styles.container, { width, backgroundColor: '#FFFFFF', transform: [{ scale: scaleAnim }] }]}>
      <View style={styles.imageContainer}>
        <View style={styles.imageInner}>
          <SDUIImage uri={product.imageUrl} />
        </View>
        <View style={styles.badgesContainer}>
          {!!campaignTag && (
            <View style={[styles.tagBadge, { backgroundColor: theme.primary }]}>
              <Text style={styles.tagText}>{campaignTag}</Text>
            </View>
          )}
          {!!discountText && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discountText}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.bottomRow}>
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: theme.text }]}>₹{product.price}</Text>
            {!!originalPrice && (
              <Text style={styles.originalPrice}>₹{originalPrice}</Text>
            )}
          </View>
          <TouchableOpacity 
            style={[styles.addButton, { borderColor: theme.primary, backgroundColor: '#FFF' }]} 
            onPress={handlePress}
            activeOpacity={0.6}
          >
            <Text style={[styles.addButtonText, { color: theme.primary }]}>ADD</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}, (prevProps, nextProps) => {
  return prevProps.product.id === nextProps.product.id && prevProps.width === nextProps.width;
});

const styles = StyleSheet.create({
  container: {
    borderRadius: 20, // Clean modern radius
    marginVertical: 12,
    marginHorizontal: 8,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2, // Shadow system: Elevation 2 for Cards
    borderWidth: 0,
    overflow: 'hidden',
    minHeight: 220,
    paddingBottom: 16,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    position: 'relative',
    padding: 16, // Rhythm: 16
  },
  imageInner: {
    flex: 1,
    backgroundColor: '#F4F6F8', // Tint background
    borderRadius: 16, // Rounded image
    overflow: 'hidden',
  },
  badgesContainer: {
    position: 'absolute',
    top: 16, // Pinned top-left
    left: 16,
    flexDirection: 'column',
    gap: 4,
    zIndex: 10,
  },
  tagBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  tagText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800', // Reduced from 900
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  discountBadge: {
    backgroundColor: '#3182CE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  discountText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12, // Rhythm: 12
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14, // Slightly larger
    fontWeight: '600',
    marginBottom: 16, // Rhythm: 16
    lineHeight: 20, // Better line height
    color: '#1A202C',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '800', // Not 900
    letterSpacing: -0.5,
  },
  originalPrice: {
    fontSize: 12,
    color: '#A0AEC0',
    textDecorationLine: 'line-through',
    marginTop: 2,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0', // Consistent button styles
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    minWidth: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
