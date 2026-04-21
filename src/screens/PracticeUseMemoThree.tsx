import React, { useState, useMemo } from 'react';
  import { View, Text, TouchableOpacity } from 'react-native';

  const MOVIES = Array.from({ length: 6_000 }, (_, i) => ({
    id: i,
    title: `Movie ${i + 1}`,
    genre: ['Action', 'Comedy', 'Drama', 'Horror'][i % 4],
    ticketsSold: Math.floor(Math.random() * 500) + 1,
    revenue: Math.floor(Math.random() * 10_000) + 100,
  }));

  export default function MovieDashboard() {
    const [genre, setGenre] = useState('Action');
    const [darkMode, setDarkMode] = useState(false);

    const filtered = useMemo(() => MOVIES.filter(m => m.genre === genre), [genre]);
    const totalTickets = useMemo(() => filtered.reduce((sum, m) => sum + m.ticketsSold, 0), [filtered]);
    const totalRevenue = useMemo(() => filtered.reduce((sum, m) => sum + m.revenue, 0), [filtered]);
    const avgRevenue = useMemo(() => Math.round(totalRevenue / filtered.length), [totalRevenue, filtered]);

    return (
      <View style={{ flex: 1, backgroundColor: darkMode ? '#000' : '#fff',
  padding: 24 }}>
        <TouchableOpacity onPress={() => setDarkMode(d => !d)}>
          <Text>Toggle Dark Mode</Text>
        </TouchableOpacity>

        <Text>Genre: {genre}</Text>
        <Text>Total Tickets Sold: {totalTickets}</Text>
        <Text>Total Revenue: ${totalRevenue}</Text>
        <Text>Avg Revenue per Movie: ${avgRevenue}</Text>

        {['Action', 'Comedy', 'Drama', 'Horror'].map(g => (
          <TouchableOpacity key={g} onPress={() => setGenre(g)}>
            <Text>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }