import './wdyr';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, StatusBar, Animated, Dimensions, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SDUIRenderer } from './src/components/sdui/SDUIRenderer';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { CampaignProvider } from './src/campaign/CampaignProvider';
import { SDUIPagePayloadSchema } from './src/mock-sdui/schema';
import { FloatingCart } from './src/components/FloatingCart';
import { useConfettiStore } from './src/store/confettiStore';
import { FullScreenOverlay } from './src/components/FullScreenOverlay';
import ConfettiCannon from 'react-native-confetti-cannon';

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
  const confettiFire = useConfettiStore(state => state.fire);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const driftAnim = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get('window');

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(driftAnim, { toValue: 5, duration: 20000, useNativeDriver: true }),
        Animated.timing(driftAnim, { toValue: 0, duration: 20000, useNativeDriver: true })
      ])
    ).start();
  }, [driftAnim]);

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

  useEffect(() => {
    console.group("Campaign");
    console.log("Campaign :", payload.campaign.name);
    console.log("Theme :", payload.theme.primary);
    console.log("Components :", payload.components.length);
    console.groupEnd();
    
    // Smooth transition fade-in when campaign changes
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350, // Premium max duration
      useNativeDriver: true,
    }).start();
  }, [payload, fadeAnim]);

  const overlays = useMemo(() => payload.components.filter(c => c.type === 'FULL_SCREEN_OVERLAY'), [payload.components]);
  const mainComponents = useMemo(() => payload.components.filter(c => c.type !== 'FULL_SCREEN_OVERLAY'), [payload.components]);

  const bgPattern = activePayloadKey === 'back_to_school' 
    ? 'https://www.transparenttextures.com/patterns/notebook.png' 
    : activePayloadKey === 'summer_playhouse' 
    ? 'https://www.transparenttextures.com/patterns/cubes.png' 
    : 'https://www.transparenttextures.com/patterns/stardust.png';

  return (
    <SafeAreaProvider>
      <ThemeProvider key={`theme-${activePayloadKey}`} theme={payload.theme}>
        <CampaignProvider key={`campaign-${activePayloadKey}`} initialCampaign={payload.campaign}>
          <SafeAreaView style={{ flex: 1, backgroundColor: payload.theme.background }} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={payload.theme.background} />
            {__DEV__ && (
              <View style={styles.devPanel}>
                <Text style={styles.devTitle}>DEV PANEL</Text>
                <View style={styles.devRow}>
                  {['back_to_school', 'summer_playhouse', 'mystery_gift_carnival'].map((key) => {
                    const isActive = activePayloadKey === key;
                    const scale = isActive ? 1.05 : 1;
                    return (
                      <TouchableOpacity 
                        key={key}
                        style={[styles.devButton, isActive && styles.devButtonActive, { transform: [{ scale }] }]}
                        onPress={() => setActivePayloadKey(key as PayloadKey)}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.devButtonText, isActive && styles.devButtonTextActive]}>
                          {key === 'back_to_school' ? 'School' : key === 'summer_playhouse' ? 'Summer' : 'Mystery'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
            
            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
              {/* Atmospheric Background */}
              <Animated.View style={[StyleSheet.absoluteFill, { opacity: 0.02, transform: [{ translateY: driftAnim }] }]} pointerEvents="none">
                <Image source={{ uri: bgPattern }} style={{ flex: 1 }} resizeMode="repeat" />
              </Animated.View>

              <SDUIRenderer components={mainComponents} />
              <FloatingCart />
              
              {overlays.map(c => (
                <FullScreenOverlay key={c.id} component={c as any} />
              ))}

              {confettiFire > 0 && (
                <View style={StyleSheet.absoluteFill} pointerEvents="none">
                  <ConfettiCannon
                    key={confettiFire}
                    count={100}
                    origin={{ x: width / 2, y: -20 }}
                    explosionSpeed={300}
                    fallSpeed={2500}
                    fadeOut
                  />
                </View>
              )}
            </Animated.View>
          </SafeAreaView>
        </CampaignProvider>
      </ThemeProvider>
    </SafeAreaProvider>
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
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  devButtonActive: {
    backgroundColor: '#000',
    borderColor: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  devButtonText: {
    color: '#4A5568',
    fontSize: 12,
    fontWeight: '700',
  },
  devButtonTextActive: {
    color: '#fff',
  }
});
