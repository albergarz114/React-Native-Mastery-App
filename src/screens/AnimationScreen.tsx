import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

function busyJSThread() {
  // Simulates heavy JS work — like processing a large API response
  let sum = 0;
  for (let i = 0; i < 5_000_000; i++) {
    sum += Math.sqrt(i);
  }
  return sum;
}

function BouncingBall({ useNative }: { useNative: boolean }) {
  const position = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(position, {
          toValue: 250,
          duration: 800,
          useNativeDriver: useNative, // in the real world would be true
        }),
        Animated.timing(position, {
          toValue: 0,
          duration: 800,
          useNativeDriver: useNative, // in the real world would be true
        }),
      ]),
    );
    bounce.start();
    return () => bounce.stop();
  }, [position, useNative]);

  return (
    <Animated.View
      style={[
        styles.ball,
        { backgroundColor: useNative ? '#4caf50' : '#ff4d4d' },
        { transform: [{ translateX: position }] },
      ]}
    />
  );
}

export default function AnimationScreen() {
  const [jsThreadBusy, setJsThreadBusy] = useState(false);

  function handleBusyPress() {
    setJsThreadBusy(true);
    // Run heavy work 10 times with small gaps so you can see the freeze
    let count = 0;
    const run = () => {
      busyJSThread();
      count++;
      if (count < 10) {
        setTimeout(run, 100);
      } else {
        setJsThreadBusy(false);
      }
    };
    run();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Janky Animations</Text>

      {/* JS Driver Ball */}
      <View style={styles.section}>
        <Text style={styles.label}>
          ⚠️ JS Thread Driver{'\n'}
          <Text style={styles.sublabel}>Freezes when JS is busy</Text>
        </Text>
        <BouncingBall useNative={false} />
      </View>

      {/* Native Driver Ball */}
      <View style={styles.section}>
        <Text style={styles.label}>
          ✅ Native Driver{'\n'}
          <Text style={styles.sublabel}>Keeps running no matter what</Text>
        </Text>
        <BouncingBall useNative={true} />
      </View>

      {/* Busy button */}
      <TouchableOpacity
        style={[styles.button, jsThreadBusy && styles.buttonBusy]}
        onPress={handleBusyPress}
        disabled={jsThreadBusy}>
        <Text style={styles.buttonText}>
          {jsThreadBusy ? '🔥 JS Thread is busy...' : '💥 Hammer the JS Thread'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        Tap the button and watch which ball freezes
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 32,
  },
  section: {
    marginBottom: 40,
  },
  label: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 16,
  },
  sublabel: {
    color: '#888',
    fontSize: 13,
    fontWeight: 'normal',
  },
  ball: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  button: {
    backgroundColor: '#3a1f1f',
    borderWidth: 1,
    borderColor: '#ff4d4d',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonBusy: {
    backgroundColor: '#2a1a1a',
    borderColor: '#888',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  hint: {
    color: '#666',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 16,
  },
});
