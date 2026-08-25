import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Home, Search, Bell, Megaphone, Mail } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';

export const BottomTabs = () => {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();
  
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();
  
  const primaryColor = isDark ? '#4A4DDF' : '#202173';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';

  return (
    <View 
      className="flex-row items-center justify-around bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark py-3 px-2"
      style={{ paddingBottom: Math.max(insets.bottom, 16) }}
    >
      <TouchableOpacity 
        activeOpacity={0.7} 
        onPress={() => router.push('/')} 
        className="items-center justify-center p-2"
      >
        <Home size={26} color={pathname === '/' ? primaryColor : mutedColor} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        activeOpacity={0.7} 
        onPress={() => router.push('/explore')} 
        className="items-center justify-center p-2"
      >
        <Search size={26} color={pathname === '/explore' ? primaryColor : mutedColor} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        activeOpacity={0.7} 
        onPress={() => router.push('/notifications')} 
        className="items-center justify-center p-2"
      >
        <Bell size={26} color={pathname === '/notifications' ? primaryColor : mutedColor} />
      </TouchableOpacity>

      <TouchableOpacity 
        activeOpacity={0.7} 
        onPress={() => router.push('/messages')} 
        className="items-center justify-center p-2"
      >
        <Mail size={26} color={pathname === '/messages' ? primaryColor : mutedColor} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        activeOpacity={0.7} 
        onPress={() => router.push('/updates')} 
        className="items-center justify-center p-2"
      >
        <Megaphone size={26} color={pathname === '/updates' ? primaryColor : mutedColor} />
      </TouchableOpacity>
    </View>
  );
};
