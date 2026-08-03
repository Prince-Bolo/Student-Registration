import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
  navigation: any;
  route: any;
};

export default function ProfileScreen({ navigation, route }: Props) {
  // The name was passed from HomeScreen using navigate('Profile', { name })
  // The ?? part is a fallback in case nothing was passed.
  const name = route.params?.name ?? 'Student Name';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          {/* Takes the first letter of the name */}
          <Text style={styles.avatarText}>{name.charAt(0)}</Text>
        </View>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.subtitle}>Bachelor of Science in Information Technology</Text>
      </View>

      <Text style={styles.sectionTitle}>STUDENT INFORMATION</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>2022-00000</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Year level</Text>
        <Text style={styles.value}>4th Year</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Department</Text>
        <Text style={styles.value}>Computer Studies</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>Enrolled</Text>
      </View>

      <View style={{ height: 12 }} />

      <Text style={styles.sectionTitle}>CURRENT SUBJECTS</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Application Development</Text>
        <Text style={styles.cardText}>CC400 / CS106 - 3 units</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Enterprise Architecture</Text>
        <Text style={styles.cardText}>3 units</Text>
      </View>

      <TouchableOpacity
        style={styles.outlineButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.outlineButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
