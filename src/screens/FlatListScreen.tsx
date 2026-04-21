import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ITEM_HEIGHT = 70;
const DATA = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  title: `Item ${i + 1}`,
  subtitle: `This is the description for item ${i + 1}`,
}));

function ListItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.item}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemSubtitle}>{subtitle}</Text>
    </View>
  );
}

export default function FlatListScreen() {
  const [optimized, setOptimized] = useState(false);

  return (
    <View style={styles.container}>
      {/* Toggle button */}
      <TouchableOpacity
        style={[styles.toggle, optimized ? styles.toggleOn : styles.toggleOff]}
        onPress={() => setOptimized(prev => !prev)}>
        <Text style={styles.toggleText}>
          {optimized ? '✅ Optimized' : '⚠️ Unoptimized'} — tap to switch
        </Text>
      </TouchableOpacity>

      {/* Info box */}
      <View style={styles.infoBox}>
        {optimized ? (
          <>
            <Text style={styles.infoTitle}>Optimizations ON:</Text>
            <Text style={styles.infoText}>• getItemLayout — skips dynamic height measurement</Text>
            <Text style={styles.infoText}>• removeClippedSubviews — unmounts off-screen items</Text>
            <Text style={styles.infoText}>• maxToRenderPerBatch: 10</Text>
            <Text style={styles.infoText}>• windowSize: 5</Text>
            <Text style={styles.infoText}>• initialNumToRender: 10</Text>
          </>
        ) : (
          <>
            <Text style={styles.infoTitle}>No Optimizations:</Text>
            <Text style={styles.infoText}>• No getItemLayout — measures every item dynamically</Text>
            <Text style={styles.infoText}>• All items kept in memory</Text>
            <Text style={styles.infoText}>• Renders too many items at once</Text>
          </>
        )}
      </View>

      {/* The list */}
      {optimized ? (
        <FlatList
          data={DATA}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ListItem title={item.title} subtitle={item.subtitle} />
          )}
          // Tells RN the exact height of each item — skips expensive measurement
          getItemLayout={(_, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          // Unmounts items that are far off screen — saves memory
          removeClippedSubviews={true}
          // How many items to render per JS batch
          maxToRenderPerBatch={10}
          // How many screen-heights of items to keep rendered
          windowSize={5}
          // How many items to render on first load
          initialNumToRender={10}
        />
      ) : (
        <FlatList
          data={DATA}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ListItem title={item.title} subtitle={item.subtitle} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  toggle: {
    margin: 12,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  toggleOff: {
    backgroundColor: '#3a1f1f',
    borderWidth: 1,
    borderColor: '#ff4d4d',
  },
  toggleOn: {
    backgroundColor: '#1a3a1f',
    borderWidth: 1,
    borderColor: '#4caf50',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  infoBox: {
    marginHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 12,
  },
  infoTitle: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 13,
  },
  infoText: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 2,
  },
  item: {
    height: ITEM_HEIGHT,
    backgroundColor: '#1e1e1e',
    marginHorizontal: 12,
    marginBottom: 6,
    borderRadius: 8,
    padding: 12,
    justifyContent: 'center',
  },
  itemTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  itemSubtitle: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
});
