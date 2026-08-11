import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/theme';
import { getStudent, Student } from '../storage/studentStorage';
import { avatars } from '../assets/avatars';

type Props = { navigation: any };

export default function HomeScreen({ navigation }: Props) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadStudent() {
    const saved = await getStudent();
    setStudent(saved);
    setLoading(false);
  }

  useEffect(() => {
    loadStudent();
    const unsubscribe = navigation.addListener('focus', loadStudent);
    return unsubscribe;
  }, [navigation]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>Student Registration</Text>
      <Text style={styles.pageSubtitle}>
        Register once and the details stay on this device, even after the app is
        closed and reopened.
      </Text>

      <Text style={styles.sectionLabel}>CURRENT RECORD</Text>

      { }
      {loading ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Checking storage...</Text>
        </View>
      ) : student ? (
        <View style={styles.previewCard}>
          <Image source={avatars[student.avatar]} style={styles.previewImage} />
          <View style={styles.previewTextBox}>
            <Text style={styles.previewName}>{student.fullName}</Text>
            <Text style={styles.previewMeta}>
              {student.studentId} · {student.yearLevel}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            No student is registered yet.{'\n'}Fill in the form to save one.
          </Text>
        </View>
      )}

      <Text style={styles.sectionLabel}>MENU</Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() =>
          navigation.navigate('Registration', { student: student })
        }
      >
        <Text style={styles.primaryButtonText}>
          {student ? 'Edit registration' : 'Register a student'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.ghostButton}
        onPress={() => navigation.navigate('SavedInfo')}
      >
        <Text style={styles.ghostButtonText}>View saved information</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
