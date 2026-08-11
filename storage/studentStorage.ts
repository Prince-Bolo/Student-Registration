import AsyncStorage from '@react-native-async-storage/async-storage';

export type Student = {
  fullName: string;
  studentId: string;
  course: string;
  yearLevel: string;
  email: string;
  contact: string;
  avatar: number;
};

const STORAGE_KEY = 'student_record';

export async function saveStudent(student: Student) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(student));
}

export async function getStudent(): Promise<Student | null> {
  const text = await AsyncStorage.getItem(STORAGE_KEY);
  if (text === null) {
    return null;
  }
  return JSON.parse(text);
}
export async function deleteStudent() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
