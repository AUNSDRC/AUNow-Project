import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { X, MoreVertical } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DUMMY_STORIES } from '../../src/data/dummyData';

export default function StoryViewer() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const story = DUMMY_STORIES.find(s => s.id === id);

  // Animated Progress Bar
  const progress = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000, // 5 seconds
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      if (router.canGoBack()) {
        router.back();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!story) return null;

  // Fake story images based on id
  const storyImages: Record<string, string> = {
    '2': 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    '3': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    '4': 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80',
    '5': 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=80',
  };

  const storyImage = storyImages[story.id] || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80';

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-black">
      {/* Background Image */}
      <Image 
        source={{ uri: storyImage }}
        className="absolute w-full h-full opacity-90"
        resizeMode="cover"
      />
      
      {/* Top Gradient/Overlay for text legibility */}
      <View className="absolute top-0 w-full h-32 bg-black/40" />

      {/* Progress Bar */}
      <View className="flex-row px-3 pt-3">
        <View className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
          <Animated.View 
            className="h-full bg-white rounded-full" 
            style={{
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%']
              })
            }}
          />
        </View>
      </View>

      {/* Header */}
      <View className="flex-row items-center justify-between px-4 mt-4">
        <View className="flex-row items-center">
          <Image source={{ uri: story.avatar }} className="w-10 h-10 rounded-full mr-3 border border-white/50" />
          <Text className="text-white font-bold">{story.name}</Text>
          <Text className="text-white/70 ml-2 text-xs">2h</Text>
        </View>
        <View className="flex-row items-center">
          <TouchableOpacity className="mr-4">
            <MoreVertical size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} className="p-1">
            <X size={28} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Touch areas to tap out early */}
      <View className="flex-1 flex-row">
        <TouchableOpacity activeOpacity={1} onPress={() => router.back()} className="flex-1" />
        <TouchableOpacity activeOpacity={1} onPress={() => router.back()} className="flex-1" />
      </View>
      
      {/* Footer Reply area */}
      <View className="px-4 py-4 mb-2 flex-row items-center">
        <View className="flex-1 h-12 border border-white/40 rounded-full px-5 justify-center bg-black/20">
          <Text className="text-white/80 font-medium text-sm">Send message</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
