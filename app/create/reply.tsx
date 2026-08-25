import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { X, Image as ImageIcon, Camera, Smile } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateReplyModal() {
  const router = useRouter();
  const { replyToHandle } = useLocalSearchParams();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [content, setContent] = useState('');
  
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  const handlePost = () => {
    // Mock posting reply
    router.back();
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="p-1 -ml-1">
          <X size={24} color={foregroundColor} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={content.trim() ? 0.8 : 1}
          onPress={content.trim() ? handlePost : undefined}
          className={`px-5 py-1.5 rounded-full ${content.trim() ? 'bg-primary-light dark:bg-primary-dark' : 'bg-primary-light/50 dark:bg-primary-dark/50'}`}
        >
          <Text className="text-white font-bold text-sm">Reply</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1"
      >
        <ScrollView className="flex-1 px-4 py-4">
          <View className="flex-row items-start">
            <Image 
              source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' }}
              className="w-12 h-12 rounded-full mr-3 border border-border-light dark:border-border-dark"
            />
            <View className="flex-1 pt-1">
              {replyToHandle && (
                <Text className="text-muted-light dark:text-muted-dark text-sm mb-1">
                  Replying to <Text className="text-primary-light dark:text-primary-dark font-medium">@{replyToHandle}</Text>
                </Text>
              )}
              <TextInput 
                value={content}
                onChangeText={setContent}
                placeholder="Post your reply"
                placeholderTextColor={mutedColor}
                multiline
                autoFocus
                className="text-foreground-light dark:text-foreground-dark text-lg pt-0"
              />
            </View>
          </View>
        </ScrollView>

        {/* Toolbar */}
        <View className="flex-row items-center px-4 py-3 border-t border-border-light dark:border-border-dark">
          <TouchableOpacity activeOpacity={0.7} className="mr-5">
            <ImageIcon size={22} color={primaryColor} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} className="mr-5">
            <Camera size={22} color={primaryColor} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} className="mr-5">
            <Smile size={22} color={primaryColor} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
