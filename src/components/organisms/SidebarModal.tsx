import React from 'react';
import { View, Text, TouchableOpacity, Modal, Image, TouchableWithoutFeedback } from 'react-native';
import { User, Bookmark, Settings, Moon, Sun, LogOut, HelpCircle } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SidebarModalProps {
  visible: boolean;
  onClose: () => void;
}

export const SidebarModal = ({ visible, onClose }: SidebarModalProps) => {
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const iconColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  
  const toggleTheme = () => {
    setColorScheme(isDark ? 'light' : 'dark');
  };

  const handleNavigate = (path: string) => {
    onClose();
    router.push(path);
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 flex-row">
        {/* Sidebar */}
        <View 
          className="w-3/4 max-w-[300px] h-full bg-background-light dark:bg-background-dark shadow-xl"
          style={{ paddingTop: Math.max(insets.top, 20), paddingBottom: Math.max(insets.bottom, 20) }}
        >
          {/* Header */}
          <View className="px-6 py-4 border-b border-border-light dark:border-border-dark flex-row justify-between items-start">
            <View>
              <Image 
                source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' }}
                className="w-16 h-16 rounded-full mb-3 border-2 border-primary-light dark:border-primary-dark"
              />
              <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Tameem Muhammed</Text>
              <Text className="text-muted-light dark:text-muted-dark mt-1">@tameem.m</Text>
              
              <View className="flex-row items-center mt-3">
                <View className="flex-row items-center mr-4">
                  <Text className="font-bold text-foreground-light dark:text-foreground-dark mr-1">245</Text>
                  <Text className="text-muted-light dark:text-muted-dark text-xs">Following</Text>
                </View>
                <View className="flex-row items-center">
                  <Text className="font-bold text-foreground-light dark:text-foreground-dark mr-1">1,042</Text>
                  <Text className="text-muted-light dark:text-muted-dark text-xs">Followers</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Menu Items */}
          <View className="flex-1 py-4">
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={() => handleNavigate('/profile/me')}
              className="flex-row items-center px-6 py-4"
            >
              <User size={24} color={iconColor} />
              <View className="w-4" />
              <Text className="text-foreground-light dark:text-foreground-dark text-lg font-medium">Profile</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={() => { onClose(); /* Handle bookmarks */ }}
              className="flex-row items-center px-6 py-4"
            >
              <Bookmark size={24} color={iconColor} />
              <View className="w-4" />
              <Text className="text-foreground-light dark:text-foreground-dark text-lg font-medium">Bookmarks</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={() => handleNavigate('/settings')}
              className="flex-row items-center px-6 py-4"
            >
              <Settings size={24} color={iconColor} />
              <View className="w-4" />
              <Text className="text-foreground-light dark:text-foreground-dark text-lg font-medium">Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.7} 
              className="flex-row items-center px-6 py-4"
            >
              <HelpCircle size={24} color={iconColor} />
              <View className="w-4" />
              <Text className="text-foreground-light dark:text-foreground-dark text-lg font-medium">Help & Support</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Actions */}
          <View className="px-6 py-4 border-t border-border-light dark:border-border-dark">
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={toggleTheme}
              className="flex-row items-center py-3"
            >
              {isDark ? <Sun size={24} color={iconColor} /> : <Moon size={24} color={iconColor} />}
              <View className="w-4" />
              <Text className="text-foreground-light dark:text-foreground-dark text-lg font-medium">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={() => {
                onClose();
                router.replace('/login');
              }}
              className="flex-row items-center py-3 mt-2"
            >
              <LogOut size={24} color="#EF4444" />
              <View className="w-4" />
              <Text className="text-red-500 text-lg font-medium">Log Out</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Overlay to close */}
        <TouchableWithoutFeedback onPress={onClose}>
          <View className="flex-1 bg-black/60" />
        </TouchableWithoutFeedback>
      </View>
    </Modal>
  );
};
