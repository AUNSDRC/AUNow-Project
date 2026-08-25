import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Paperclip, Bold, Italic, List, AlignLeft, Image as ImageIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateAnnouncement() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} className="p-1">
          <X size={24} color={foregroundColor} />
        </TouchableOpacity>
        
        <Text className="font-bold text-lg text-foreground-light dark:text-foreground-dark">New Announcement</Text>
        
        <TouchableOpacity 
          activeOpacity={0.7}
          disabled={!content.trim() || !subject.trim()}
          className={`px-4 py-1.5 rounded-full ${content.trim() && subject.trim() ? 'bg-primary-light dark:bg-primary-dark' : 'bg-primary-light/50 dark:bg-primary-dark/50'}`}
        >
          <Text className="text-white font-bold">Publish</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Recipients / Metadata area (mocked) */}
        <View className="px-4 py-3 border-b border-border-light dark:border-border-dark flex-row items-center">
          <Text className="text-muted-light dark:text-muted-dark font-medium w-12">To:</Text>
          <TouchableOpacity activeOpacity={0.7} className="bg-primary-light/10 dark:bg-primary-dark/10 px-3 py-1.5 rounded-md">
            <Text className="text-primary-light dark:text-primary-dark font-bold text-sm">All Students</Text>
          </TouchableOpacity>
        </View>

        {/* Subject Line */}
        <View className="px-4 py-4 border-b border-border-light dark:border-border-dark">
          <TextInput
            className="text-foreground-light dark:text-foreground-dark font-bold text-xl"
            placeholder="Subject"
            placeholderTextColor={isDark ? '#475569' : '#9CA3AF'}
            value={subject}
            onChangeText={setSubject}
          />
        </View>

        {/* Formatting Toolbar */}
        <View className="px-4 py-3 border-b border-border-light dark:border-border-dark flex-row items-center bg-card-light dark:bg-card-dark">
          <TouchableOpacity className="mr-4"><Bold size={18} color={mutedColor} /></TouchableOpacity>
          <TouchableOpacity className="mr-4"><Italic size={18} color={mutedColor} /></TouchableOpacity>
          <View className="w-px h-5 bg-border-light dark:bg-border-dark mr-4" />
          <TouchableOpacity className="mr-4"><AlignLeft size={18} color={mutedColor} /></TouchableOpacity>
          <TouchableOpacity className="mr-4"><List size={18} color={mutedColor} /></TouchableOpacity>
          <View className="w-px h-5 bg-border-light dark:bg-border-dark mr-4" />
          <TouchableOpacity className="mr-4"><Paperclip size={18} color={mutedColor} /></TouchableOpacity>
          <TouchableOpacity><ImageIcon size={18} color={mutedColor} /></TouchableOpacity>
        </View>

        {/* Content Body */}
        <View className="px-4 py-4 flex-1">
          <TextInput
            className="text-foreground-light dark:text-foreground-dark text-base leading-6"
            placeholder="Compose your announcement..."
            placeholderTextColor={isDark ? '#475569' : '#9CA3AF'}
            multiline
            autoFocus
            value={content}
            onChangeText={setContent}
            style={{ textAlignVertical: 'top', minHeight: 300 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
