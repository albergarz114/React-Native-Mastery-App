import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// Simulate 10,000 products — like a real catalog or dashboard dataset
const ALL_PRODUCTS = Array.from({ length: 10_000 }, (_, i) => ({
  id: i,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 1000) + 1,
  category: ['Electronics', 'Clothing', 'Food', 'Sports'][i % 4],
}));

// Intentionally slow filter — mimics real-world heavy data processing
// (e.g. sorting + filtering a large API response, computing totals, etc.)
function expensiveFilter(query: string) {
  // Artificial slowdown so you can feel the difference
  const start = Date.now();
  while (Date.now() - start < 100) {} // block for 100ms

  if (!query) return ALL_PRODUCTS.slice(0, 50);
  return ALL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 50);
}

export default function ExpensiveComputationScreen() {
  const [query, setQuery] = useState('');
  const [useMemoEnabled, setUseMemoEnabled] = useState(false);

  // useRef doesn't trigger re-renders — safe to increment every render
  const renderCount = useRef(0);
  renderCount.current += 1;

  // BAD: runs expensiveFilter on EVERY render, even unrelated ones
  const withoutMemo = expensiveFilter(query);

  // GOOD: only recomputes when `query` actually changes
  // In a real app: filtering 10k rows, sorting, aggregating totals, etc.
  const withMemo = useMemo(() => expensiveFilter(query), [query]);

  const results = useMemoEnabled ? withMemo : withoutMemo;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Expensive Computation</Text>

      {/* Toggle */}
      <TouchableOpacity
        style={[styles.toggle, useMemoEnabled && styles.toggleOn]}
        onPress={() => setUseMemoEnabled(v => !v)}>
        <Text style={styles.toggleText}>
          {useMemoEnabled ? '✅ useMemo ON' : '⚠️  useMemo OFF'}
        </Text>
        <Text style={styles.toggleSub}>
          {useMemoEnabled
            ? 'Result cached — only recomputes when query changes'
            : 'Recomputes on every render — even unrelated state changes'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.renderCount}>Renders: {renderCount.current}</Text>

      {/* Search input */}
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Search products..."
        placeholderTextColor="#555"
      />

      <Text style={styles.resultCount}>
        Showing {results.length} of {ALL_PRODUCTS.length.toLocaleString()} products
      </Text>

      {/* Results list */}
      <FlatList
        data={results}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productCategory}>{item.category}</Text>
            </View>
            <Text style={styles.productPrice}>${item.price}</Text>
          </View>
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  toggle: {
    backgroundColor: '#2a1a1a',
    borderWidth: 1,
    borderColor: '#ff4d4d',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  toggleOn: {
    backgroundColor: '#1a2a1a',
    borderColor: '#4caf50',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 4,
  },
  toggleSub: {
    color: '#aaa',
    fontSize: 12,
  },
  renderCount: {
    color: '#888',
    fontSize: 12,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  resultCount: {
    color: '#666',
    fontSize: 12,
    marginBottom: 10,
  },
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1e1e1e',
  },
  productName: {
    color: '#fff',
    fontSize: 14,
  },
  productCategory: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  productPrice: {
    color: '#4f9eff',
    fontWeight: '600',
    fontSize: 14,
  },
});
