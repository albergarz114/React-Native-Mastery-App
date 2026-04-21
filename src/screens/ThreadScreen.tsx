/**
 * Lesson 6: JS Thread vs UI Thread
 *
 * React Native runs on TWO threads:
 *
 * ┌─────────────────────┐     ┌─────────────────────┐
 * │     JS Thread       │     │     UI Thread       │
 * │                     │     │                     │
 * │ - Your React code   │     │ - Draws the screen  │
 * │ - State updates     │     │ - Handles gestures  │
 * │ - Business logic    │     │ - Runs animations   │
 * │ - API calls         │     │   (if native driver)│
 * └─────────────────────┘     └─────────────────────┘
 *          │                           │
 *          └──── Bridge (slow) ────────┘
 *
 * PROBLEM: If the JS thread is busy (heavy computation, big state update),
 * it can't send animation updates across the bridge → animation freezes.
 *
 * SOLUTION: useNativeDriver: true
 * Moves the animation entirely to the UI thread.
 * JS thread being busy no longer affects it.
 *
 * HOW TO SEE IT:
 *   1. Press "Block JS Thread" — watch the spinning ball freeze
 *   2. Toggle "Use Native Driver" ON, press block again — ball keeps spinning
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
  Easing,
} from 'react-native';

function blockJSThread(ms: number) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    // busy-wait — completely freezes the JS thread
  }
}

export default function ThreadScreen() {
  const [useNative, setUseNative] = useState(false);
  const [isBlocking, setIsBlocking] = useState(false);
  const rotation = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    startAnimation();
    return () => animationRef.current?.stop();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useNative]);

  function startAnimation() {
    animationRef.current?.stop();
    rotation.setValue(0);

    animationRef.current = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: useNative,
      }),
    );
    animationRef.current.start();
  }

  function handleBlock() {
    setIsBlocking(true);
    // Let the UI update before blocking
    setTimeout(() => {
      blockJSThread(2000);
      setIsBlocking(false);
    }, 100);
  }

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>JS Thread vs UI Thread</Text>

      <View style={styles.threadDiagram}>
        <View style={styles.threadBox}>
          <Text style={styles.threadLabel}>JS Thread</Text>
          <Text style={styles.threadDesc}>Your React code{'\n'}State, logic, API calls</Text>
          <View style={[styles.threadStatus, isBlocking && styles.threadBusy]}>
            <Text style={styles.threadStatusText}>
              {isBlocking ? '🔴 BUSY' : '🟢 FREE'}
            </Text>
          </View>
        </View>
        <View style={styles.threadBox}>
          <Text style={styles.threadLabel}>UI Thread</Text>
          <Text style={styles.threadDesc}>Draws screen{'\n'}Gestures, animations</Text>
          <View style={styles.threadStatus}>
            <Text style={styles.threadStatusText}>🟢 FREE</Text>
          </View>
        </View>
      </View>

      <View style={styles.ballContainer}>
        <Animated.View style={[styles.ball, { transform: [{ rotate: spin }] }]}>
          <View style={styles.ballDot} />
        </Animated.View>
        <Text style={styles.ballLabel}>
          {useNative ? 'Running on UI Thread' : 'Running on JS Thread'}
        </Text>
      </View>

      <View style={styles.toggle}>
        <Text style={styles.toggleLabel}>Use Native Driver</Text>
        <TouchableOpacity
          style={[styles.toggleButton, useNative && styles.toggleButtonOn]}
          onPress={() => setUseNative(v => !v)}>
          <Text style={styles.toggleButtonText}>{useNative ? 'ON' : 'OFF'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.blockButton, isBlocking && styles.blockButtonActive]}
        onPress={handleBlock}
        disabled={isBlocking}>
        <Text style={styles.blockButtonText}>
          {isBlocking ? 'Blocking JS for 2s...' : 'Block JS Thread (2s)'}
        </Text>
      </TouchableOpacity>

      <View style={styles.explanation}>
        <Text style={styles.explanationText}>
          {useNative
            ? '✅ Native driver ON — animation lives on the UI thread. JS being busy cannot touch it.'
            : '⚠️  Native driver OFF — animation depends on JS thread. Block JS = freeze animation.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  threadDiagram: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  threadBox: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  threadLabel: {
    color: '#4f9eff',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
  },
  threadDesc: {
    color: '#888',
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 8,
  },
  threadStatus: {
    backgroundColor: '#0f0f0f',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  threadBusy: {
    backgroundColor: '#3a1a1a',
  },
  threadStatusText: {
    fontSize: 12,
    color: '#fff',
  },
  ballContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  ball: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#4f9eff',
    borderTopColor: 'transparent',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 8,
  },
  ballDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4f9eff',
    marginTop: 4,
  },
  ballLabel: {
    color: '#888',
    fontSize: 12,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  toggleLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  toggleButton: {
    backgroundColor: '#333',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  toggleButtonOn: {
    backgroundColor: '#4f9eff',
  },
  toggleButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  blockButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  blockButtonActive: {
    backgroundColor: '#7a3030',
  },
  blockButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  explanation: {
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 14,
  },
  explanationText: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 20,
  },
});
