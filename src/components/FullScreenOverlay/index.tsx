import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Dimensions, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import { SDUIFullScreenOverlay } from '../../mock-sdui/types';
import { useCachedLottie } from '../../hooks/useCachedLottie';

interface Props {
  component: SDUIFullScreenOverlay;
}

const { width, height } = Dimensions.get('window');

export const FullScreenOverlay: React.FC<Props> = React.memo(({ component }) => {
  const { localUri, error } = useCachedLottie(component.animation_url);
  const opacity = useRef(new Animated.Value(0)).current;
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (localUri && !isFinished) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [localUri, opacity, isFinished]);

  const handleAnimationFinish = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setIsFinished(true);
    });
  };

  if (error || isFinished || !localUri) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, { opacity }]} pointerEvents="none">
      <LottieView 
        source={{ uri: localUri }} 
        autoPlay 
        loop={false}
        onAnimationFinish={handleAnimationFinish}
        style={styles.lottie}
        resizeMode="cover"
      />
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    height: height,
    top: 0,
    left: 0,
    zIndex: 9999,
    elevation: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: '100%',
    height: '100%',
  }
});
