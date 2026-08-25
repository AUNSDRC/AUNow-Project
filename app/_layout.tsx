import "../global.css";
import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'nativewind';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: isDark ? '#0F172A' : '#FFFFFF' } }}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="explore" options={{ animation: 'none' }} />
        <Stack.Screen name="notifications" options={{ animation: 'none' }} />
        <Stack.Screen name="updates" options={{ animation: 'none' }} />
        <Stack.Screen name="post/[id]" />
        <Stack.Screen name="announcement/[id]" />
        <Stack.Screen name="hashtag/[tag]" />
        
        {/* Creation Modals */}
        <Stack.Screen name="create/post" options={{ presentation: 'modal' }} />
        <Stack.Screen name="create/announcement" options={{ presentation: 'modal' }} />
        <Stack.Screen name="create/story" options={{ presentation: 'modal' }} />
        <Stack.Screen name="create/message" options={{ presentation: 'modal' }} />
        <Stack.Screen name="create/reply" options={{ presentation: 'modal' }} />
        <Stack.Screen name="story/[id]" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
        <Stack.Screen name="messages/[id]" />
        <Stack.Screen name="login" options={{ animation: 'fade' }} />
        <Stack.Screen name="settings" />
      </Stack>
    </SafeAreaProvider>
  );
}
