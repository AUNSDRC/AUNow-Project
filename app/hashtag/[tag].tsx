import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

import { Post } from '../../src/components/organisms/Post';
import { DUMMY_POSTS } from '../../src/data/dummyData';

export default function HashtagPage() {
  const { tag } = useLocalSearchParams();
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  // Basic search: include posts where content contains the tag (case insensitive)
  const searchQuery = tag ? String(tag).toLowerCase() : '';
  const filteredPosts = DUMMY_POSTS.filter(post => 
    post.content.toLowerCase().includes(searchQuery)
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-6">
          <ArrowLeft size={24} color={foregroundColor} />
        </TouchableOpacity>
        <View>
          <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">
            #{tag}
          </Text>
          <Text className="text-muted-light dark:text-muted-dark text-sm">
            {filteredPosts.length} posts
          </Text>
        </View>
      </View>
      
      {/* Posts List */}
      <FlatList
        data={filteredPosts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Post post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <View className="p-8 items-center justify-center flex-1">
            <Text className="text-muted-light dark:text-muted-dark text-center">
              No posts found for #{tag} yet. Be the first to post about it!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
