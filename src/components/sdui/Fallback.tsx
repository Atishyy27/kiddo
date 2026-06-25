import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const UnknownComponentFallback: React.FC<{ type: string }> = ({ type }) => {
  // In production, this returns null to silently ignore unknown blocks.
  // In development, it visibly highlights the missing component to aid debugging.
  if (!__DEV__) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>[SDUI]</Text>
      <Text style={styles.text}>Ignored component:</Text>
      <Text style={styles.text}>{type}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#FFFBEA', // Light yellow
    borderColor: '#FFC107',     // Amber warning
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#856404', // Dark yellow/brown
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
  },
  text: {
    color: '#856404',
    fontSize: 12,
  },
});
