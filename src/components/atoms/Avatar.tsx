import React from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

interface AvatarProps {
  uri: string;
  handle?: string;
  isOrg?: boolean;
  size?: number;
  className?: string;
  onPress?: () => void;
}

export const Avatar = ({ 
  uri, 
  handle, 
  isOrg = false, 
  size = 48, 
  className = '',
  onPress 
}: AvatarProps) => {
  const router = useRouter();

  const handlePress = (e: any) => {
    e.stopPropagation();
    if (onPress) {
      onPress();
    } else if (handle) {
      router.push(`/profile/${handle}`);
    }
  };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={handlePress}>
      <Image 
        source={{ uri }} 
        style={{ width: size, height: size }}
        className={`${isOrg ? 'rounded-xl' : 'rounded-full'} ${className}`}
      />
    </TouchableOpacity>
  );
};
