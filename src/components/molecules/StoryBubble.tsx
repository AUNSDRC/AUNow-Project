import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface StoryBubbleProps {
  story: {
    id: string;
    name: string;
    handle: string;
    avatar: string;
    hasUnseen: boolean;
  };
}

export const StoryBubble = ({ story }: StoryBubbleProps) => {
  const isMe = story.handle === 'me';
  const router = useRouter();

  const handlePress = () => {
    router.push(`/story/${story.id}`);
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8} className="items-center mr-4">
      <View className="relative">
        <View className={`rounded-full p-[2px] ${story.hasUnseen && !isMe ? 'bg-accent-light dark:bg-accent-dark' : 'bg-muted-light dark:bg-muted-dark'}`}>
          <Image 
            source={{ uri: story.avatar }} 
            className="w-16 h-16 rounded-full border-2 border-background-light dark:border-background-dark"
          />
        </View>
        {isMe && (
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => router.push('/create/story')}
            className="absolute bottom-0 right-0 bg-primary-light dark:bg-primary-dark rounded-full border-2 border-background-light dark:border-background-dark w-6 h-6 items-center justify-center z-10"
          >
            <Plus size={14} color="#FFF" />
          </TouchableOpacity>
        )}
      </View>
      <Text className="text-xs mt-1 text-foreground-light dark:text-foreground-dark" numberOfLines={1}>
        {isMe ? 'Your Story' : story.name}
      </Text>
    </TouchableOpacity>
  );
};
