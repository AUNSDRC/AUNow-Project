import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, GraduationCap, Building2, Users } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Post } from '../../src/components/organisms/Post';
import { Announcement } from '../../src/components/organisms/Announcement';
import { DUMMY_POSTS } from '../../src/data/dummyData';

export default function Profile() {
  const { handle } = useLocalSearchParams();
  const router = useRouter();
  
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  const [activeTab, setActiveTab] = useState('posts');
  
  const isMe = handle === 'me';
  
  // Dummy profile info based on PDF specs
  const profile = {
    name: isMe ? 'Tameem Muhammed' : handle === 'aun_admin' ? 'AUN Administration' : handle === 'cs_dept' ? 'Computer Science Dept' : 'John Doe',
    handle: isMe ? 'tameem.m' : handle,
    avatar: isMe ? 'https://i.pravatar.cc/150?u=a042581f4e29026024d' : handle === 'aun_admin' ? 'https://i.pravatar.cc/150?u=a042581f4e29026706d' : handle === 'cs_dept' ? 'https://i.pravatar.cc/150?u=a042581f4e29026707d' : 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    bio: handle === 'cs_dept' ? 'Official page for the Computer Science Department at the American University of Nigeria. 💻' : handle === 'aun_admin' ? 'Official announcements and updates from the AUN Administration.' : 'Software Engineering student at AUN. Passionate about building things that matter. 🚀',
    major: 'Software Engineering',
    minor: 'Mathematics',
    year: 'Junior (Class of 2027)',
    department: 'School of IT & Computing (SITC)',
    organizations: ['SGA IT Director', 'Tech Club President'],
    following: handle === 'aun_admin' ? 0 : 245,
    followers: handle === 'aun_admin' ? 4500 : handle === 'cs_dept' ? 1200 : 1042,
    posts: handle === 'aun_admin' ? 512 : 128,
    isOrg: handle === 'aun_admin' || handle === 'cs_dept',
  };

  const profilePosts = DUMMY_POSTS.filter(p => p.type === (profile.isOrg ? 'announcement' : 'post'));

  const renderHeader = () => (
    <View className="bg-background-light dark:bg-background-dark">
      {/* Instagram-style Top Section */}
      <View className="flex-row items-center justify-between px-4 pt-5 pb-3">
        {/* DP */}
        <Image 
          source={{ uri: profile.avatar }}
          className={`w-20 h-20 border border-border-light dark:border-border-dark ${profile.isOrg ? 'rounded-2xl' : 'rounded-full'}`}
        />
        
        {/* Stats on the right */}
        <View className="flex-1 flex-row justify-around ml-6">
          <View className="items-center">
            <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">{profile.posts}</Text>
            <Text className="text-muted-light dark:text-muted-dark text-xs mt-0.5">Posts</Text>
          </View>
          <View className="items-center">
            <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">{profile.followers}</Text>
            <Text className="text-muted-light dark:text-muted-dark text-xs mt-0.5">Followers</Text>
          </View>
          {!profile.isOrg && (
            <View className="items-center">
              <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">{profile.following}</Text>
              <Text className="text-muted-light dark:text-muted-dark text-xs mt-0.5">Following</Text>
            </View>
          )}
        </View>
      </View>

      {/* Bio and Academic Info */}
      <View className="px-4 py-2">
        <View className="flex-row items-center">
          <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">{profile.name}</Text>
          {profile.isOrg && (
            <View className="bg-primary-light/20 dark:bg-primary-dark/20 px-2 py-0.5 rounded-full ml-2">
              <Text className="text-primary-light dark:text-primary-dark text-[10px] font-bold">Official Org</Text>
            </View>
          )}
        </View>
        <Text className="text-muted-light dark:text-muted-dark text-sm mb-3">@{profile.handle}</Text>
        
        <Text className="text-foreground-light dark:text-foreground-dark text-base leading-5 mb-4">{profile.bio}</Text>
        
        {/* Academic Details (Badges) */}
        {!profile.isOrg && (
          <View className="flex-row flex-wrap mb-6 mt-2">
          {/* Major Badge */}
          <View className="flex-row items-center bg-primary-light/15 dark:bg-primary-dark/20 px-3 py-1.5 rounded-lg mr-2 mb-2 gap-1.5">
            <BookOpen size={14} color={primaryColor} />
            <Text className="text-primary-light dark:text-primary-dark text-xs font-bold">{profile.major}</Text>
          </View>
          
          {/* Minor Badge */}
          {profile.minor && (
            <View className="flex-row items-center bg-primary-light/15 dark:bg-primary-dark/20 px-3 py-1.5 rounded-lg mr-2 mb-2 gap-1.5">
              <BookOpen size={14} color={primaryColor} />
              <Text className="text-primary-light dark:text-primary-dark text-xs font-bold">Minor: {profile.minor}</Text>
            </View>
          )}

          {/* Year Badge */}
          <View className="flex-row items-center bg-border-light/50 dark:bg-border-dark/50 px-3 py-1.5 rounded-lg mr-2 mb-2 gap-1.5">
            <GraduationCap size={14} color={mutedColor} />
            <Text className="text-foreground-light dark:text-foreground-dark text-xs font-medium">{profile.year}</Text>
          </View>
          
          {/* Dept Badge */}
          <View className="flex-row items-center bg-border-light/50 dark:bg-border-dark/50 px-3 py-1.5 rounded-lg mr-2 mb-2 gap-1.5">
            <Building2 size={14} color={mutedColor} />
            <Text className="text-foreground-light dark:text-foreground-dark text-xs font-medium">{profile.department}</Text>
          </View>
          
          {/* Orgs Badges */}
          {profile.organizations.map((org, idx) => (
            <View key={idx} className="flex-row items-center bg-border-light/50 dark:bg-border-dark/50 px-3 py-1.5 rounded-lg mr-2 mb-2 gap-1.5">
              <Users size={14} color={mutedColor} />
              <Text className="text-foreground-light dark:text-foreground-dark text-xs font-medium">{org}</Text>
            </View>
          ))}
        </View>
        )}

        {/* Action Buttons */}
        <View className="flex-row mt-2">
          <TouchableOpacity 
            activeOpacity={0.8} 
            className={`flex-1 items-center py-2.5 rounded-xl mr-3 ${isMe ? 'bg-border-light/40 dark:bg-border-dark/40 border border-border-light dark:border-border-dark' : 'bg-primary-light dark:bg-primary-dark'}`}
          >
            <Text className={`font-bold ${isMe ? 'text-foreground-light dark:text-foreground-dark' : 'text-background-light dark:text-background-dark'}`}>
              {isMe ? 'Edit Profile' : 'Follow'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            activeOpacity={0.8} 
            className="flex-1 items-center py-2.5 rounded-xl bg-border-light/40 dark:bg-border-dark/40 border border-border-light dark:border-border-dark"
          >
            <Text className="font-bold text-foreground-light dark:text-foreground-dark">Share Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View className="flex-row border-t border-border-light dark:border-border-dark mt-5 bg-background-light dark:bg-background-dark">
        {['posts', 'replies', 'reposts', 'media'].map((tab) => (
          <TouchableOpacity 
            key={tab}
            activeOpacity={0.7} 
            onPress={() => setActiveTab(tab)} 
            className={`flex-1 items-center py-3 border-b-2 ${activeTab === tab ? 'border-primary-light dark:border-primary-dark' : 'border-transparent'}`}
          >
            <Text className={`font-bold capitalize text-xs sm:text-sm ${activeTab === tab ? 'text-primary-light dark:text-primary-dark' : 'text-muted-light dark:text-muted-dark'}`}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Top Nav Bar */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-6">
          <ArrowLeft size={24} color={foregroundColor} />
        </TouchableOpacity>
        <View>
          <Text className="font-bold text-lg text-foreground-light dark:text-foreground-dark">@{profile.handle}</Text>
        </View>
      </View>

      <FlatList
        data={profilePosts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => item.type === 'announcement' ? <Announcement post={item as any} /> : <Post post={item as any} />}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
