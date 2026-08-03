import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
  navigation: any;
};

export default function ContactScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text style={styles.subtitle}>
        Reach the registrar or the IT department during office hours.
      </Text>

      <View style={{ height: 24 }} />

      <Text style={styles.sectionTitle}>SCHOOL</Text>

      {/* Each row uses flexDirection row so the label sits on the left
          and the value on the right */}
      <View style={styles.row}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>registrar@school.edu.ph</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>(063) 000 0000</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Office hours</Text>
        <Text style={styles.value}>Mon to Fri, 8AM to 5PM</Text>
      </View>

      <View style={{ height: 12 }} />

      <Text style={styles.sectionTitle}>ADDRESS</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          Quezon Avenue Extension{'\n'}
          Iligan City, Lanao del Norte{'\n'}
          Philippines
        </Text>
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
