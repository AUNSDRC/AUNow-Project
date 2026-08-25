import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SidebarModal } from './SidebarModal';

interface TopTabsProps {
  activeTab: 'forYou' | 'following';
  onTabPress: (tab: 'forYou' | 'following') => void;
}

export const TopTabs = ({ activeTab, onTabPress }: TopTabsProps) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <>
      <SidebarModal visible={sidebarVisible} onClose={() => setSidebarVisible(false)} />
      <View className="bg-background-light dark:bg-background-dark">
        {/* Top Header Row */}
        <View className="flex-row justify-between items-center px-4 py-2">
          {/* Profile Icon */}
          <TouchableOpacity activeOpacity={0.7} onPress={() => setSidebarVisible(true)}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' }}
              className="w-8 h-8 rounded-full border border-border-light dark:border-border-dark"
            />
          </TouchableOpacity>

          <Text className="font-bold text-xl text-primary-light dark:text-primary-dark tracking-tight">
            AUNow
          </Text>
          
          {/* Empty Right Area to balance header */}
          <View className="w-8 h-8" />
        </View>

        {/* Tabs Row */}
        <View className="flex-row border-b border-border-light dark:border-border-dark">
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => onTabPress('forYou')} 
            className="flex-1 items-center py-4"
          >
            <Text className={`font-bold ${activeTab === 'forYou' ? 'text-foreground-light dark:text-foreground-dark' : 'text-muted-light dark:text-muted-dark'}`}>
              For You
            </Text>
            {activeTab === 'forYou' && <View className="absolute bottom-0 w-16 h-1 bg-primary-light dark:bg-primary-dark rounded-t-full" />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => onTabPress('following')} 
            className="flex-1 items-center py-4"
          >
            <Text className={`font-bold ${activeTab === 'following' ? 'text-foreground-light dark:text-foreground-dark' : 'text-muted-light dark:text-muted-dark'}`}>
              Following
            </Text>
            {activeTab === 'following' && <View className="absolute bottom-0 w-16 h-1 bg-primary-light dark:bg-primary-dark rounded-t-full" />}
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
