import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
  navigation: any;
};

export default function AboutScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>About the Portal</Text>
      <Text style={styles.subtitle}>
        A simple mobile app for students to view their information.
      </Text>

      <View style={{ height: 24 }} />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What it does</Text>
        <Text style={styles.cardText}>
          The Student Portal lets a student open their profile, read school
          information, and find contact details without leaving the app.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How it was built</Text>
        <Text style={styles.cardText}>
          Built with React Native and TypeScript. The layout uses Flexbox, the
          design uses the StyleSheet API, and moving between pages uses Stack
          Navigation from React Navigation.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Screens</Text>
        <Text style={styles.cardText}>
          Home, Profile, About, and Contact. Each screen is its own .tsx file
          inside the screens folder.
        </Text>
      </View>

      {/* goBack pops the current screen off the stack */}
      <TouchableOpacity
        style={styles.outlineButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.outlineButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
