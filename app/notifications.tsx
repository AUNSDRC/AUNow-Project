import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Heart, Repeat2, User, Megaphone, UserPlus } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

import { BottomTabs } from '../src/components/organisms/BottomTabs';

const NOTIFICATIONS = [
  { id: '1', type: 'like', users: ['Sarah', 'John Doe'], content: 'liked your reply', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d', time: '2m' },
  { id: '2', type: 'follow', users: ['Dr. Abubakar'], content: 'followed you', avatar: 'https://i.pravatar.cc/150?u=a04258a2462d826712d', time: '1h' },
  { id: '3', type: 'announcement', users: ['AUN Administration'], content: 'posted a new official announcement: Midterm Break Schedule Update', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', time: '4h' },
  { id: '4', type: 'repost', users: ['Tech Club'], content: 'reposted your post', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d', time: '1d' },
];

export default function Notifications() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  
  const [activeTab, setActiveTab] = useState<'all' | 'mentions'>('all');

  const getIcon = (type: string) => {
    switch(type) {
      case 'like': return <Heart size={24} color={isDark ? '#FF3B3E' : '#E6181C'} fill={isDark ? '#FF3B3E' : '#E6181C'} />;
      case 'repost': return <Repeat2 size={24} color={isDark ? '#05D689' : '#04A86C'} />;
      case 'follow': return <UserPlus size={24} color={isDark ? '#4A4DDF' : '#202173'} fill={isDark ? '#4A4DDF' : '#202173'} />;
      case 'announcement': return <Megaphone size={24} color={isDark ? '#4A4DDF' : '#202173'} />;
      default: return <User size={24} color={mutedColor} />;
    }
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
        <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Notifications</Text>
        <TouchableOpacity activeOpacity={0.7} className="p-2">
          <Settings size={24} color={foregroundColor} />
        </TouchableOpacity>
      </View>
      
      {/* Tabs */}
      <View className="flex-row border-b border-border-light dark:border-border-dark">
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={() => setActiveTab('all')} 
          className="flex-1 items-center py-4"
        >
          <Text className={`font-bold ${activeTab === 'all' ? 'text-foreground-light dark:text-foreground-dark' : 'text-muted-light dark:text-muted-dark'}`}>
            All
          </Text>
          {activeTab === 'all' && <View className="absolute bottom-0 w-16 h-1 bg-primary-light dark:bg-primary-dark rounded-t-full" />}
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={() => setActiveTab('mentions')} 
          className="flex-1 items-center py-4"
        >
          <Text className={`font-bold ${activeTab === 'mentions' ? 'text-foreground-light dark:text-foreground-dark' : 'text-muted-light dark:text-muted-dark'}`}>
            Mentions
          </Text>
          {activeTab === 'mentions' && <View className="absolute bottom-0 w-16 h-1 bg-primary-light dark:bg-primary-dark rounded-t-full" />}
        </TouchableOpacity>
      </View>
      
      {/* Feed */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {activeTab === 'mentions' ? (
          <View className="p-8 items-center justify-center">
            <Text className="text-muted-light dark:text-muted-dark text-center text-lg mt-10">No new mentions</Text>
          </View>
        ) : (
          NOTIFICATIONS.map((notif) => (
            <TouchableOpacity key={notif.id} activeOpacity={0.7} className="flex-row p-4 border-b border-border-light dark:border-border-dark">
              <View className="w-12 items-end pr-3 pt-1">
                {getIcon(notif.type)}
              </View>
              <View className="flex-1">
                <Image source={{ uri: notif.avatar }} className="w-8 h-8 rounded-full mb-2" />
                <Text className="text-foreground-light dark:text-foreground-dark text-base leading-5">
                  <Text className="font-bold">{notif.users.join(' and ')}</Text> {notif.content}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Bottom Tabs */}
      <BottomTabs />
    </SafeAreaView>
  );
}
