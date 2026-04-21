// Code Challenge: 
// 2. Debounce             │ useRef holds a timer ID → clearTimeout on each keystroke   

import React, { useState, useEffect, useRef } from 'react';
  import { View, Text, TextInput, StyleSheet } from 'react-native';

  export default function AutoSaveForm() {
    const [name, setName] = useState('');
    const [saved, setSaved] = useState('');
    
// Code challenge: 2. Debounce with a timer
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Cancel the previous timer before starting a new one
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setSaved(name);
      console.log('Auto-saved:', name);
    }, 1000);
  }, [name]);

    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Edit Profile</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name..."
          placeholderTextColor="#555"
        />
        <Text style={styles.saved}>
          {saved ? `✅ Saved: ${saved}` : 'Not saved yet'}
        </Text>
      </View>
    );
  }

  const styles = StyleSheet.create({                                                       
    container: { flex: 1, backgroundColor: '#0f0f0f', padding: 24 },
    heading: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 16 },        
    input: {                                                                               
      backgroundColor: '#1e1e1e',
      color: '#fff',                                                                       
      borderRadius: 8,                                                                     
      padding: 12,
      fontSize: 15,                                                                        
      borderWidth: 1,                                                                    
      borderColor: '#333',
    },
    saved: { color: '#4caf50', marginTop: 12 },
  });