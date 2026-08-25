import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Edit, MoreVertical } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { BottomTabs } from '../src/components/organisms/BottomTabs';

// Mock data
const DUMMY_CHATS = [
  {
    id: '1',
    user: { name: 'Sarah', handle: 'sarah.j', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
    lastMessage: 'Are we still on for the study group?',
    time: '2h',
    unread: 2,
  },
  {
    id: '2',
    user: { name: 'AUN SGA', handle: 'aun_sga', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', isOrg: true },
    lastMessage: 'Thanks for submitting the proposal.',
    time: '5h',
    unread: 0,
  },
  {
    id: '3',
    user: { name: 'John Doe', handle: 'john.doe', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d' },
    lastMessage: 'Lol check out this post 😂',
    time: '1d',
    unread: 1,
  },
];

export default function MessagesScreen() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark z-10">
        <Text className="font-bold text-2xl text-foreground-light dark:text-foreground-dark">Messages</Text>
        <View className="flex-row items-center">
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => router.push('/create/message')}
            className="mr-4"
          >
            <Edit size={24} color={foregroundColor} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <MoreVertical size={24} color={foregroundColor} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View className="px-4 py-3 border-b border-border-light dark:border-border-dark">
        <View className="flex-row items-center bg-card-light dark:bg-card-dark rounded-xl px-3 py-2 border border-border-light dark:border-border-dark">
          <Search size={20} color={mutedColor} />
          <TextInput 
            placeholder="Search messages..."
            placeholderTextColor={mutedColor}
            className="flex-1 ml-2 text-foreground-light dark:text-foreground-dark p-0"
          />
        </View>
      </View>

      {/* Chat List */}
      <FlatList 
        data={DUMMY_CHATS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => router.push(`/messages/${item.id}`)}
            className="flex-row items-center px-4 py-4 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark"
          >
            <Image 
              source={{ uri: item.user.avatar }}
              className={`w-14 h-14 mr-4 ${item.user.isOrg ? 'rounded-xl' : 'rounded-full'} border border-border-light dark:border-border-dark`}
            />
            <View className="flex-1">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="font-bold text-base text-foreground-light dark:text-foreground-dark">{item.user.name}</Text>
                <Text className="text-muted-light dark:text-muted-dark text-xs">{item.time}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text 
                  className={`text-sm flex-1 mr-4 ${item.unread > 0 ? 'font-bold text-foreground-light dark:text-foreground-dark' : 'text-muted-light dark:text-muted-dark'}`}
                  numberOfLines={1}
                >
                  {item.lastMessage}
                </Text>
                {item.unread > 0 && (
                  <View className="bg-primary-light dark:bg-primary-dark w-5 h-5 rounded-full items-center justify-center">
                    <Text className="text-white text-[10px] font-bold">{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <BottomTabs />
    </SafeAreaView>
  );
}
