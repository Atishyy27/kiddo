import React, { useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SDUIDynamicCollection, SDUIDynamicCollectionItem } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { ProductCard } from '../ProductCard';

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
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>{component.title}</Text>
      <View style={styles.listContainer}>
        <FlashList
          horizontal
          data={component.items}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          estimatedItemSize={140}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContainer: {
    height: 220,
  },
  contentContainer: {
    paddingHorizontal: 8,
  },
});
