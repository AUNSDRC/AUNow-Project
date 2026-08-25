import React, { useState } from 'react';
import { View, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';

import { TopTabs } from '../src/components/organisms/TopTabs';
import { StoryBubble } from '../src/components/molecules/StoryBubble';
import { Post } from '../src/components/organisms/Post';
import { Announcement } from '../src/components/organisms/Announcement';
import { BottomTabs } from '../src/components/organisms/BottomTabs';
import ExpandableFAB from '../src/components/organisms/ExpandableFAB';
import { DUMMY_STORIES, DUMMY_POSTS } from '../src/data/dummyData';

export default function HomeFeed() {
  const [activeTab, setActiveTab] = useState<'forYou' | 'following'>('forYou');

  const feedPosts = DUMMY_POSTS.filter(post => !post.isReplyTo);

  const displayPosts = activeTab === 'forYou' 
    ? feedPosts 
    : feedPosts.filter(post => post.type !== 'announcement').reverse();

  const renderHeader = () => (
    <View>
      <TopTabs activeTab={activeTab} onTabPress={setActiveTab} />
      
      <View className="bg-background-light dark:bg-background-dark py-3 border-b border-border-light dark:border-border-dark">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4">
          {DUMMY_STORIES.map(story => (
            <StoryBubble key={story.id} story={story} />
          ))}
        </ScrollView>
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: any }) => {
    if (item.type === 'announcement') {
      return <Announcement post={item} />;
    }
    return <Post post={item} isThreadParent={!!item.threadReply} />;
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      <FlatList
        data={displayPosts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      
      <BottomTabs />

      <ExpandableFAB />
    </SafeAreaView>
  );
}
