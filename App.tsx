import React, { useState, useMemo } from 'react';
import { View, StyleSheet, SafeAreaView, Text, TouchableOpacity } from 'react-native';
import { SDUIRenderer } from './src/components/sdui/SDUIRenderer';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { CampaignProvider } from './src/campaign/CampaignProvider';
import { SDUIPagePayloadSchema } from './src/mock-sdui/schema';
import { CartBadge } from './src/components/CartBadge';

// Static imports to bypass Metro bundler dynamic require issues
import backToSchoolPayload from './src/mock-sdui/payloads/back_to_school.json';
import summerPlayhousePayload from './src/mock-sdui/payloads/summer_playhouse.json';
import mysteryGiftCarnivalPayload from './src/mock-sdui/payloads/mystery_gift_carnival.json';

const PAYLOADS = {
  'back_to_school': backToSchoolPayload,
  'summer_playhouse': summerPlayhousePayload,
  'mystery_gift_carnival': mysteryGiftCarnivalPayload,
};

type PayloadKey = keyof typeof PAYLOADS;

export default function App() {
  const [activePayloadKey, setActivePayloadKey] = useState<PayloadKey>('back_to_school');
  const [retryCount, setRetryCount] = useState(0);

  const payloadResult = useMemo(() => {
    // Artificial dependency on retryCount just to force re-evaluation if needed
    const rawPayload = PAYLOADS[activePayloadKey];
    return SDUIPagePayloadSchema.safeParse(rawPayload);
  }, [activePayloadKey, retryCount]);

  if (!payloadResult.success) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]}>
        <Text style={styles.errorTitle}>Malformed Payload</Text>
        <Text style={styles.errorMsg}>The payload failed schema validation.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => setRetryCount(c => c + 1)}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const payload = payloadResult.data;

  return (
    <ThemeProvider theme={payload.theme}>
      <CampaignProvider initialCampaign={payload.campaign}>
        <SafeAreaView style={{ flex: 1, backgroundColor: payload.theme.background }}>
          {__DEV__ && (
            <View style={styles.devPanel}>
              <Text style={styles.devTitle}>DEV PANEL</Text>
              <View style={styles.devRow}>
                <TouchableOpacity 
                  style={[styles.devButton, activePayloadKey === 'back_to_school' && styles.devButtonActive]}
                  onPress={() => setActivePayloadKey('back_to_school')}
                >
                  <Text style={styles.devButtonText}>Back To School</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.devButton, activePayloadKey === 'summer_playhouse' && styles.devButtonActive]}
                  onPress={() => setActivePayloadKey('summer_playhouse')}
                >
                  <Text style={styles.devButtonText}>Summer Playhouse</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.devButton, activePayloadKey === 'mystery_gift_carnival' && styles.devButtonActive]}
                  onPress={() => setActivePayloadKey('mystery_gift_carnival')}
                >
                  <Text style={styles.devButtonText}>Mystery Carnival</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          
          <View style={styles.container}>
            <CartBadge />
            <SDUIRenderer components={payload.components} />
          </View>
        </SafeAreaView>
      </CampaignProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D8000C',
    marginBottom: 8,
  },
  errorMsg: {
    fontSize: 14,
    color: '#333',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  devPanel: {
    backgroundColor: '#333',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
  },
  devTitle: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  devRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  devButton: {
    backgroundColor: '#555',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  devButtonActive: {
    backgroundColor: '#4CAF50',
  },
  devButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  }
});
