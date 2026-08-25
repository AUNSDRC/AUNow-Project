import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Image as ImageIcon, MapPin, Smile, Globe } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreatePost() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  
  const [content, setContent] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} className="p-1">
          <X size={24} color={foregroundColor} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={0.7}
          disabled={!content.trim()}
          className={`px-5 py-1.5 rounded-full ${content.trim() ? 'bg-primary-light dark:bg-primary-dark' : 'bg-primary-light/50 dark:bg-primary-dark/50'}`}
        >
          <Text className="text-white font-bold text-base">Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row">
          <Image 
            source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' }}
            className="w-10 h-10 rounded-full mr-3 border border-border-light dark:border-border-dark"
          />
          <View className="flex-1 pt-1">
            <TouchableOpacity activeOpacity={0.7} className="flex-row items-center border border-primary-light/30 dark:border-primary-dark/30 rounded-full px-2.5 py-1 self-start mb-3">
              <Text className="text-primary-light dark:text-primary-dark font-medium text-xs mr-1">Everyone</Text>
              <Globe size={12} color={primaryColor} />
            </TouchableOpacity>

            <TextInput
              className="text-foreground-light dark:text-foreground-dark text-lg leading-6"
              placeholder="What's happening?"
              placeholderTextColor={isDark ? '#475569' : '#9CA3AF'}
              multiline
              autoFocus
              value={content}
              onChangeText={setContent}
              style={{ textAlignVertical: 'top' }}
            />
          </View>
        </View>
      </ScrollView>

      {/* Toolbar */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View className="flex-row items-center px-4 py-3 border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
          <TouchableOpacity className="p-2 mr-2">
            <ImageIcon size={22} color={primaryColor} />
          </TouchableOpacity>
          <TouchableOpacity className="p-2 mr-2">
            <MapPin size={22} color={primaryColor} />
          </TouchableOpacity>
          <TouchableOpacity className="p-2">
            <Smile size={22} color={primaryColor} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
