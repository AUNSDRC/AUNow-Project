import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MoreVertical } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

interface PostHeaderProps {
  name: string;
  handle: string;
  timeAgo: string;
  isOfficial?: boolean;
}

export const PostHeader = ({ name, handle, timeAgo, isOfficial = false }: PostHeaderProps) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center">
        <Text className={`font-bold text-base mr-1 ${isOfficial ? 'text-primary-light dark:text-primary-dark' : 'text-foreground-light dark:text-foreground-dark'}`}>
          {name}
        </Text>
        {isOfficial && (
          <View className="bg-primary-light/20 dark:bg-primary-dark/20 px-2 py-0.5 rounded-full mr-2">
            <Text className="text-primary-light dark:text-primary-dark text-xs font-bold">Official</Text>
          </View>
        )}
        {!isOfficial && (
          <Text className="text-muted-light dark:text-muted-dark mr-1">@{handle}</Text>
        )}
        <Text className="text-muted-light dark:text-muted-dark">· {timeAgo}</Text>
      </View>
      <TouchableOpacity activeOpacity={0.7}>
        <MoreVertical size={20} color={isOfficial ? primaryColor : mutedColor} />
      </TouchableOpacity>
    </View>
  );
};
