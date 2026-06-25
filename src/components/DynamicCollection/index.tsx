import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SDUIDynamicCollection, SDUIDynamicCollectionItem } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { ProductCard } from '../ProductCard';
import { SectionHeader } from '../SectionHeader';

interface Props {
  component: SDUIDynamicCollection;
}

export const DynamicCollection: React.FC<Props> = React.memo(({ component }) => {
  const theme = useTheme();

  const renderItem = useCallback(({ item }: ListRenderItemInfo<SDUIDynamicCollectionItem>) => {
    return <ProductCard product={item} width={140} />;
  }, []);

  const keyExtractor = useCallback((item: SDUIDynamicCollectionItem) => item.id, []);

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.container, { backgroundColor: '#FFFFFF' }]}>
        <SectionHeader 
          title={component.title} 
          subtitle={component.subtitle} 
          viewAllAction={component.viewAllAction} 
        />
        <View style={styles.listContainer}>
          <FlashList
            horizontal
            data={component.items}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            estimatedItemSize={148}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
            snapToInterval={148}
            decelerationRate="fast"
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
  listContainer: {
    height: 250,
  },
  contentContainer: {
    paddingHorizontal: 12, // Internal padding for Flashlist items
  },
});
