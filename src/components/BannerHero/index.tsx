import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SDUIBannerHero } from '../../mock-sdui/types';
import { useTheme } from '../../theme/ThemeContext';
import { dispatchAction } from '../../actions/dispatcher';
import { SDUIImage } from '../sdui/SDUIImage';

interface Props {
  component: SDUIBannerHero;
}

export const BannerHero: React.FC<Props> = React.memo(({ component }) => {
  const theme = useTheme();

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => {
        if (component.action) {
          dispatchAction(component.action);
        }
      }}
    >
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={StyleSheet.absoluteFill}>
          <SDUIImage uri={component.imageUrl} />
        </View>
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.text }]}>{component.title}</Text>
          <Text style={[styles.subtitle, { color: theme.secondary }]}>{component.subtitle}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
    justifyContent: 'flex-end',
    height: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 16,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
