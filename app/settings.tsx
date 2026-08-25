import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Lock, 
  Shield, 
  HelpCircle, 
  Info,
  ChevronRight,
  Moon
} from 'lucide-react-native';

const SETTINGS_SECTIONS = [
  {
    title: 'Account',
    items: [
      { id: 'profile', icon: User, label: 'Edit Profile' },
      { id: 'privacy', icon: Lock, label: 'Privacy & Security' },
    ]
  },
  {
    title: 'Preferences',
    items: [
      { id: 'notifications', icon: Bell, label: 'Notifications' },
      { id: 'theme', icon: Moon, label: 'Dark Mode', isToggle: true },
    ]
  },
  {
    title: 'Support & About',
    items: [
      { id: 'help', icon: HelpCircle, label: 'Help Center' },
      { id: 'guidelines', icon: Shield, label: 'Community Guidelines' },
      { id: 'about', icon: Info, label: 'About AUNow' },
    ]
  }
];

export default function SettingsScreen() {
  const router = useRouter();
  const { colorScheme, setColorScheme } = useColorScheme();
  
  const isDark = colorScheme === 'dark';
  const foregroundColor = isDark ? '#F8FAFC' : '#111827';
  const mutedColor = isDark ? '#94A3B8' : '#6B7280';
  const primaryColor = isDark ? '#4A4DDF' : '#202173';

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark z-10">
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()} className="mr-6 p-1 -ml-1">
          <ArrowLeft size={24} color={foregroundColor} />
        </TouchableOpacity>
        <Text className="font-bold text-xl text-foreground-light dark:text-foreground-dark">Settings</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        {SETTINGS_SECTIONS.map((section, idx) => (
          <View key={idx} className="mt-6">
            <Text className="px-6 text-sm font-bold text-primary-light dark:text-primary-dark mb-2 uppercase tracking-wider">
              {section.title}
            </Text>
            
            <View className="bg-card-light dark:bg-card-dark border-t border-b border-border-light dark:border-border-dark">
              {section.items.map((item, itemIdx) => {
                const Icon = item.icon;
                const isLast = itemIdx === section.items.length - 1;
                
                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={item.isToggle ? 1 : 0.7}
                    className={`flex-row items-center justify-between px-6 py-4 ${!isLast ? 'border-b border-border-light dark:border-border-dark' : ''}`}
                    onPress={() => {
                      if (item.isToggle && item.id === 'theme') {
                        setColorScheme(isDark ? 'light' : 'dark');
                      } else if (!item.isToggle) {
                        // Handle normal navigation
                      }
                    }}
                  >
                    <View className="flex-row items-center">
                      <Icon size={22} color={foregroundColor} />
                      <Text className="text-foreground-light dark:text-foreground-dark text-base font-medium ml-4">
                        {item.label}
                      </Text>
                    </View>
                    
                    {item.isToggle ? (
                      <Switch 
                        value={item.id === 'theme' ? isDark : false}
                        onValueChange={() => {
                          if (item.id === 'theme') setColorScheme(isDark ? 'light' : 'dark');
                        }}
                        trackColor={{ false: '#E5E7EB', true: primaryColor }}
                        thumbColor="#FFFFFF"
                      />
                    ) : (
                      <ChevronRight size={20} color={mutedColor} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}
        
        <View className="items-center mt-12 mb-8">
          <Text className="text-muted-light dark:text-muted-dark font-medium">AUNow v1.0.0</Text>
          <Text className="text-muted-light dark:text-muted-dark text-xs mt-1">Made with ❤️ for AUN</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
