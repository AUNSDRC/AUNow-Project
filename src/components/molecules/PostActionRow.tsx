import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TouchableWithoutFeedback } from 'react-native';
import { MessageCircle, Repeat2, Heart, BarChart2, Bookmark, Share, Quote } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';

interface PostActionRowProps {
  postId: string;
  authorHandle: string;
  stats: {
    replies: number;
    reposts: number;
    likes: number;
    views: string;
  };
  size?: number;
  className?: string;
  padding?: string;
}

export const PostActionRow = ({ postId, authorHandle, stats, size = 18, className = '', padding = 'py-2' }: PostActionRowProps) => {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  
  const [liked, setLiked] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [repostMenuVisible, setRepostMenuVisible] = useState(false);

  const likeColor = isDark ? '#FF3B3E' : '#E6181C';
  const repostColor = isDark ? '#05D689' : '#04A86C';
  const bookmarkColor = isDark ? '#4A4DDF' : '#202173';

  return (
    <>
      <View className={`flex-row justify-between items-center ${padding} ${className}`}>
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={(e) => {
            e.stopPropagation();
            router.push(`/create/reply?replyToHandle=${authorHandle}`);
          }}
          className="flex-row items-center group"
        >
          <MessageCircle size={size} color={mutedColor} />
          <Text className="text-muted-light dark:text-muted-dark text-xs ml-1">{stats.replies}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={(e) => {
            e.stopPropagation();
            setRepostMenuVisible(true);
          }} 
          className="flex-row items-center group"
        >
          <Repeat2 size={size} color={reposted ? repostColor : mutedColor} />
          <Text style={{ color: reposted ? repostColor : mutedColor }} className="text-xs ml-1">
            {stats.reposts + (reposted ? 1 : 0)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity activeOpacity={0.7} onPress={() => setLiked(!liked)} className="flex-row items-center group">
          <Heart size={size} color={liked ? likeColor : mutedColor} fill={liked ? likeColor : 'transparent'} />
          <Text style={{ color: liked ? likeColor : mutedColor }} className="text-xs ml-1">
            {stats.likes + (liked ? 1 : 0)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity activeOpacity={0.7} className="flex-row items-center group">
          <BarChart2 size={size} color={mutedColor} />
          <Text className="text-muted-light dark:text-muted-dark text-xs ml-1">{stats.views}</Text>
        </TouchableOpacity>
        
        <View className="flex-row items-center">
          <TouchableOpacity activeOpacity={0.7} onPress={() => setBookmarked(!bookmarked)} className="mr-5">
            <Bookmark size={size} color={bookmarked ? bookmarkColor : mutedColor} fill={bookmarked ? bookmarkColor : 'transparent'} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <Share size={size} color={mutedColor} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Repost / Quote Modal */}
      <Modal visible={repostMenuVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setRepostMenuVisible(false)}>
          <View className="flex-1 bg-black/50 justify-end">
            <View className="bg-card-light dark:bg-card-dark rounded-t-3xl p-6 pb-12">
              <TouchableOpacity 
                activeOpacity={0.7} 
                className="flex-row items-center py-4 border-b border-border-light dark:border-border-dark"
                onPress={() => {
                  setReposted(!reposted);
                  setRepostMenuVisible(false);
                }}
              >
                <Repeat2 size={24} color={reposted ? repostColor : foregroundColor} />
                <Text style={{ color: reposted ? repostColor : foregroundColor }} className="text-lg font-medium ml-4">
                  {reposted ? 'Undo Repost' : 'Repost'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                activeOpacity={0.7} 
                className="flex-row items-center py-4"
                onPress={() => {
                  setRepostMenuVisible(false);
                  router.push(`/create/post?quotePostId=${postId}`);
                }}
              >
                <Quote size={24} color={foregroundColor} />
                <Text style={{ color: foregroundColor }} className="text-lg font-medium ml-4">Quote</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};
