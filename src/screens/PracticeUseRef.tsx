// Code challenge 
// 1. Auto-focus           │ useRef holds a DOM element → call .focus() imperatively 

import React, { useState, useRef, useEffect } from 'react';                                                 
  import { View, Text, TextInput, StyleSheet } from 'react-native';                      

  export default function SearchScreen() {                                                 
    const [query, setQuery] = useState('');
     // Code Challenge: 1. Auto-focus an input                                                                                       
    // TODO: auto-focus the input when screen loads
    // Step1 
    const inputRef = useRef<TextInput>(null);    
    
    // Step 2-> useEffect
    useEffect(() => {
        inputRef.current?.focus();
    }, []);  
   
    return (                                                                               
      <View style={styles.container}>                                                    
        <Text style={styles.heading}>Search Products</Text>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}                                                          
          placeholder="Search..."
          placeholderTextColor="#555"
          ref={inputRef}                                                      
        />                                                                               
        <Text style={styles.result}>You typed: {query}</Text>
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
    result: { color: '#aaa', marginTop: 12 },
  });                           