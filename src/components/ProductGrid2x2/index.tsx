import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SDUIProductGrid2x2, SDUIProduct } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { ProductCard } from '../ProductCard';
import { SectionHeader } from '../SectionHeader';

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
  const gridHeight = rowCount * 280; 

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.container, { backgroundColor: '#FFFFFF' }]}>
        <SectionHeader 
          title={component.title} 
          subtitle={component.subtitle} 
          viewAllAction={component.viewAllAction} 
        />
        <View style={[styles.grid, { height: gridHeight }]}>
          <FlashList
            data={component.products}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            numColumns={2}
            estimatedItemSize={280}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            contentContainerStyle={{ paddingHorizontal: 12 }}
          />
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: 16,
    marginBottom: 24, // Spacing between sections
  },
  container: {
    paddingVertical: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03, // Extremely soft shadow
    shadowRadius: 16,
    elevation: 1, // Shadow System: Elevation 1
  },
  grid: {
    width: '100%',
  },
  cardWrapper: {
    paddingHorizontal: 4,
    marginBottom: 8,
    width: '100%',
  },
});
