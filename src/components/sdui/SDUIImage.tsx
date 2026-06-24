import React from 'react';
import { StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Image, ImageProps } from 'expo-image';

interface SDUIImageProps extends Omit<ImageProps, 'source'> {
  uri: string;
  style?: StyleProp<ViewStyle>;
}

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export const SDUIImage: React.FC<SDUIImageProps> = React.memo(({ uri, style, ...props }) => {
  return (
    <Image
      style={[styles.image, style]}
      source={uri}
      placeholder={blurhash}
      contentFit="cover"
      transition={200}
      {...props}
    />
  );
});

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});
