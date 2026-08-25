import React from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Search } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

const CONTACTS = [
  { id: '1', name: 'Sarah', handle: 'sarah.j', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d' },
  { id: '2', name: 'AUN SGA', handle: 'aun_sga', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', isOrg: true },
  { id: '3', name: 'John Doe', handle: 'john.doe', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d' },
  { id: '4', name: 'IT Dept', handle: 'aun_it', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d', isOrg: true },
];

export default function NewMessageModal() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';

  const startChat = (id: string) => {
    router.replace(`/messages/${id}`);
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="p-1 -ml-1">
          <X size={24} color={foregroundColor} />
        </TouchableOpacity>
        <Text className="font-bold text-lg text-foreground-light dark:text-foreground-dark">New Message</Text>
        <View className="w-8" />
      </View>

      <View className="px-4 py-3 border-b border-border-light dark:border-border-dark flex-row items-center">
        <Text className="text-foreground-light dark:text-foreground-dark font-medium mr-3">To:</Text>
        <TextInput 
          placeholder="Search people or orgs..."
          placeholderTextColor={mutedColor}
          className="flex-1 text-foreground-light dark:text-foreground-dark py-1"
          autoFocus
        />
      </View>

      <FlatList 
        data={CONTACTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => startChat(item.id)}
            className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark/50"
          >
            <Image 
              source={{ uri: item.avatar }}
              className={`w-12 h-12 mr-3 ${item.isOrg ? 'rounded-xl' : 'rounded-full'}`}
            />
            <View>
              <Text className="font-bold text-foreground-light dark:text-foreground-dark text-base">{item.name}</Text>
              <Text className="text-muted-light dark:text-muted-dark text-sm">@{item.handle}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
