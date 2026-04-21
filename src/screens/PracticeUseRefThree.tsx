/**
 * useRef Challenge 3: Scroll to Position
 *3. Scroll to position   │ useRef holds a FlatList → call .scrollToIndex() on button press  
 * GOAL: Let the user type an item number (1–50) and press "Jump"
 *       to instantly scroll the FlatList to that item.
 *
 * YOUR TASK:
 *   1. Create a ref that can hold a FlatList instance
 *   2. Attach that ref to the FlatList
 *   3. In handleJump, use the ref to call scrollToIndex
 *
 * HINT: FlatList has a method: ref.current?.scrollToIndex({ index, animated: true })
 *       Index is 0-based, so subtract 1 from the user's input.
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ITEMS = Array.from({ length: 50 }, (_, i) => ({
  id: String(i + 1),
  label: `Item ${i + 1}`,
}));

export default function PracticeUseRefThree() {
  const [inputValue, setInputValue] = useState('');

  // TODO: create your ref here
  const listRef = useRef<FlatList>(null);

  function handleJump() {
    const index = parseInt(inputValue, 10) - 1;
    if (isNaN(index) || index < 0 || index >= ITEMS.length) return;

    // TODO: use the ref to scroll to `index`
      listRef.current?.scrollToIndex({index, animated: true})
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scroll to Position</Text>
      <Text style={styles.subtitle}>Type an item number (1–50) and jump to it</Text>

      <View style={styles.controls}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="Item number..."
          placeholderTextColor="#555"
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button} onPress={handleJump}>
          <Text style={styles.buttonText}>Jump</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        // TODO: attach your ref here
        data={ITEMS}
        keyExtractor={item => item.id}
        getItemLayout={(_, index) => ({
          length: 60,
          offset: 60 * index,
          index,
        })}
        ref={listRef}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.label}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 16,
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
    marginBottom: 16,
  },
  controls: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  button: {
    backgroundColor: '#4f9eff',
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  item: {
    height: 60,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1e1e1e',
    paddingHorizontal: 8,
  },
  itemText: {
    color: '#ccc',
    fontSize: 16,
  },
});
