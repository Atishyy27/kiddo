import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  children: ReactNode;
  fallbackId?: string;
}

interface State {
  hasError: boolean;
}

export class SDUIErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // In production, send this error to a logging service like Sentry or Datadog
    console.error(`SDUI Block Error [${this.props.fallbackId}]:`, error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // In production, render nothing so the rest of the feed works normally
      if (!__DEV__) return null;
      
      // In development, show a visual indicator of the crash
      return (
        <View style={styles.container}>
          <Text style={styles.text}>Error rendering block: {this.props.fallbackId}</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFE5E5',
    borderColor: '#FF0000',
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 8,
  },
  text: {
    color: '#D8000C',
    fontWeight: 'bold',
  },
});
