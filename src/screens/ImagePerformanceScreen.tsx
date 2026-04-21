/**
 * Lesson 5: Image Performance
 *
 * PROBLEM: The default React Native <Image> component has no caching.
 *   Every time the component re-renders or remounts, it re-downloads
 *   the image from the network — even if you already loaded it.
 *
 * SOLUTION: FastImage (from @d11/react-native-fast-image)
 *   - Aggressive disk + memory caching (load once, never again)
 *   - Priority queue (hero images load before thumbnails)
 *   - Better memory management under the hood (Glide on Android, SDWebImage on iOS)
 *
 * HOW TO SEE THE DIFFERENCE:
 *   1. Switch to "Slow (Image)" tab
 *   2. Scroll down, then scroll back up — images re-load every time
 *   3. Switch to "Fast (FastImage)" tab
 *   4. Scroll down, scroll back — images are instant from cache
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_SIZE = (SCREEN_WIDTH - 48) / 2;

// 40 unique images from picsum
const IMAGES = Array.from({ length: 40 }, (_, i) => ({
  id: String(i),
  uri: `https://picsum.photos/seed/${i + 1}/300/300`,
}));

type Tab = 'slow' | 'fast';

export default function ImagePerformanceScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('slow');

  function renderSlow({ item }: { item: typeof IMAGES[0] }) {
    return (
      <Image
        source={{ uri: item.uri }}
        style={styles.image}
      />
    );
  }

  function renderFast({ item }: { item: typeof IMAGES[0] }) {
    return (
      <FastImage
        source={{
          uri: item.uri,
          priority: FastImage.priority.normal,
        }}
        style={styles.image}
        resizeMode={FastImage.resizeMode.cover}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Performance</Text>
      <Text style={styles.subtitle}>
        Scroll down and back up — notice the difference
      </Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'slow' && styles.tabActive]}
          onPress={() => setActiveTab('slow')}>
          <Text style={[styles.tabText, activeTab === 'slow' && styles.tabTextActive]}>
            Slow (Image)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'fast' && styles.tabActive]}
          onPress={() => setActiveTab('fast')}>
          <Text style={[styles.tabText, activeTab === 'fast' && styles.tabTextActive]}>
            Fast (FastImage)
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.badge}>
        {activeTab === 'slow' ? (
          <Text style={styles.badgeSlow}>No caching — re-downloads on every render</Text>
        ) : (
          <Text style={styles.badgeFast}>Disk + memory cache — loads once, instant after</Text>
        )}
      </View>

      <FlatList
        key={activeTab}
        data={IMAGES}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={activeTab === 'slow' ? renderSlow : renderFast}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    paddingHorizontal: 16,
    paddingTop: 16,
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
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#4f9eff',
  },
  tabText: {
    color: '#888',
    fontWeight: '600',
    fontSize: 14,
  },
  tabTextActive: {
    color: '#fff',
  },
  badge: {
    marginBottom: 12,
  },
  badgeSlow: {
    color: '#ff6b6b',
    fontSize: 12,
    textAlign: 'center',
  },
  badgeFast: {
    color: '#51cf66',
    fontSize: 12,
    textAlign: 'center',
  },
  list: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: 8,
    backgroundColor: '#1e1e1e',
  },
});
