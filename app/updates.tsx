import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

import { BottomTabs } from '../src/components/organisms/BottomTabs';
import { Announcement } from '../src/components/organisms/Announcement';
import { DUMMY_POSTS } from '../src/data/dummyData';

export default function Updates() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  
  // Filter for only announcements
  const announcements = DUMMY_POSTS.filter(post => post.type === 'announcement');

  const renderHeader = () => (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
      <View>
        <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Announcements</Text>
        <Text className="text-primary-light dark:text-primary-dark font-medium text-xs mt-0.5">Official Campus Announcements</Text>
      </View>
      <TouchableOpacity activeOpacity={0.7} className="p-2">
        <Settings size={24} color={foregroundColor} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      <FlatList
        data={announcements}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Announcement post={item as any} />}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        stickyHeaderIndices={[0]}
      />
      <BottomTabs />
    </SafeAreaView>
  );
}
