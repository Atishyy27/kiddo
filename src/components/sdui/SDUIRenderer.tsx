import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
// We use FlashList to ensure 60fps rendering of deeply nested SDUI components
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { SDUIFactory } from './SDUIFactory';
import type { SDUIComponent } from '../../mock-sdui/types';

interface SDUIRendererProps {
  components: SDUIComponent[];
  contentContainerStyle?: object;
}

export const SDUIRenderer: React.FC<SDUIRendererProps> = ({ 
  components,
  contentContainerStyle 
}) => {
  if (__DEV__) {
    console.group('[SDUI] Rendering Payload');
    let productCount = 0;
    components.forEach((component, index) => {
      console.log(`${index + 1}. ${component.type}`, component.id);
      if (component.type === 'PRODUCT_GRID_2X2') productCount += (component as any).products?.length || 0;
      if (component.type === 'DYNAMIC_COLLECTION') productCount += (component as any).items?.length || 0;
    });
    console.log(`Rendered ${productCount} products`);
    console.groupEnd();
  }

  const renderItem = useCallback(({ item }: ListRenderItemInfo<SDUIComponent>) => {
    return <SDUIFactory component={item} />;
  }, []);

  const keyExtractor = useCallback((item: SDUIComponent) => {
    return item.id;
  }, []);

  // Performance Optimization: Provide specific types so FlashList can pool views effectively
  const getItemType = useCallback((item: SDUIComponent) => {
    return item.type;
  }, []);

  // Performance Optimization: Provide accurate estimated sizes so FlashList doesn't jitter
  const overrideItemLayout = useCallback((layout: any, item: SDUIComponent) => {
    switch (item.type) {
      case 'BANNER_HERO':
        layout.size = 200; // Expected vertical height
        break;
      case 'BANNER_CAROUSEL':
        layout.size = 220;
        break;
      case 'PRODUCT_GRID_2X2':
        layout.size = 350;
        break;
      case 'DYNAMIC_COLLECTION':
        layout.size = 250;
        break;
      case 'FULL_SCREEN_OVERLAY':
        layout.size = 0; // Overlays are absolutely positioned and don't take vertical space
        break;
      default:
        layout.size = 100;
        break;
    }
  }, []);

  if (!components || components.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <FlashList
        data={components}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemType={getItemType}
        overrideItemLayout={overrideItemLayout}
        estimatedItemSize={200}
        contentContainerStyle={contentContainerStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
});
