import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Paperclip, Download } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';

import { ImageCarousel } from '../molecules/ImageCarousel';
import { Avatar } from '../atoms/Avatar';
import { HashtagText } from '../atoms/HashtagText';
import { PostHeader } from '../molecules/PostHeader';
import { PostActionRow } from '../molecules/PostActionRow';

const { width } = Dimensions.get('window');
const imageWidth = width - 116;

interface AnnouncementProps {
  post: {
    id: string;
    user: {
      name: string;
      handle: string;
      avatar: string;
      isOrg?: boolean;
    };
    timeAgo: string;
    subject?: string;
    content: string;
    image?: string;
    images?: string[];
    stats: {
      replies: number;
      reposts: number;
      likes: number;
      views: string;
    };
  };
}

export const Announcement = ({ post }: AnnouncementProps) => {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';
  
  const primaryColor = isDark ? '#4A4DDF' : '#202173';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';

  return (
    <TouchableOpacity 
      activeOpacity={0.9} 
      onPress={() => router.push(`/announcement/${post.id}`)}
      className="px-4 py-4 border-b border-border-light dark:border-border-dark bg-announcementBg-light dark:bg-announcementBg-dark"
    >
      <View className="flex-row">
        {/* Avatar */}
        <Avatar 
          uri={post.user.avatar} 
          handle={post.user.handle} 
          isOrg={post.user.isOrg} 
          className="mr-3 border-2 border-primary-light dark:border-primary-dark"
        />
        
        {/* Post Content */}
        <View className="flex-1 overflow-hidden">
          <PostHeader 
            name={post.user.name} 
            handle={post.user.handle} 
            timeAgo={post.timeAgo}
            isOfficial={true}
          />
          
          <Text className="text-muted-light dark:text-muted-dark text-sm mt-0.5 mb-2">@{post.user.handle}</Text>
          
          {/* Announcement Body */}
          <View className="bg-background-light dark:bg-background-dark p-3 rounded-xl border border-primary-light/20 dark:border-primary-dark/20">
            {post.subject && (
              <Text className="font-bold text-lg text-foreground-light dark:text-foreground-dark mb-1">{post.subject}</Text>
            )}
            <HashtagText 
              content={post.content} 
              className="text-foreground-light dark:text-foreground-dark text-base leading-5"
              numberOfLines={3}
            />
            
            {post.content.length > 100 && (
              <Text className="text-primary-light dark:text-primary-dark text-xs mt-1 font-medium">Tap to read full announcement...</Text>
            )}
            
            {/* Attached Images */}
            {post.images && post.images.length > 0 ? (
              <ImageCarousel images={post.images} width={imageWidth} height={200} />
            ) : post.image ? (
              <Image 
                source={{ uri: post.image }}
                className="w-full h-40 rounded-lg mt-3 border border-border-light dark:border-border-dark"
                resizeMode="cover"
              />
            ) : null}
            
            {/* Mock Attachment */}
            <View className="flex-row items-center mt-3 bg-card-light dark:bg-card-dark p-2 rounded-lg border border-border-light dark:border-border-dark pointer-events-none">
              <Paperclip size={16} color={mutedColor} />
              <Text className="text-primary-light dark:text-primary-dark ml-2 text-sm font-medium">attachment.pdf</Text>
            </View>
          </View>
          
          <PostActionRow 
            postId={post.id}
            authorHandle={post.user.handle}
            stats={post.stats}
            padding="mt-3 pr-4"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};
