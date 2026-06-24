import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface FallbackProps {
  type: string;
}

export const UnknownComponentFallback: React.FC<FallbackProps> = ({ type }) => {
  // In production, this returns null to silently ignore unknown blocks.
  // In development, it visibly highlights the missing component to aid debugging.
  if (!__DEV__) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Unknown Component Type: {type}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#FFE5E5',
    borderColor: '#FF0000',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#D8000C',
    fontWeight: 'bold',
  },
});
