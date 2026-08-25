import "./global.css";
import React, { useState } from 'react';
import { View, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Plus } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

import { TopTabs } from './src/components/TopTabs';
import { StoryBubble } from './src/components/StoryBubble';
import { Post } from './src/components/Post';
import { Announcement } from './src/components/Announcement';
import { BottomTabs } from './src/components/BottomTabs';
import { DUMMY_STORIES, DUMMY_POSTS } from './src/data/dummyData';

export default function App() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [activeTab, setActiveTab] = useState<'forYou' | 'following'>('forYou');

  const displayPosts = activeTab === 'forYou' 
    ? DUMMY_POSTS 
    : DUMMY_POSTS.filter(post => post.type !== 'announcement').reverse();

  const renderHeader = () => (
    <View>
      {/* Top Tabs */}
      <TopTabs activeTab={activeTab} onTabPress={setActiveTab} />
      
      {/* Stories */}
      {activeTab === 'forYou' && (
        <View className="bg-background-light dark:bg-background-dark py-3 border-b border-border-light dark:border-border-dark">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
            {DUMMY_STORIES.map(story => (
              <StoryBubble key={story.id} story={story} />
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );

  const renderItem = ({ item }: { item: any }) => {
    if (item.type === 'announcement') {
      return <Announcement post={item} />;
    }
    return <Post post={item} />;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
        <StatusBar style={isDark ? 'light' : 'dark'} />
        
        {/* Feed */}
        <FlatList
          data={displayPosts}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
        
        {/* Bottom Tabs */}
        <BottomTabs />

        {/* FAB */}
        <TouchableOpacity 
          activeOpacity={0.8}
          className="absolute right-6 w-14 h-14 bg-primary-light dark:bg-primary-dark rounded-full items-center justify-center shadow-lg z-50"
          style={{ bottom: 100, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 }}
        >
          <Plus color="white" size={28} />
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}