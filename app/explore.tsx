import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Settings, ArrowUpRight } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';

import { BottomTabs } from '../src/components/organisms/BottomTabs';
import { Announcement } from '../src/components/organisms/Announcement';
import { DUMMY_POSTS } from '../src/data/dummyData';

const TRENDING_TOPICS = [
  { id: '1', category: 'University News', topic: '#AUNHackathon2026', posts: '1.2K' },
  { id: '2', category: 'Sports', topic: 'SGA Football Final', posts: '850' },
  { id: '3', category: 'Student Life', topic: 'Midterm Break', posts: '2.5K' },
  { id: '4', category: 'Academics', topic: 'CS 401 Study Group', posts: '150' },
];

const SUGGESTED_USERS = [
  { id: '1', name: 'Dr. Abubakar', handle: 'prof_abu', avatar: 'https://i.pravatar.cc/150?u=a04258a2462d826712d' },
  { id: '2', name: 'AUN Library', handle: 'aun_library', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026703d' },
  { id: '3', name: 'Tech Club', handle: 'auntech', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d' },
];

export default function Explore() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header / Search */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark">
        <View className="flex-1 flex-row items-center bg-card-light dark:bg-card-dark px-4 py-2 rounded-full border border-border-light dark:border-border-dark mr-3">
          <Search size={18} color={mutedColor} />
          <TextInput 
            placeholder="Search AUNow..."
            placeholderTextColor={mutedColor}
            className="flex-1 ml-2 text-foreground-light dark:text-foreground-dark font-medium"
          />
        </View>
        <TouchableOpacity activeOpacity={0.7} className="p-2">
          <Settings size={24} color={foregroundColor} />
        </TouchableOpacity>
      </View>
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Trending Section */}
        <View className="py-4 border-b border-border-light dark:border-border-dark">
          <Text className="px-4 font-bold text-xl text-foreground-light dark:text-foreground-dark mb-4">Trending right now</Text>
          
          {TRENDING_TOPICS.map((topic, index) => (
            <TouchableOpacity 
              key={topic.id} 
              activeOpacity={0.7} 
              onPress={() => router.push(`/hashtag/${encodeURIComponent(topic.topic.replace('#', ''))}`)}
              className="px-4 py-3 flex-row justify-between items-center group"
            >
              <View>
                <View className="flex-row items-center mb-1">
                  <Text className="text-muted-light dark:text-muted-dark text-xs font-medium mr-2">{index + 1} · {topic.category}</Text>
                </View>
                <Text className="font-bold text-base text-foreground-light dark:text-foreground-dark mb-0.5">{topic.topic}</Text>
                <Text className="text-muted-light dark:text-muted-dark text-xs">{topic.posts} posts</Text>
              </View>
              <ArrowUpRight size={16} color={mutedColor} />
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Who to follow Section */}
        <View className="py-4 border-b border-border-light dark:border-border-dark">
          <Text className="px-4 font-bold text-xl text-foreground-light dark:text-foreground-dark mb-4">Who to follow</Text>
          
          {SUGGESTED_USERS.map((user) => (
            <TouchableOpacity key={user.id} activeOpacity={0.7} className="px-4 py-3 flex-row justify-between items-center">
              <View className="flex-row items-center flex-1">
                <Image source={{ uri: user.avatar }} className="w-12 h-12 rounded-full mr-3 border border-border-light dark:border-border-dark" />
                <View className="flex-1">
                  <Text className="font-bold text-base text-foreground-light dark:text-foreground-dark">{user.name}</Text>
                  <Text className="text-muted-light dark:text-muted-dark">@{user.handle}</Text>
                </View>
              </View>
              <TouchableOpacity activeOpacity={0.8} className="bg-foreground-light dark:bg-foreground-dark px-5 py-2 rounded-full ml-2">
                <Text className="text-background-light dark:text-background-dark font-bold text-sm">Follow</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Announcements Section */}
        <View className="py-4 pb-12">
          <Text className="px-4 font-bold text-xl text-foreground-light dark:text-foreground-dark mb-4">Announcements around campus</Text>
          {DUMMY_POSTS.filter(post => post.type === 'announcement').map((announcement) => (
            <Announcement key={`explore-announcement-${announcement.id}`} post={announcement as any} />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Tabs */}
      <BottomTabs />
    </SafeAreaView>
  );
}
