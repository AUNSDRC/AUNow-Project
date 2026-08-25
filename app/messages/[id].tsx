import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, MoreVertical, Phone, Video, Send, Plus, ImageIcon, Smile } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Use same dummy chats for basic info
const DUMMY_CHATS = [
  {
    id: '1',
    user: { name: 'Sarah', handle: 'sarah.j', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
  },
  {
    id: '2',
    user: { name: 'AUN SGA', handle: 'aun_sga', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', isOrg: true },
  },
  {
    id: '3',
    user: { name: 'John Doe', handle: 'john.doe', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d' },
  },
];

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';

  const chatInfo = DUMMY_CHATS.find(c => c.id === id) || DUMMY_CHATS[0];

  const [message, setMessage] = useState('');
  
  // Dummy message history
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hey!', isMe: false, time: '10:00 AM' },
    { id: '2', text: 'Are we still on for the study group?', isMe: false, time: '10:01 AM' },
    { id: '3', text: 'Yes, definitely. 2 PM at the library?', isMe: true, time: '10:05 AM' },
    { id: '4', text: 'Perfect. See you then!', isMe: false, time: '10:10 AM' },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        { id: Date.now().toString(), text: message.trim(), isMe: true, time: 'Now' }
      ]);
      setMessage('');
    }
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark shadow-sm">
        <View className="flex-row items-center">
          <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-3 p-1 -ml-1">
            <ArrowLeft size={24} color={foregroundColor} />
          </TouchableOpacity>
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => router.push(`/profile/${chatInfo.user.handle}`)}
            className="flex-row items-center"
          >
            <Image 
              source={{ uri: chatInfo.user.avatar }}
              className={`w-10 h-10 mr-3 border border-border-light dark:border-border-dark ${chatInfo.user.isOrg ? 'rounded-lg' : 'rounded-full'}`}
            />
            <View>
              <Text className="font-bold text-base text-foreground-light dark:text-foreground-dark">{chatInfo.user.name}</Text>
              <Text className="text-muted-light dark:text-muted-dark text-xs">Active now</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center space-x-4">
          <TouchableOpacity activeOpacity={0.7}>
            <Phone size={22} color={primaryColor} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} className="ml-4">
            <Video size={24} color={primaryColor} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat Area */}
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView className="flex-1 px-4 py-4" contentContainerStyle={{ paddingBottom: 20 }}>
          <Text className="text-center text-muted-light dark:text-muted-dark text-xs mb-6 mt-2">Today 10:00 AM</Text>
          
          {messages.map((msg) => (
            <View 
              key={msg.id} 
              className={`mb-4 max-w-[75%] ${msg.isMe ? 'self-end' : 'self-start'}`}
            >
              <View 
                className={`px-4 py-2.5 rounded-2xl ${
                  msg.isMe 
                    ? 'bg-primary-light dark:bg-primary-dark rounded-br-sm' 
                    : 'bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-bl-sm'
                }`}
              >
                <Text className={`text-[15px] ${msg.isMe ? 'text-white' : 'text-foreground-light dark:text-foreground-dark'}`}>
                  {msg.text}
                </Text>
              </View>
              <Text className={`text-[10px] text-muted-light dark:text-muted-dark mt-1 ${msg.isMe ? 'text-right' : 'text-left'}`}>
                {msg.time}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View 
          className="flex-row items-end px-3 py-3 border-t border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark"
          style={{ paddingBottom: Math.max(insets.bottom, 12) }}
        >
          <TouchableOpacity activeOpacity={0.7} className="p-2 mr-1">
            <Plus size={24} color={mutedColor} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} className="p-2 mr-2">
            <ImageIcon size={22} color={mutedColor} />
          </TouchableOpacity>
          
          <View className="flex-1 flex-row items-center bg-background-light dark:bg-background-dark rounded-2xl px-4 py-1.5 border border-border-light dark:border-border-dark min-h-[44px] max-h-24">
            <TextInput 
              value={message}
              onChangeText={setMessage}
              placeholder="Message..."
              placeholderTextColor={mutedColor}
              multiline
              className="flex-1 text-foreground-light dark:text-foreground-dark text-[15px] pt-2 pb-2"
            />
            <TouchableOpacity activeOpacity={0.7} className="ml-2">
              <Smile size={20} color={mutedColor} />
            </TouchableOpacity>
          </View>

          {message.trim().length > 0 && (
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={handleSend}
              className="ml-3 mb-1 p-2 bg-primary-light dark:bg-primary-dark rounded-full items-center justify-center h-10 w-10"
            >
              <Send size={18} color="#FFF" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
