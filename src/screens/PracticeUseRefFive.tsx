/**
 * useRef Challenge 5: Silent Counter / Flag
 * 5. Silent counter       │ useRef holds a count → mutate silently, flush to state only when needed
 *
 * GOAL: Track how many times the user has pressed a button WITHOUT
 *       causing a re-render on every press. Only re-render when the
 *       user explicitly asks to see the count.
 *
 * YOUR TASK:
 *   1. Store the press count in a ref (not state)
 *   2. On "Press Me" button press — increment the ref silently (no re-render)
 *   3. On "Show Count" button press — copy the ref value into state to display it
 *
 * HINT: If you used useState for the count, every press would re-render.
 *       A ref lets you count silently. State is only needed to trigger
 *       the display update when the user asks for it.
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function PracticeUseRefFive() {
  const [displayCount, setDisplayCount] = useState(0);

  // TODO: create a ref to silently track the number of presses
  const pressRef = useRef<number>(0);

  function handlePress() {
    // TODO: increment the ref — do NOT call setDisplayCount here
    pressRef.current += 1;
  }

  function handleShow() {
    // TODO: copy the ref value into displayCount state to trigger a re-render
    setDisplayCount(pressRef.current);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Silent Counter</Text>
      <Text style={styles.subtitle}>
        Press the button as many times as you want.{'\n'}
        The count only updates on screen when you ask for it.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Displayed Count</Text>
        <Text style={styles.value}>{displayCount}</Text>
        <Text style={styles.hint}>(may be behind actual presses)</Text>
      </View>

      <TouchableOpacity style={styles.pressButton} onPress={handlePress}>
        <Text style={styles.pressButtonText}>Press Me</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.showButton} onPress={handleShow}>
        <Text style={styles.showButtonText}>Show Count</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  label: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#4f9eff',
  },
  hint: {
    fontSize: 11,
    color: '#555',
    marginTop: 4,
  },
  pressButton: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 48,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#444',
  },
  pressButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  showButton: {
    backgroundColor: '#4f9eff',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 48,
  },
  showButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
