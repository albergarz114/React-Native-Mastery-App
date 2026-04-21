/**
 * Lesson 7: useCallback
 *
 * THE PROBLEM:
 *   Every time a component re-renders, every function defined inside it
 *   is recreated as a brand new object in memory.
 *
 *   This breaks React.memo on child components — even if the child is
 *   memoized, it re-renders because the function prop has a new reference.
 *
 * THE SOLUTION: useCallback
 *   Caches the function between renders. Returns the same reference
 *   unless dependencies change. React.memo then works correctly.
 *
 * useMemo vs useCallback:
 *   useMemo    → caches a VALUE    → useMemo(() => computeValue(), [deps])
 *   useCallback → caches a FUNCTION → useCallback(() => doSomething(), [deps])
 *
 * HOW TO SEE IT:
 *   1. Toggle useCallback OFF — press the counter, watch the child re-render count climb
 *   2. Toggle useCallback ON  — press the counter, child render count stays at 1
 */

import React, { useState, useCallback, memo, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// ─── Memoized Child ───────────────────────────────────────────────────────────
// React.memo means this child should ONLY re-render if its props change.
// But if the parent passes a new function reference every render,
// memo can't help — the prop IS different every time.

type ButtonProps = {
  onPress: () => void;
  renderCount: React.MutableRefObject<number>;
};

const ExpensiveButton = memo(({ onPress, renderCount }: ButtonProps) => {
  renderCount.current += 1;

  return (
    <View style={childStyles.container}>
      <Text style={childStyles.label}>Memoized Child Component</Text>
      <Text style={childStyles.count}>
        Re-render count: {renderCount.current}
      </Text>
      <TouchableOpacity style={childStyles.button} onPress={onPress}>
        <Text style={childStyles.buttonText}>Child Button</Text>
      </TouchableOpacity>
    </View>
  );
});

// ─── Parent ───────────────────────────────────────────────────────────────────

export default function UseCallbackScreen() {
  const [counter, setCounter] = useState(0);
  const [useCallbackOn, setUseCallbackOn] = useState(false);
  const childRenderCount = useRef(0);

  // Reset child render count when toggling so comparison is fair
  function handleToggle() {
    childRenderCount.current = 0;
    setUseCallbackOn(v => !v);
  }

  // ❌ Without useCallback: new function created on every render
  const withoutCallback = () => {
    setCounter(c => c + 1);
  };

  // ✅ With useCallback: same function reference across renders
  const withCallback = useCallback(() => {
    setCounter(c => c + 1);
  }, []); // empty deps — setCounter is stable, never needs to change

  const activeHandler = useCallbackOn ? withCallback : withoutCallback;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>useCallback</Text>
      <Text style={styles.subtitle}>
        React.memo only works if function props have a stable reference
      </Text>

      <View style={styles.toggle}>
        <Text style={styles.toggleLabel}>useCallback</Text>
        <TouchableOpacity
          style={[styles.toggleButton, useCallbackOn && styles.toggleButtonOn]}
          onPress={handleToggle}>
          <Text style={styles.toggleButtonText}>
            {useCallbackOn ? 'ON' : 'OFF'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Parent Counter</Text>
        <Text style={styles.counterValue}>{counter}</Text>
        <TouchableOpacity
          style={styles.counterButton}
          onPress={() => setCounter(c => c + 1)}>
          <Text style={styles.counterButtonText}>Increment Parent</Text>
        </TouchableOpacity>
        <Text style={styles.cardHint}>
          Each press re-renders the parent. Watch the child below.
        </Text>
      </View>

      <ExpensiveButton
        onPress={activeHandler}
        renderCount={childRenderCount}
      />

      <View style={styles.explanation}>
        <Text style={styles.explanationText}>
          {useCallbackOn
            ? '✅ useCallback ON — same function reference every render. Child stays memoized, only re-renders when its actual logic needs to change.'
            : '⚠️  useCallback OFF — new function created each render. React.memo sees a new prop reference and re-renders the child every time.'}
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 20,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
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
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  counterValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4f9eff',
    marginBottom: 12,
  },
  counterButton: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#444',
    marginBottom: 8,
  },
  counterButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  cardHint: {
    fontSize: 11,
    color: '#555',
  },
  explanation: {
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
  explanationText: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 20,
  },
});

const childStyles = StyleSheet.create({
  container: {
    backgroundColor: '#1a2a1a',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a4a2a',
  },
  label: {
    fontSize: 12,
    color: '#51cf66',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  count: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2a4a2a',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: '#51cf66',
    fontWeight: '600',
  },
});
