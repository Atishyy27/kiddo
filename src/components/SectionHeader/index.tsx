import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { dispatchAction } from '../../actions/dispatcher';
import { SDUIAction } from '../../mock-sdui/types';

interface Props {
  title: string;
  subtitle?: string;
  viewAllAction?: SDUIAction;
}

export const SectionHeader: React.FC<Props> = React.memo(({ title, subtitle, viewAllAction }) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        {!!subtitle && (
          <Text style={[styles.subtitle, { color: '#666' }]}>{subtitle}</Text>
        )}
      </View>
      {!!viewAllAction && (
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => dispatchAction(viewAllAction)}
          activeOpacity={0.7}
        >
          <Text style={[styles.actionText, { color: theme.primary }]}>View All</Text>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', // Changed from flex-end for perfect alignment
    paddingHorizontal: 20, // Match internal card padding
    marginBottom: 16,
  },
  textContainer: {
    flex: 1,
    paddingRight: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20, // Larger title
    fontWeight: '800', // Premium weight (max 800)
    letterSpacing: -0.5,
    lineHeight: 24, // Consistent rhythm
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
    fontWeight: '600',
    color: '#718096',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100, // Pill shaped view all
    backgroundColor: '#F4F6F8', // Subtle background
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
