import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, useWindowDimensions, FlatList, TouchableOpacity, Animated } from 'react-native';
import { SDUIBannerCarousel, SDUIBannerCarouselItem } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { dispatchAction } from '../../actions/dispatcher';
import { SDUIImage } from '../sdui/SDUIImage';

interface Props {
  component: SDUIBannerCarousel;
}

export const BannerCarousel: React.FC<Props> = React.memo(({ component }) => {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  const itemWidth = width - 32;
  const snapInterval = itemWidth + 12;

  useEffect(() => {
    if (!component.banners || component.banners.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % component.banners.length;
        flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
        return nextIndex;
      });
    }, 4000);
    
    return () => clearInterval(interval);
  }, [component.banners]);

  const onMomentumScrollEnd = (event: any) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / snapInterval);
    setCurrentIndex(newIndex);
  };

  const renderItem = ({ item }: { item: SDUIBannerCarouselItem }) => {
    const hasOverlay = item.title || item.subtitle || item.ctaText;

    return (
      <TouchableOpacity 
        activeOpacity={0.9}
        onPress={() => {
          if (item.action) {
            dispatchAction(item.action);
          }
        }}
        style={{ width: itemWidth }}
      >
        <View style={[styles.slide, { backgroundColor: theme.background }]}>
          <SDUIImage uri={item.imageUrl} />
          {hasOverlay && (
            <View style={styles.overlay}>
              <View style={styles.textContainer}>
                {!!item.title && <Text style={styles.title} numberOfLines={2}>{item.title}</Text>}
                {!!item.subtitle && <Text style={styles.subtitle} numberOfLines={1}>{item.subtitle}</Text>}
              </View>
              {!!item.ctaText && (
                <View style={[styles.ctaButton, { backgroundColor: theme.primary }]}>
                  <Text style={styles.ctaText}>{item.ctaText}</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  if (!component.banners || component.banners.length === 0) return null;

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={component.banners}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false } // width animation cannot use native driver
        )}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: snapInterval,
          offset: snapInterval * index,
          index,
        })}
      />
      <View style={styles.indicatorContainer}>
        {component.banners.map((_, index) => {
          const inputRange = [
            (index - 1) * snapInterval,
            index * snapInterval,
            (index + 1) * snapInterval
          ];
          const indicatorWidth = scrollX.interpolate({
            inputRange,
            outputRange: [6, 16, 6],
            extrapolate: 'clamp'
          });
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp'
          });
          return (
            <Animated.View
              key={index}
              style={[
                styles.indicator,
                { 
                  backgroundColor: theme.primary,
                  width: indicatorWidth,
                  opacity
                }
              ]}
            />
          );
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
    marginTop: 20,
    marginBottom: 16,
  },
  slide: {
    height: 180,
    borderRadius: 20, // Premium rounded corners
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 0, // Remove border
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // Solid overlay, no gradient
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  textContainer: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    color: '#FFF',
    fontSize: 24, // Larger title
    fontWeight: '800',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#F8F9FA',
    fontSize: 15,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  ctaButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100, // Pill shaped CTA
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  ctaText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 4,
  },
});
