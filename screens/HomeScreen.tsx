import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/styles';

// TypeScript type for the props this screen receives.
type Props = {
  navigation: any;
};

// Change these to your own details
const STUDENT_NAME = 'Prince Venmar T. Bolo';
const STUDENT_COURSE = 'BSIT - 4th Year';

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SP</Text>
        </View>
        <Text style={styles.title}>Welcome, {STUDENT_NAME}</Text>
        <Text style={styles.subtitle}>{STUDENT_COURSE}</Text>
      </View>

      <Text style={styles.sectionTitle}>MENU</Text>

      {/* navigation.navigate moves to a screen registered in App.tsx */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Profile', { name: STUDENT_NAME })}
      >
        <Text style={styles.buttonText}>My Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.buttonText}>About</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Contact')}
      >
        <Text style={styles.buttonText}>Contact</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Student Portal v1.0</Text>
    </ScrollView>
  );
}
