import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

// This child component receives a name prop that NEVER changes
// But watch how many times it renders...
const ExpensiveChild = React.memo(function({ name }: { name: string }) {
  const renderCount = React.useRef(0);
  renderCount.current += 1;

  return (
    <View style={styles.child}>
      <Text style={styles.childName}>{name}</Text>
      <Text style={styles.renderCount}>
        Rendered: {renderCount.current}x
      </Text>
    </View>
  );
});

export default function ReRenderHellScreen() {
  const [counter, setCounter] = useState(0);

  // Counter increments every second — simulates real app state changes
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Re-render Hell</Text>

      <View style={styles.counterBox}>
        <Text style={styles.counterLabel}>Parent state changing:</Text>
        <Text style={styles.counter}>{counter}</Text>
      </View>

      <Text style={styles.warning}>
        ⚠️ These children never change — but watch their render count go up every second
      </Text>

      {Array.from({ length: 20 }, (_, i) => (
        <ExpensiveChild key={i} name={`Component ${i + 1}`} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#0f0f0f',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  counterBox: {
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counterLabel: {
    color: '#aaa',
    fontSize: 14,
  },
  counter: {
    color: '#ff4d4d',
    fontSize: 28,
    fontWeight: 'bold',
  },
  warning: {
    color: '#f0a500',
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 20,
  },
  child: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  childName: {
    color: '#fff',
    fontSize: 14,
  },
  renderCount: {
    color: '#ff4d4d',
    fontSize: 14,
    fontWeight: '600',
  },
});
