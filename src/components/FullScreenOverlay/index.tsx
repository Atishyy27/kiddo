import React from 'react';
import { StyleSheet, View, Dimensions, ActivityIndicator } from 'react-native';
import LottieView from 'lottie-react-native';
import { SDUIFullScreenOverlay } from '../../mock-sdui/types';
import { useCachedLottie } from '../../hooks/useCachedLottie';

interface Props {
  component: SDUIFullScreenOverlay;
}

const { width, height } = Dimensions.get('window');

export const FullScreenOverlay: React.FC<Props> = React.memo(({ component }) => {
  const { localUri, error } = useCachedLottie(component.animation_url);

  if (error) {
    return null; // Fail gracefully if cache fails
  }

  return (
    <View style={styles.container} pointerEvents="none">
      {!localUri ? (
        <ActivityIndicator size="large" color="#ffffff" />
      ) : (
        <LottieView 
          source={{ uri: localUri }} 
          autoPlay 
          loop={false}
          style={styles.lottie}
        />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    height: height,
    zIndex: 9999,
    elevation: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: 200,
    height: 200,
  }
});
