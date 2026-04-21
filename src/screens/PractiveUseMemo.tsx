import React, { useState, useMemo } from 'react';
  import { View, Text, TouchableOpacity } from 'react-native';

  const ORDERS = Array.from({ length: 8_000 }, (_, i) => ({
    id: i,
    category: ['Electronics', 'Clothing', 'Food', 'Sports'][i % 4],
    amount: Math.floor(Math.random() * 500) + 1,
    returned: i % 7 === 0,
  }));

  export default function Dashboard() {
    const [category, setCategory] = useState('Electronics');
    const [darkMode, setDarkMode] = useState(false);

    const filtered = useMemo(() => ORDERS.filter(o => o.category === category), [category]);
    const total = useMemo(() => filtered.reduce((sum, o) => sum + o.amount, 0), [filtered]);
    const returns = useMemo(() => filtered.filter(o => o.returned).length, [filtered]);
    const avg = useMemo(() => Math.round(total / filtered.length), [total, filtered]);

    return (
      <View style={{ flex: 1, backgroundColor: darkMode ? '#000' : '#fff',
  padding: 24 }}>
        <TouchableOpacity onPress={() => setDarkMode(d => !d)}>
          <Text>Toggle Dark Mode</Text>
        </TouchableOpacity>

        <Text>Category: {category}</Text>
        <Text>Total Revenue: ${total}</Text>
        <Text>Returns: {returns}</Text>
        <Text>Avg Order: ${avg}</Text>

        {['Electronics', 'Clothing', 'Food', 'Sports'].map(cat => (
          <TouchableOpacity key={cat} onPress={() => setCategory(cat)}>
            <Text>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }