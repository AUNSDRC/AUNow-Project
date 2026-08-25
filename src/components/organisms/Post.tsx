import React from 'react';
import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { Repeat2 } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';

import { ImageCarousel } from '../molecules/ImageCarousel';
import { Avatar } from '../atoms/Avatar';
import { HashtagText } from '../atoms/HashtagText';
import { PostHeader } from '../molecules/PostHeader';
import { PostActionRow } from '../molecules/PostActionRow';

const { width } = Dimensions.get('window');
const imageWidth = width - 92;

interface PostProps {
  post: {
    id: string;
    type?: string;
    user: {
      name: string;
      handle: string;
      avatar: string;
      isOrg?: boolean;
    };
    timeAgo: string;
    content: string;
    image?: string;
    images?: string[];
    isRepost?: boolean;
    reposterName?: string;
    isReplyTo?: string;
    quotePost?: {
      user: {
        name: string;
        handle: string;
        avatar: string;
      };
      timeAgo: string;
      content: string;
      image?: string;
    };
    threadReply?: any;
    stats: {
      replies: number;
      reposts: number;
      likes: number;
      views: string;
    };
  };
  isThreadChild?: boolean;
  isThreadParent?: boolean;
}

export const Post = ({ post, isThreadChild, isThreadParent }: PostProps) => {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  
  const hasBottomBorder = !isThreadParent;

  return (
    <>
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={() => router.push(`/post/${post.id}`)}
        className={`px-4 ${isThreadChild ? 'pt-1 pb-3' : 'py-3'} ${hasBottomBorder ? 'border-b border-border-light dark:border-border-dark' : ''} bg-background-light dark:bg-background-dark`}
      >
        {/* Repost Header */}
        {post.isRepost && post.reposterName && (
          <View className="flex-row items-center mb-1.5 ml-12">
            <Repeat2 size={12} color={mutedColor} />
            <Text className="text-muted-light dark:text-muted-dark font-medium text-xs ml-2">{post.reposterName} reposted</Text>
          </View>
        )}

        <View className="flex-row">
          {/* Avatar and Thread Line */}
          <View className="items-center mr-3">
            <Avatar 
              uri={post.user.avatar} 
              handle={post.user.handle} 
              isOrg={post.user.isOrg} 
            />
            
            {(isThreadParent || post.threadReply) && (
              <View className="w-0.5 flex-1 bg-border-light dark:bg-border-dark mt-2 -mb-5 z-10" />
            )}
          </View>
          
          {/* Post Content */}
          <View className="flex-1 overflow-hidden">
            <PostHeader 
              name={post.user.name} 
              handle={post.user.handle} 
              timeAgo={post.timeAgo} 
            />
            
            {/* Reply To indicator */}
            {post.isReplyTo && (
              <View className="flex-row items-center mt-0.5 mb-1">
                <Text className="text-muted-light dark:text-muted-dark text-sm">Replying to </Text>
                <Text className="text-primary-light dark:text-primary-dark text-sm font-medium">@{post.isReplyTo}</Text>
              </View>
            )}

            {/* Body */}
            <HashtagText 
              content={post.content} 
              className="text-foreground-light dark:text-foreground-dark text-base mt-1 mb-3 leading-5"
            />

            {/* Attached Images */}
            {post.images && post.images.length > 0 ? (
              <ImageCarousel images={post.images} width={imageWidth} height={240} />
            ) : post.image ? (
              <Image 
                source={{ uri: post.image }}
                className="w-full h-48 rounded-2xl mb-3 border border-border-light dark:border-border-dark"
                resizeMode="cover"
              />
            ) : null}
            
            {/* Quoted Post */}
            {post.quotePost && (
              <TouchableOpacity 
                activeOpacity={0.9} 
                className="mt-1 mb-3 border border-border-light dark:border-border-dark rounded-2xl p-3 bg-card-light dark:bg-card-dark"
              >
                <PostHeader 
                  name={post.quotePost.user.name} 
                  handle={post.quotePost.user.handle} 
                  timeAgo={post.quotePost.timeAgo} 
                />
                <Text className="text-foreground-light dark:text-foreground-dark text-sm leading-5 mt-2">
                  {post.quotePost.content}
                </Text>
                {post.quotePost.image && (
                  <Image 
                    source={{ uri: post.quotePost.image }}
                    className="w-full h-32 rounded-xl mt-2 border border-border-light dark:border-border-dark"
                    resizeMode="cover"
                  />
                )}
              </TouchableOpacity>
            )}

            <PostActionRow 
              postId={post.id}
              authorHandle={post.user.handle}
              stats={post.stats}
              padding="mt-1 pr-4"
            />
          </View>
        </View>
      </TouchableOpacity>
      
      {post.threadReply && (
        <Post post={post.threadReply} isThreadChild />
      )}
    </>
  );
};
