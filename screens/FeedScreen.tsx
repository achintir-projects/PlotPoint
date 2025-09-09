import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { mockPosts } from '../services/mockData';
import { Post } from '../types';

const FeedScreen = () => {
  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.post}>
      <Text style={styles.caption}>{item.caption}</Text>
      <Text style={styles.user}>{item.user.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed</Text>
      <FlatList
        data={mockPosts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e8f5e8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2e7d32',
  },
  post: {
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  caption: {
    fontSize: 16,
  },
  user: {
    fontSize: 12,
    color: '#666',
  },
});

export default FeedScreen;
