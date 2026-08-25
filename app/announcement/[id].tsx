import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Paperclip, Download } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DUMMY_POSTS } from '../../src/data/dummyData';
import { ImageCarousel } from '../../src/components/molecules/ImageCarousel';
import { Post } from '../../src/components/organisms/Post';
import { Avatar } from '../../src/components/atoms/Avatar';
import { HashtagText } from '../../src/components/atoms/HashtagText';
import { PostHeader } from '../../src/components/molecules/PostHeader';
import { PostActionRow } from '../../src/components/molecules/PostActionRow';

export default function AnnouncementDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  const post = DUMMY_POSTS.find(p => p.id === id);

  if (!post || post.type !== 'announcement') {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark p-4">
        <Text className="text-foreground-light dark:text-foreground-dark">Announcement not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-announcementBg-light dark:bg-announcementBg-dark">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-6">
          <ArrowLeft size={24} color={foregroundColor} />
        </TouchableOpacity>
        <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Announcement</Text>
      </View>
      
      <ScrollView className="flex-1">
        <View className="p-4 bg-announcementBg-light dark:bg-announcementBg-dark border-b border-border-light dark:border-border-dark">
          {/* User Info Row */}
          <View className="flex-row items-center mb-4">
            <Avatar 
              uri={post.user.avatar} 
              handle={post.user.handle} 
              isOrg={post.user.isOrg} 
              className="mr-3 border-2 border-primary-light dark:border-primary-dark"
            />
            <View className="flex-1">
              <PostHeader 
                name={post.user.name} 
                handle={post.user.handle} 
                timeAgo={post.timeAgo} 
                isOfficial={true}
              />
              <Text className="text-muted-light dark:text-muted-dark mt-1">@{post.user.handle}</Text>
            </View>
          </View>
          
          {/* Main Content Box */}
          <View className="bg-background-light dark:bg-background-dark p-5 rounded-2xl border border-primary-light/20 dark:border-primary-dark/20 shadow-sm mb-6">
            {post.subject && (
              <Text className="font-bold text-2xl text-foreground-light dark:text-foreground-dark mb-4">{post.subject}</Text>
            )}
            <HashtagText 
              content={post.content} 
              className="text-foreground-light dark:text-foreground-dark text-lg leading-8"
            />

            {/* Attached Images */}
            {post.images && post.images.length > 0 ? (
              <View className="mt-6 mb-2">
                <ImageCarousel images={post.images} width={Dimensions.get('window').width - 72} height={250} />
              </View>
            ) : post.image ? (
              <Image 
                source={{ uri: post.image }}
                className="w-full h-64 rounded-xl mt-6 border border-border-light dark:border-border-dark"
                resizeMode="cover"
              />
            ) : null}
            
            {/* Mock Attachment Large */}
            <TouchableOpacity activeOpacity={0.7} className="flex-row items-center justify-between mt-6 bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark">
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-primary-light/10 dark:bg-primary-dark/10 rounded-full items-center justify-center mr-3">
                  <Paperclip size={20} color={primaryColor} />
                </View>
                <View>
                  <Text className="text-foreground-light dark:text-foreground-dark font-medium">attachment.pdf</Text>
                  <Text className="text-muted-light dark:text-muted-dark text-xs mt-0.5">2.4 MB · Document</Text>
                </View>
              </View>
              <Download size={20} color={mutedColor} />
            </TouchableOpacity>
          </View>
          
          <PostActionRow 
            postId={post.id}
            authorHandle={post.user.handle}
            stats={post.stats}
            size={24}
            padding="py-4"
          />
        </View>

        {/* Replies Section */}
        <View className="pb-8 bg-background-light dark:bg-background-dark flex-1">
          {DUMMY_POSTS.filter(p => p.isReplyTo).map(reply => (
            <Post key={`reply-${reply.id}`} post={reply as any} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
