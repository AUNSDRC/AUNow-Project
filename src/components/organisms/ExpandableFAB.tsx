import React, { useState } from 'react';
import { View, TouchableOpacity, Text, Animated } from 'react-native';
import { Plus, Megaphone, Edit3, X, Camera } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';

export default function ExpandableFAB() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  const navigateTo = (path: '/create/post' | '/create/announcement' | '/create/story') => {
    setIsOpen(false);
    router.push(path);
  };

  return (
    <View className="absolute bottom-28 right-4 items-end z-50">
      {isOpen && (
        <View className="mb-4 items-end">
          <TouchableOpacity 
            activeOpacity={0.8} 
            onPress={() => navigateTo('/create/story')}
            className="flex-row items-center mb-3"
          >
            <View className="bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-lg mr-3 shadow-sm border border-border-light dark:border-border-dark">
              <Text className="font-bold text-foreground-light dark:text-foreground-dark text-sm">Story</Text>
            </View>
            <View className="w-12 h-12 bg-card-light dark:bg-card-dark border border-primary-light dark:border-primary-dark rounded-full items-center justify-center shadow-lg">
              <Camera size={20} color={isDark ? '#4A4DDF' : '#202173'} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8} 
            onPress={() => navigateTo('/create/announcement')}
            className="flex-row items-center mb-3"
          >
            <View className="bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-lg mr-3 shadow-sm border border-border-light dark:border-border-dark">
              <Text className="font-bold text-foreground-light dark:text-foreground-dark text-sm">Announcement</Text>
            </View>
            <View className="w-12 h-12 bg-card-light dark:bg-card-dark border border-primary-light dark:border-primary-dark rounded-full items-center justify-center shadow-lg">
              <Megaphone size={20} color={isDark ? '#4A4DDF' : '#202173'} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8} 
            onPress={() => navigateTo('/create/post')}
            className="flex-row items-center"
          >
            <View className="bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-lg mr-3 shadow-sm border border-border-light dark:border-border-dark">
              <Text className="font-bold text-foreground-light dark:text-foreground-dark text-sm">Post</Text>
            </View>
            <View className="w-12 h-12 bg-primary-light dark:bg-primary-dark rounded-full items-center justify-center shadow-lg">
              <Edit3 size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity 
        activeOpacity={0.8} 
        onPress={toggleOpen}
        className="w-14 h-14 bg-primary-light dark:bg-primary-dark rounded-full items-center justify-center shadow-xl"
      >
        {isOpen ? (
          <X size={28} color="#FFFFFF" />
        ) : (
          <Plus size={28} color="#FFFFFF" />
        )}
      </TouchableOpacity>
    </View>
  );
};
