import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  ReRenderHell: undefined;
  FlatListPerformance: undefined;
  AnimationPerformance: undefined;
  ExpensiveComputation: undefined;
  ImagePerformance: undefined;
  JSThread: undefined;
  UseCallback: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList>;
};

const lessons = [
  {
    id: 'ReRenderHell',
    title: '1. Re-render Hell',
    description: 'See how unnecessary re-renders kill performance',
  },
  {
    id: 'FlatListPerformance',
    title: '2. FlatList Performance',
    description: 'Scroll 1000 items — unoptimized vs optimized',
  },
  {
    id: 'AnimationPerformance',
    title: '3. Janky Animations',
    description: 'See animations freeze when the JS thread is busy',
  },
  {
    id: 'ExpensiveComputation',
    title: '4. Expensive Computation',
    description: 'Feel the lag of recomputing 10k items — fixed with useMemo',
  },
  {
    id: 'ImagePerformance',
    title: '5. Image Performance',
    description: 'See how FastImage caching beats the default Image component',
  },
  {
    id: 'JSThread',
    title: '6. JS Thread vs UI Thread',
    description: 'See why animations freeze when the JS thread is blocked',
  },
  {
    id: 'UseCallback',
    title: '7. useCallback',
    description: 'See how useCallback keeps React.memo actually working',
  },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>React Native Performance Lab</Text>
      <Text style={styles.subheading}>Tap a lesson to begin</Text>
      {lessons.map(lesson => (
        <TouchableOpacity
          key={lesson.id}
          style={styles.card}
          onPress={() => navigation.navigate(lesson.id as keyof RootStackParamList)}>
          <Text style={styles.cardTitle}>{lesson.title}</Text>
          <Text style={styles.cardDesc}>{lesson.description}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 48,
    backgroundColor: '#0f0f0f',
    flexGrow: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 14,
    color: '#888',
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4f9eff',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: '#aaa',
  },
});
