import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { styles } from '../styles/theme';
import { getStudent, deleteStudent, Student } from '../storage/studentStorage';
import { avatars } from '../assets/avatars';

type Props = { navigation: any };

export default function SavedInfoScreen({ navigation }: Props) {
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

  function handleDelete() {
    Alert.alert(
      'Delete record',
      'This permanently removes the saved information from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteStudent();
            setStudent(null);
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.pageSubtitle}>Reading from storage...</Text>
      </ScrollView>
    );
  }

  if (!student) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>Nothing saved</Text>
        <Text style={styles.pageSubtitle}>
          There is no student record on this device right now.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Registration', { student: null })}
        >
          <Text style={styles.primaryButtonText}>Go to the form</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      { }
      <View style={styles.idCard}>
        <View style={styles.idBand}>
          <View style={styles.idHole} />
          <Text style={styles.idBandText}>STUDENT ID</Text>
        </View>

        <View style={styles.idBody}>
          <Image source={avatars[student.avatar]} style={styles.idPhoto} />
          <Text style={styles.idName}>{student.fullName}</Text>
          <Text style={styles.idCourse}>
            {student.course} · {student.yearLevel}
          </Text>

          <View style={styles.idDivider} />

          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Student ID</Text>
            <Text style={styles.idValue}>{student.studentId}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Course</Text>
            <Text style={styles.idValue}>{student.course}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Year Level</Text>
            <Text style={styles.idValue}>{student.yearLevel}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Email</Text>
            <Text style={styles.idValue}>{student.email}</Text>
          </View>
          <View style={styles.idRow}>
            <Text style={styles.idLabel}>Contact</Text>
            <Text style={styles.idValue}>{student.contact}</Text>
          </View>
        </View>

        <View style={styles.idFooter}>
          <Text style={styles.idFooterText}>SAVED ON THIS DEVICE</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Registration', { student: student })}
      >
        <Text style={styles.primaryButtonText}>Edit this record</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dangerButton} onPress={handleDelete}>
        <Text style={styles.dangerButtonText}>Delete record</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
