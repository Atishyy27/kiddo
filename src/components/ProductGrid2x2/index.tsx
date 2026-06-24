import React, { useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SDUIProductGrid2x2, SDUIProduct } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { ProductCard } from '../ProductCard';

interface Props {
  component: SDUIProductGrid2x2;
}

export const ProductGrid2x2: React.FC<Props> = React.memo(({ component }) => {
  const theme = useTheme();

  const renderItem = useCallback(({ item }: ListRenderItemInfo<SDUIProduct>) => {
    return (
      <View style={styles.cardWrapper}>
        <ProductCard product={item} />
      </View>
    );
  }, []);

  const keyExtractor = useCallback((item: SDUIProduct) => item.id, []);

  // Calculate explicit height for the nested FlashList based on 2 columns
  const rowCount = Math.ceil(component.products.length / 2);
  const gridHeight = rowCount * 250; 

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>{component.title}</Text>
      <View style={[styles.grid, { height: gridHeight }]}>
        <FlashList
          data={component.products}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={2}
          estimatedItemSize={250}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  grid: {
    width: '100%',
  },
  cardWrapper: {
    paddingHorizontal: 8,
    marginBottom: 16,
    width: '100%',
  },
});
