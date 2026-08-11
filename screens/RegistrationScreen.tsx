import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { styles } from '../styles/theme';
import FormField from '../components/FormField';
import { saveStudent, Student } from '../storage/studentStorage';
import { avatars } from '../assets/avatars';

const YEAR_LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

type Props = { navigation: any; route: any };

export default function RegistrationScreen({ navigation, route }: Props) {
  const existing: Student | null = route.params?.student ?? null;

  const [fullName, setFullName] = useState(existing?.fullName ?? '');
  const [studentId, setStudentId] = useState(existing?.studentId ?? '');
  const [course, setCourse] = useState(existing?.course ?? '');
  const [yearLevel, setYearLevel] = useState(existing?.yearLevel ?? '');
  const [email, setEmail] = useState(existing?.email ?? '');
  const [contact, setContact] = useState(existing?.contact ?? '');
  const [avatar, setAvatar] = useState(existing?.avatar ?? 0);

  const values = [fullName, studentId, course, yearLevel, email, contact];
  const filled = values.filter((value) => value.trim() !== '').length;
  const percent = Math.round((filled / values.length) * 100);

  function handleClear() {
    setFullName('');
    setStudentId('');
    setCourse('');
    setYearLevel('');
    setEmail('');
    setContact('');
    setAvatar(0);
  }

  async function handleSave() {
    if (filled < values.length) {
      Alert.alert('Incomplete form', 'Please fill in all six fields first.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Check the email', 'An email address needs an @ sign.');
      return;
    }

    const student: Student = {
      fullName,
      studentId,
      course,
      yearLevel,
      email,
      contact,
      avatar,
    };

    await saveStudent(student);
    Alert.alert('Saved', 'The record is now stored on this device.');
    navigation.navigate('SavedInfo');
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>
        {existing ? 'Edit registration' : 'New registration'}
      </Text>
      <Text style={styles.pageSubtitle}>
        All six fields are required. The bar below fills as you type.
      </Text>

      { }
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {filled} of {values.length} fields completed
      </Text>

      <FormField
        label="Full Name"
        value={fullName}
        onChangeText={setFullName}
        placeholder="Juan Dela Cruz"
      />
      <FormField
        label="Student ID"
        value={studentId}
        onChangeText={setStudentId}
        placeholder="2022-00123"
      />
      <FormField
        label="Course"
        value={course}
        onChangeText={setCourse}
        placeholder="BS Information Technology"
      />

      <Text style={styles.fieldLabel}>Year Level</Text>
      <View style={styles.chipRow}>
        { }
        {YEAR_LEVELS.map((level) => (
          <TouchableOpacity
            key={level}
            style={[styles.chip, yearLevel === level && styles.chipActive]}
            onPress={() => setYearLevel(level)}
          >
            <Text
              style={[
                styles.chipText,
                yearLevel === level && styles.chipTextActive,
              ]}
            >
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FormField
        label="Email Address"
        value={email}
        onChangeText={setEmail}
        placeholder="juan@email.com"
        keyboardType="email-address"
      />
      <FormField
        label="Contact Number"
        value={contact}
        onChangeText={setContact}
        placeholder="09xx xxx xxxx"
        keyboardType="phone-pad"
      />

      <Text style={styles.fieldLabel}>Profile Picture</Text>
      <View style={styles.avatarRow}>
        {avatars.map((image, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.avatarOption,
              avatar === index && styles.avatarOptionActive,
            ]}
            onPress={() => setAvatar(index)}
          >
            <Image source={image} style={styles.avatarImage} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
        <Text style={styles.primaryButtonText}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.ghostButton} onPress={handleClear}>
        <Text style={styles.ghostButtonText}>Clear form</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
