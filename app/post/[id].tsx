import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DUMMY_POSTS } from '../../src/data/dummyData';
import { ImageCarousel } from '../../src/components/molecules/ImageCarousel';
import { Post } from '../../src/components/organisms/Post';
import { Avatar } from '../../src/components/atoms/Avatar';
import { HashtagText } from '../../src/components/atoms/HashtagText';
import { PostHeader } from '../../src/components/molecules/PostHeader';
import { PostActionRow } from '../../src/components/molecules/PostActionRow';

export default function PostDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';

  let post = DUMMY_POSTS.find(p => p.id === id);
  
  if (!post) {
    for (const p of DUMMY_POSTS) {
      if (p.threadReply && p.threadReply.id === id) {
        post = p.threadReply;
        break;
      }
    }
  }

  if (!post) {
    return (
      <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark p-4">
        <Text className="text-foreground-light dark:text-foreground-dark">Post not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-6">
          <ArrowLeft size={24} color={foregroundColor} />
        </TouchableOpacity>
        <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Post</Text>
      </View>
      
      <ScrollView className="flex-1">
        <View className="p-4 border-b border-border-light dark:border-border-dark">
          {/* User Info Row */}
          <View className="flex-row items-center mb-4">
            <Avatar 
              uri={post.user.avatar} 
              handle={post.user.handle} 
              isOrg={post.user.isOrg} 
              className="mr-3" 
            />
            <View className="flex-1">
              <PostHeader 
                name={post.user.name} 
                handle={post.user.handle} 
                timeAgo={post.timeAgo} 
              />
            </View>
          </View>
          
          {/* Reply To indicator */}
          {post.isReplyTo && (
            <View className="flex-row items-center mb-3 -mt-1">
              <Text className="text-muted-light dark:text-muted-dark text-base">Replying to </Text>
              <Text className="text-primary-light dark:text-primary-dark text-base font-medium">@{post.isReplyTo}</Text>
            </View>
          )}
          
          {/* Main Content */}
          <HashtagText 
            content={post.content} 
            className="text-foreground-light dark:text-foreground-dark text-xl leading-7 mb-4"
          />
          
          {/* Attached Images */}
          {post.images && post.images.length > 0 ? (
            <ImageCarousel images={post.images} width={Dimensions.get('window').width - 32} height={300} />
          ) : post.image ? (
            <Image 
              source={{ uri: post.image }}
              className="w-full h-64 rounded-2xl mb-4 border border-border-light dark:border-border-dark"
              resizeMode="cover"
            />
          ) : null}
          
          {/* Timestamp */}
          <View className="flex-row items-center py-4 border-b border-border-light dark:border-border-dark">
            <Text className="text-muted-light dark:text-muted-dark">{post.timeAgo} · Views: {post.stats.views}</Text>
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
        <View className="pb-8">
          {DUMMY_POSTS.filter(p => p.isReplyTo === (post as any)?.user?.handle || p.isReplyTo).map(reply => (
            <Post key={`reply-${reply.id}`} post={reply as any} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
