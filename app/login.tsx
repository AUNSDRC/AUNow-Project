import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  const handleLogin = () => {
    // Mock login - just route to home
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 px-6 justify-center"
      >
        <View className="items-center mb-10">
          <View className="w-20 h-20 bg-primary-light dark:bg-primary-dark rounded-3xl items-center justify-center mb-6 shadow-xl">
            <Text className="text-white text-3xl font-extrabold italic tracking-wider">AU</Text>
          </View>
          <Text className="text-3xl font-bold text-foreground-light dark:text-foreground-dark mb-2">Welcome Back</Text>
          <Text className="text-muted-light dark:text-muted-dark text-base text-center">Sign in to AUNow to see what's happening on campus.</Text>
        </View>

        <View className="space-y-4 mb-6">
          {/* Email Input */}
          <View>
            <Text className="text-foreground-light dark:text-foreground-dark font-medium mb-2 ml-1">Email</Text>
            <View className="flex-row items-center bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl px-4 py-3">
              <Mail size={20} color={mutedColor} />
              <TextInput 
                value={email}
                onChangeText={setEmail}
                placeholder="AUN Email (@aun.edu.ng)"
                placeholderTextColor={mutedColor}
                keyboardType="email-address"
                autoCapitalize="none"
                className="flex-1 ml-3 text-foreground-light dark:text-foreground-dark text-base pt-0 pb-0"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mt-4">
            <Text className="text-foreground-light dark:text-foreground-dark font-medium mb-2 ml-1">Password</Text>
            <View className="flex-row items-center bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl px-4 py-3">
              <Lock size={20} color={mutedColor} />
              <TextInput 
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor={mutedColor}
                secureTextEntry={!showPassword}
                className="flex-1 ml-3 text-foreground-light dark:text-foreground-dark text-base pt-0 pb-0"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="ml-2 p-1">
                {showPassword ? <EyeOff size={20} color={mutedColor} /> : <Eye size={20} color={mutedColor} />}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.7} className="items-end mb-8">
          <Text className="text-primary-light dark:text-primary-dark font-medium">Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={handleLogin}
          className="bg-primary-light dark:bg-primary-dark py-4 rounded-xl items-center shadow-lg shadow-primary-light/30 dark:shadow-primary-dark/30"
        >
          <Text className="text-white font-bold text-lg">Sign In</Text>
        </TouchableOpacity>
        
        <View className="flex-row justify-center mt-8">
          <Text className="text-muted-light dark:text-muted-dark">New to AUNow? </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text className="text-primary-light dark:text-primary-dark font-bold">Request Access</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
