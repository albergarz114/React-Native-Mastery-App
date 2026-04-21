/**
 * useRef Challenge 4: Track Previous Value
 *4. Track previous value │ useRef holds a plain value → useEffect captures it after each render 
 * GOAL: Display the current AND previous value of a counter.
 *       The previous value should update only when the counter changes,
 *       but updating it must NOT trigger a re-render.
 *
 * YOUR TASK:
 *   1. Create a ref to store the previous counter value
 *   2. Use useEffect to update the ref AFTER each render
 *   3. Display both current and previous values
 *
 * HINT: refs don't trigger re-renders when you change them —
 *       that's exactly why they're the right tool here.
 *       useEffect runs after the render, so the ref update
 *       happens after the new value is already on screen.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function PracticeUseRefFour() {
  const [count, setCount] = useState(0);

  // TODO: create a ref to hold the previous count value
  const prevRef = useRef<number>(0);

  // TODO: use useEffect to store the current count in the ref
  //       AFTER each render (so it captures the "old" value next time)

  useEffect(() => {
    prevRef.current = count;
  }, [count]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Track Previous Value</Text>
      <Text style={styles.subtitle}>
        Refs let you remember values across renders without causing re-renders
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Current</Text>
        {/* Display current count */}
        <Text style={styles.value}>{count}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Previous</Text>
        {/* TODO: display the previous count from your ref */}
        <Text style={styles.value}>{prevRef.current}</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={() => setCount(c => c - 1)}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCount(c => c + 1)}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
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
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  value: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4f9eff',
  },
  buttons: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  button: {
    backgroundColor: '#4f9eff',
    borderRadius: 12,
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
});
