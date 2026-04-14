import {
  collection, doc, addDoc, getDoc, getDocs, updateDoc,
  deleteDoc, query, where, orderBy, serverTimestamp, Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

const WORKOUTS = 'workouts';
const LOGS = 'workout_logs';

export const getWorkouts = async (level) => {
  const q = level
    ? query(collection(db, WORKOUTS), where('level', '==', level), orderBy('createdAt', 'desc'))
    : query(collection(db, WORKOUTS), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getWorkoutById = async (id) => {
  const snap = await getDoc(doc(db, WORKOUTS, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const createWorkout = (data) =>
  addDoc(collection(db, WORKOUTS), { ...data, createdAt: serverTimestamp() });

export const updateWorkout = (id, data) =>
  updateDoc(doc(db, WORKOUTS, id), data);

export const deleteWorkout = (id) => deleteDoc(doc(db, WORKOUTS, id));

export const logWorkout = (userId, workoutId, completedSets, durationMin = 0) =>
  addDoc(collection(db, LOGS), {
    userId,
    workoutId,
    completedSets,
    durationMin,
    date: Timestamp.now(),
  });

export const getWorkoutLogs = async (userId, startDate, endDate) => {
  const constraints = [where('userId', '==', userId), orderBy('date', 'desc')];
  if (startDate) constraints.push(where('date', '>=', Timestamp.fromDate(startDate)));
  if (endDate) constraints.push(where('date', '<=', Timestamp.fromDate(endDate)));
  const snap = await getDocs(query(collection(db, LOGS), ...constraints));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
