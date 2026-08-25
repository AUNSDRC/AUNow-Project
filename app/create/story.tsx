import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Camera, Zap, Type } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateStory() {
  const router = useRouter();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-black">
      {/* Top Header Options */}
      <View className="flex-row items-center justify-between px-4 py-3 absolute top-10 w-full z-50">
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} className="p-2 bg-black/40 rounded-full">
          <X size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View className="flex-row">
          <TouchableOpacity activeOpacity={0.7} className="p-2 bg-black/40 rounded-full">
            <Zap size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Camera Placeholder Area */}
      <View className="flex-1 justify-center items-center bg-gray-900 rounded-3xl mx-1 mt-14 mb-24 overflow-hidden">
        <Text className="text-white/50 mb-4 font-bold">Camera View</Text>
        <Camera size={64} color="#333" />
      </View>

      {/* Bottom Controls */}
      <View className="flex-row items-center justify-around pb-10 pt-4 px-6 absolute bottom-0 w-full bg-black">
        {/* Gallery Button */}
        <TouchableOpacity activeOpacity={0.7} className="items-center">
          <View className="w-10 h-10 border-2 border-white rounded-lg items-center justify-center overflow-hidden">
             <Image 
               source={{ uri: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&q=80' }} 
               className="w-full h-full" 
             />
          </View>
        </TouchableOpacity>
        
        {/* Shutter Button */}
        <TouchableOpacity activeOpacity={0.8} className="w-20 h-20 rounded-full border-4 border-white p-1">
          <View className="flex-1 bg-white rounded-full" />
        </TouchableOpacity>

        {/* Text Story Button */}
        <TouchableOpacity activeOpacity={0.7} className="w-10 h-10 bg-white/20 rounded-full items-center justify-center">
          <Type size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
