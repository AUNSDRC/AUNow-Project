import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(null);

  // Load Inter font 
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null; // for fonts to load before displaying ui
  }

  const handleContinue = () => {
    if (selectedRole) {
      router.push({
        pathname: '/signup',
        params: { role: selectedRole },
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Welcome to AUNow</Text>
        <Text style={styles.subtitle}>Please select your role</Text>
      </View>

      {/* Role Selection Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.roleButton,
            selectedRole === 'student' && styles.selectedRoleButton,
          ]}
          onPress={() => setSelectedRole('student')}
        >
          <Text
            style={[
              styles.roleText,
              selectedRole === 'student' && styles.selectedRoleText,
            ]}
          >
            Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.roleButton,
            selectedRole === 'faculty' && styles.selectedRoleButton,
          ]}
          onPress={() => setSelectedRole('faculty')}
        >
          <Text
            style={[
              styles.roleText,
              selectedRole === 'faculty' && styles.selectedRoleText,
            ]}
          >
            Faculty
          </Text>
        </TouchableOpacity>
      </View>

      {/* Continue Button (Only appears once a role is selected) */}
      <View style={styles.continueContainer}>
        {selectedRole && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontFamily: 'Inter_600SemiBold', 
    fontSize: 24,
    color: '#000000',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular', 
    fontSize: 14,
    color: '#5B5B5B',
    textAlign: 'center',
  },
  buttonsContainer: {
    alignItems: 'center',
    gap: 16,
  },
  roleButton: {
    width: 345,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#5B5B5B', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRoleButton: {
    borderColor: '#7D3030',
    borderWidth: 2,
    backgroundColor: '#F9F2F2',
  },
  roleText: {
    fontFamily: 'Inter_400Regular', 
    fontSize: 20,
    color: '#000000',
  },
  selectedRoleText: {
    fontFamily: 'Inter_500Medium',
    color: '#7D3030',
  },
  continueContainer: {
    height: 70, 
    marginTop: 24,
    justifyContent: 'center',
  },
  continueButton: {
    width: 345,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#7D3030',
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    fontFamily: 'Inter_500Medium', 
    fontSize: 17,
    color: '#FFFFFF',
  },
})